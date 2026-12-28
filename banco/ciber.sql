-- CyberSec Pro. O servidor entra com o papel ciber_app, que só alcança as tabelas cs_*.
-- Pode rodar de novo sem perder dados.
begin;
do $$ begin if not exists (select 1 from pg_roles where rolname='ciber_app') then create role ciber_app nologin noinherit; end if; end $$;
grant ciber_app to authenticator;
grant usage on schema public to ciber_app;

create table if not exists cs_usuarios(
  id uuid primary key default gen_random_uuid(), nome text not null check (char_length(nome) between 2 and 80), email text not null unique, senha text not null,
  papel text not null default 'cliente' check (papel in ('cliente','admin')), empresa text, telefone text, ativo boolean not null default true,
  totp text, totp_em timestamptz, totp_passo bigint, aceite_em timestamptz, aceite_versao text, criado_em timestamptz not null default now(), visto_em timestamptz);
create table if not exists cs_sessoes(hash text primary key, usuario_id uuid not null references cs_usuarios on delete cascade, pendente boolean not null default false, aparelho text, ip text, criado_em timestamptz not null default now(), expira_em timestamptz not null);
create table if not exists cs_convites(hash text primary key, email text not null, nome text not null, papel text not null default 'cliente' check (papel in ('cliente','admin')), empresa text, criado_por uuid references cs_usuarios on delete set null, criado_em timestamptz not null default now(), expira_em timestamptz not null, usado_em timestamptz);
create table if not exists cs_limites(chave text primary key, conta int not null, ate timestamptz not null);
create table if not exists cs_pedidos(id uuid primary key default gen_random_uuid(), protocolo text not null unique, usuario_id uuid references cs_usuarios on delete set null,
  tipo text not null check (tipo in ('contato','teste','orcamento','conformidade','incidente')), nome text not null, email text not null, empresa text, telefone text,
  mensagem text not null check (char_length(mensagem) between 1 and 4000), dados jsonb not null default '{}', situacao text not null default 'novo' check (situacao in ('novo','em_analise','aguardando','proposta','concluido','recusado')),
  criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now());
create table if not exists cs_respostas(id bigint generated always as identity primary key, pedido_id uuid not null references cs_pedidos on delete cascade, autor_id uuid references cs_usuarios on delete set null, equipe boolean not null default false, interna boolean not null default false, texto text not null check (char_length(texto) between 1 and 4000), criado_em timestamptz not null default now());
create table if not exists cs_sites(id uuid primary key default gen_random_uuid(), usuario_id uuid not null references cs_usuarios on delete cascade, dominio text not null, nome text not null, criado_em timestamptz not null default now(), unique(usuario_id,dominio));
create table if not exists cs_leituras(id bigint generated always as identity primary key, site_id uuid not null references cs_sites on delete cascade, nota smallint not null check (nota between 0 and 100), itens jsonb not null, dados jsonb not null default '{}', criado_em timestamptz not null default now());
create table if not exists cs_achados(id uuid primary key default gen_random_uuid(), usuario_id uuid not null references cs_usuarios on delete cascade, site_id uuid references cs_sites on delete cascade, chave text, titulo text not null, severidade text not null check (severidade in ('critica','alta','media','baixa')),
  cvss numeric(3,1), vetor text, descricao text, correcao text, situacao text not null default 'aberto' check (situacao in ('aberto','em_correcao','corrigido','aceito')), prazo date, criado_em timestamptz not null default now(), corrigido_em timestamptz, unique(site_id,chave));
create table if not exists cs_controles(usuario_id uuid not null references cs_usuarios on delete cascade, norma text not null, controle text not null, situacao text not null check (situacao in ('sim','parcial','nao','na')), nota text, atualizado_em timestamptz not null default now(), primary key(usuario_id,norma,controle));
create table if not exists cs_incidentes(id uuid primary key default gen_random_uuid(), usuario_id uuid not null references cs_usuarios on delete cascade, titulo text not null, tipo text not null, severidade text not null check (severidade in ('critica','alta','media','baixa')), dados_pessoais boolean not null default false, descricao text,
  situacao text not null default 'aberto' check (situacao in ('aberto','contido','encerrado')), passos jsonb not null default '[]', percebido_em timestamptz not null default now(), criado_em timestamptz not null default now(), encerrado_em timestamptz);
create table if not exists cs_linha(id bigint generated always as identity primary key, incidente_id uuid not null references cs_incidentes on delete cascade, autor_id uuid references cs_usuarios on delete set null, texto text not null check (char_length(texto) between 1 and 2000), criado_em timestamptz not null default now());
create table if not exists cs_licoes(usuario_id uuid not null references cs_usuarios on delete cascade, licao text not null, acertos smallint not null, total smallint not null, feito_em timestamptz not null default now(), primary key(usuario_id,licao));
create table if not exists cs_avisos(id bigint generated always as identity primary key, usuario_id uuid not null references cs_usuarios on delete cascade, texto text not null, link text, lido boolean not null default false, criado_em timestamptz not null default now());
create table if not exists cs_artigos(id uuid primary key default gen_random_uuid(), slug text not null unique check (slug ~ '^[a-z0-9-]{3,80}$'), titulo text not null, resumo text not null, tema text not null, texto text not null, publicado boolean not null default false, autor_id uuid references cs_usuarios on delete set null, criado_em timestamptz not null default now(), atualizado_em timestamptz not null default now());
create table if not exists cs_registro(id bigint generated always as identity primary key, usuario_id uuid references cs_usuarios on delete set null, acao text not null, alvo text, criado_em timestamptz not null default now());

