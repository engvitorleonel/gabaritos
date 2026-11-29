import React, { useEffect, useMemo, useState } from "react";
import {
  Lock,
  LogOut,
  ClipboardCheck,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

const provas = [
  { id: 6, folha: "01", titulo: "Folha de Respostas 01", disciplina: "Governança e Compliance", avaliacao: "Avaliação 2026.02", senha: "GOV01", respostas: ["A","B","C","D","C","B","C","C","A","C"] },
  { id: 7, folha: "02", titulo: "Folha de Respostas 02", disciplina: "Governança e Compliance", avaliacao: "Avaliação 2026.02", senha: "GOV02", respostas: ["C","B","B","B","C","C","A","D","C","C"] },
  { id: 8, folha: "03", titulo: "Folha de Respostas 03", disciplina: "Governança e Compliance", avaliacao: "Avaliação 2026.02", senha: "GOV03", respostas: ["C","C","D","A","C","C","B","C","B","C"] },
  { id: 9, folha: "04", titulo: "Folha de Respostas 04", disciplina: "Governança e Compliance", avaliacao: "Avaliação 2026.02", senha: "GOV04", respostas: ["C","A","C","C","D","B","C","D","C","B"] },
  { id: 10, folha: "05", titulo: "Folha de Respostas 05", disciplina: "Governança e Compliance", avaliacao: "Avaliação 2026.02", senha: "GOV05", respostas: ["C","D","C","B","B","E","C","A","C","C"] },
];

const letras = ["A", "B", "C", "D", "E"];
const pontosPorQuestao = 3;

export default function App() {
  const [prova, setProva] = useState(null);
  const [senha, setSenha] = useState("");
  const [autorizado, setAutorizado] = useState(false);
  const [erro, setErro] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [respostasAluno, setRespostasAluno] = useState({});

  useEffect(() => {
    const id = Number(new URLSearchParams(window.location.search).get("prova"));
    if (id) {
      const encontrada = provas.find((item) => item.id === id);
      if (encontrada) setProva(encontrada);
    }
  }, []);

  const resultado = useMemo(() => {
    if (!prova) return { acertos: 0, pontos: 0, respondidas: 0 };
    const acertos = prova.respostas.reduce(
      (total, correta, indice) => total + (respostasAluno[indice] === correta ? 1 : 0),
      0
    );
    return {
      acertos,
      pontos: acertos * pontosPorQuestao,
      respondidas: Object.keys(respostasAluno).length,
    };
  }, [prova, respostasAluno]);

  function abrirProva(item) {
    setProva(item);
    setAutorizado(false);
    setSenha("");
    setErro("");
    setRespostasAluno({});
    const url = new URL(window.location.href);
    url.searchParams.set("prova", item.id);
    window.history.replaceState({}, "", url);
  }

  function entrar(evento) {
    evento.preventDefault();
    if (senha.trim().toUpperCase() === prova.senha) {
      setAutorizado(true);
      setErro("");
    } else {
      setErro("Senha incorreta. Verifique e tente novamente.");
    }
  }

  function voltarInicio() {
    setProva(null);
    setAutorizado(false);
    setSenha("");
    setErro("");
    setRespostasAluno({});
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url);
  }

  function sair() {
    setAutorizado(false);
    setSenha("");
    setErro("");
    setRespostasAluno({});
  }

  function selecionarResposta(indice, alternativa) {
    setRespostasAluno((atuais) => ({
      ...atuais,
      [indice]: alternativa,
    }));
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <span className="logo"><ClipboardCheck /></span>
          <div>
            <strong>Gabaritos | Prof. Eng. Vitor Leonel</strong>
            <small>Governança e Compliance · Avaliação 2026.02</small>
          </div>
        </div>
        {prova && (
          <button className="ghost" onClick={voltarInicio}>
            <ArrowLeft /> Início
          </button>
        )}
      </header>

      <main>
        {!prova && (
          <>
            <span className="badge">AVALIAÇÃO 2026.02</span>
            <h1>Selecione sua folha de respostas</h1>
            <p className="muted">Há cinco versões. Cada folha possui senha própria.</p>
            <div className="grid">
              {provas.map((item) => (
                <button className="card select" key={item.id} onClick={() => abrirProva(item)}>
                  <div className="row"><BookOpen /><Lock size={18} /></div>
                  <h2>{item.titulo}</h2>
                  <p>10 questões · 30,0 pontos</p>
                </button>
              ))}
            </div>
          </>
        )}

        {prova && !autorizado && (
          <section className="card login">
            <span className="logo big"><Lock /></span>
            <h2>{prova.titulo}</h2>
            <p className="muted">{prova.disciplina} · {prova.avaliacao}</p>
            <form onSubmit={entrar}>
              <label>Senha de acesso</label>
              <div className="password">
                <input
                  type={mostrarSenha ? "text" : "password"}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  autoFocus
                />
                <button type="button" onClick={() => setMostrarSenha(!mostrarSenha)}>
                  {mostrarSenha ? <EyeOff /> : <Eye />}
                </button>
              </div>
              {erro && <p className="error">{erro}</p>}
              <button className="primary">Acessar correção</button>
            </form>
          </section>
        )}

        {prova && autorizado && (
          <>
            <span className="badge"><CheckCircle2 /> ACESSO AUTORIZADO</span>
            <h1>{prova.titulo}</h1>
            <p className="muted">Cada questão vale 3,0 pontos · Total 30,0 pontos</p>

            <div className="correcao">
              <section className="card">
                <h2>Informe suas respostas</h2>
                {prova.respostas.map((correta, indice) => {
                  const marcada = respostasAluno[indice];
                  const respondeu = Boolean(marcada);
                  const acertou = marcada === correta;

                  return (
                    <div className="questao" key={indice}>
                      <strong>Questão {String(indice + 1).padStart(2, "0")}</strong>
                      <div className="opcoes">
                        {letras.map((letra) => {
                          let classe = "";
                          if (respondeu && letra === correta) classe = "certa";
                          if (respondeu && letra === marcada && !acertou) classe = "errada";
                          return (
                            <button
                              key={letra}
                              className={classe}
                              onClick={() => selecionarResposta(indice, letra)}
                            >
                              {letra}
                            </button>
                          );
                        })}
                      </div>

                      {respondeu && acertou && (
                        <div className="feedback feedback-certo">
                          ✓ Resposta correta: {correta}
                        </div>
                      )}

                      {respondeu && !acertou && (
                        <div className="feedback feedback-erro">
                          ✕ Resposta incorreta. Você marcou {marcada}. A alternativa correta é <b>{correta}</b>.
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>

              <aside>
                <div className="card resultado">
                  <h2>Resultado</h2>
                  <strong>{resultado.pontos.toFixed(1)}</strong>
                  <p>{resultado.acertos} de 10 acertos</p>
                  <p className="muted">{resultado.respondidas} de 10 questões conferidas</p>
                  <small>Pontuação máxima: 30,0</small>
                </div>
                <button className="ghost full" onClick={sair}><LogOut /> Sair</button>
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
