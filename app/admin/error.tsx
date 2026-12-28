"use client";
export default function E({ reset }: { reset: () => void }) { return <div className="tl" style={{ maxWidth: 520 }}><h1>Esta tela não carregou</h1><p className="mt" style={{ margin: "10px 0 18px" }}>O banco pode estar demorando. Seus dados continuam guardados.</p><button className="b" onClick={reset}>Tentar de novo</button></div>; }