create index if not exists cs_i1 on cs_sessoes(usuario_id); create index if not exists cs_i2 on cs_pedidos(usuario_id,criado_em desc); create index if not exists cs_i3 on cs_leituras(site_id,criado_em desc);
create index if not exists cs_i4 on cs_achados(usuario_id,situacao); create index if not exists cs_i5 on cs_incidentes(usuario_id,criado_em desc); create index if not exists cs_i6 on cs_avisos(usuario_id,lido); create index if not exists cs_i7 on cs_respostas(pedido_id,id); create index if not exists cs_i8 on cs_linha(incidente_id,id); create index if not exists cs_i9 on cs_registro(id desc);

create or replace function cs_limite(p_chave text, p_max int, p_seg int) returns boolean language plpgsql security invoker set search_path=public as $$
declare n int; begin
  delete from cs_limites where ate < now() - interval '1 day'; delete from cs_sessoes where expira_em < now();
  -- prazo prometido na política de privacidade
  delete from cs_pedidos where atualizado_em < now() - interval '2 years';
  insert into cs_limites as l(chave,conta,ate) values(p_chave,1,now()+make_interval(secs=>p_seg))
    on conflict(chave) do update set conta=case when l.ate<now() then 1 else l.conta+1 end, ate=case when l.ate<now() then excluded.ate else l.ate end returning conta into n;
  return n<=p_max; end $$;
create or replace function cs_sessao(p_hash text) returns json language plpgsql security invoker set search_path=public as $$
declare r json; u uuid; begin
  select s.usuario_id, json_build_object('id',c.id,'nome',c.nome,'email',c.email,'papel',c.papel,'empresa',c.empresa,'telefone',c.telefone,'totp',c.totp_em is not null,'pendente',s.pendente,
    'avisos',(select count(*) from cs_avisos a where a.usuario_id=c.id and not a.lido)) into u,r
    from cs_sessoes s join cs_usuarios c on c.id=s.usuario_id where s.hash=p_hash and s.expira_em>now() and c.ativo;
  if u is not null then update cs_usuarios set visto_em=now() where id=u and (visto_em is null or visto_em<now()-interval '5 minutes'); end if;
  return r; end $$;
-- Aceita cada código do autenticador uma única vez.
create or replace function cs_passo(p_id uuid, p_passo bigint) returns boolean language sql security invoker set search_path=public as $$
  with m as (update cs_usuarios set totp_passo=p_passo where id=p_id and coalesce(totp_passo,0)<p_passo returning 1) select exists(select 1 from m) $$;
-- Um convite vale uma vez só, mesmo com dois cliques ao mesmo tempo.
create or replace function cs_usar_convite(p_hash text, p_senha text, p_versao text) returns uuid language plpgsql security invoker set search_path=public as $$
declare c cs_convites; u uuid; begin
  update cs_convites set usado_em=now() where hash=p_hash and usado_em is null and expira_em>now() returning * into c;
  if c.hash is null then return null; end if;
  insert into cs_usuarios(nome,email,senha,papel,empresa,aceite_em,aceite_versao) values(c.nome,c.email,p_senha,c.papel,c.empresa,now(),p_versao)
    on conflict(email) do update set senha=excluded.senha, ativo=true, aceite_em=now(), aceite_versao=excluded.aceite_versao, totp=null, totp_em=null returning id into u;
  delete from cs_sessoes where usuario_id=u; update cs_pedidos set usuario_id=u where usuario_id is null and email=c.email; return u; end $$;

do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname='public' and tablename like 'cs\_%' loop
    execute format('alter table public.%I enable row level security',t); execute format('revoke all on public.%I from anon, authenticated',t);
    execute format('grant select,insert,update,delete on public.%I to ciber_app',t); execute format('drop policy if exists do_ciber on public.%I',t);
    execute format('create policy do_ciber on public.%I for all to ciber_app using (true) with check (true)',t); end loop;
  for t in select sequencename from pg_sequences where schemaname='public' and sequencename like 'cs\_%' loop execute format('grant usage on sequence public.%I to ciber_app',t); execute format('revoke all on sequence public.%I from anon, authenticated',t); end loop;
  for t in select oid::regprocedure::text from pg_proc where pronamespace='public'::regnamespace and proname like 'cs\_%' loop execute format('revoke all on function %s from public, anon, authenticated',t); execute format('grant execute on function %s to ciber_app',t); end loop;
end $$;
commit;
notify pgrst, 'reload schema';
