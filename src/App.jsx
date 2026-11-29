import React, { useEffect, useMemo, useState } from "react";
import { Lock, LogOut, ClipboardCheck, Eye, EyeOff, ArrowLeft, CheckCircle2, BookOpen } from "lucide-react";

const provas = [
  { id: 6, titulo: "Folha de Respostas 01", senha: "GOV01", respostas: ["A","B","C","D","C","B","C","C","A","C"] },
  { id: 7, titulo: "Folha de Respostas 02", senha: "GOV02", respostas: ["C","B","B","B","C","C","A","D","C","C"] },
  { id: 8, titulo: "Folha de Respostas 03", senha: "GOV03", respostas: ["C","C","D","A","C","C","B","C","B","C"] },
  { id: 9, titulo: "Folha de Respostas 04", senha: "GOV04", respostas: ["C","A","C","C","D","B","C","D","C","B"] },
  { id: 10, titulo: "Folha de Respostas 05", senha: "GOV05", respostas: ["C","D","C","B","B","E","C","A","C","C"] },
];
const letras = ["A","B","C","D","E"];

export default function App(){
 const [prova,setProva]=useState(null),[senha,setSenha]=useState(""),[ok,setOk]=useState(false),[erro,setErro]=useState(""),[ver,setVer]=useState(false),[resp,setResp]=useState({});
 useEffect(()=>{const id=Number(new URLSearchParams(location.search).get("prova")); const p=provas.find(x=>x.id===id); if(p)setProva(p)},[]);
 const acertos=useMemo(()=>prova?prova.respostas.reduce((t,c,i)=>t+(resp[i]===c),0):0,[prova,resp]);
 const abrir=p=>{setProva(p);setOk(false);setSenha("");setResp({});history.replaceState({},"",`?prova=${p.id}`)};
 const voltar=()=>{setProva(null);setOk(false);setSenha("");setResp({});history.replaceState({},"",location.pathname)};
 const entrar=e=>{e.preventDefault();if(senha.trim().toUpperCase()===prova.senha){setOk(true);setErro("")}else setErro("Senha incorreta. Verifique e tente novamente.")};
 return <div className="app"><header><div className="brand"><span className="logo"><ClipboardCheck/></span><div><strong>Gabaritos | Prof. Eng. Vitor Leonel</strong><small>Governança e Compliance · Avaliação 2026.02</small></div></div>{prova&&<button className="ghost" onClick={voltar}><ArrowLeft/>Início</button>}</header><main>
 {!prova?<><span className="badge">AVALIAÇÃO 2026.02</span><h1>Selecione sua folha de respostas</h1><p className="muted">Há cinco versões. Cada folha possui senha própria.</p><div className="grid">{provas.map(p=><button className="card select" key={p.id} onClick={()=>abrir(p)}><div className="row"><BookOpen/><Lock size={18}/></div><h2>{p.titulo}</h2><p>10 questões · 30,0 pontos</p></button>)}</div></>:
 !ok?<section className="card login"><span className="logo big"><Lock/></span><h2>{prova.titulo}</h2><p className="muted">Governança e Compliance · Avaliação 2026.02</p><form onSubmit={entrar}><label>Senha de acesso</label><div className="password"><input type={ver?"text":"password"} value={senha} onChange={e=>setSenha(e.target.value)} autoFocus/><button type="button" onClick={()=>setVer(!ver)}>{ver?<EyeOff/>:<Eye/>}</button></div>{erro&&<p className="error">{erro}</p>}<button className="primary">Acessar correção</button></form></section>:
 <><span className="badge"><CheckCircle2/> ACESSO AUTORIZADO</span><h1>{prova.titulo}</h1><p className="muted">Cada questão vale 3,0 pontos · Total 30,0 pontos</p><div className="correcao"><section className="card"><h2>Informe suas respostas</h2>{prova.respostas.map((c,i)=><div className="questao" key={i}><strong>Questão {String(i+1).padStart(2,"0")}</strong><div className="opcoes">{letras.map(l=><button key={l} onClick={()=>setResp({...resp,[i]:l})} className={resp[i]===l?(l===c?"certa":"errada"):""}>{l}</button>)}</div>{resp[i]&&<small>Gabarito: <b>{c}</b></small>}</div>)}</section><aside><div className="card resultado"><h2>Resultado</h2><strong>{(acertos*3).toFixed(1)}</strong><p>{acertos} de 10 acertos</p><small>Pontuação máxima: 30,0</small></div><button className="ghost full" onClick={()=>{setOk(false);setSenha("");setResp({})}}><LogOut/>Sair</button></aside></div></>}
 </main></div>
}
