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
  {
    id: 6,
    folha: "01",
    titulo: "Folha de Respostas 01",
    disciplina: "Governança e Compliance",
    avaliacao: "Avaliação 2026.02",
    senha: "GOV01",
    respostas: ["A", "B", "C", "D", "C", "B", "C", "C", "A", "C"],
  },
  {
    id: 7,
    folha: "02",
    titulo: "Folha de Respostas 02",
    disciplina: "Governança e Compliance",
    avaliacao: "Avaliação 2026.02",
    senha: "GOV02",
    respostas: ["C", "B", "B", "B", "C", "C", "A", "D", "C", "C"],
  },
  {
    id: 8,
    folha: "03",
    titulo: "Folha de Respostas 03",
    disciplina: "Governança e Compliance",
    avaliacao: "Avaliação 2026.02",
    senha: "GOV03",
    respostas: ["C", "C", "D", "A", "C", "C", "B", "C", "B", "C"],
  },
  {
    id: 9,
    folha: "04",
    titulo: "Folha de Respostas 04",
    disciplina: "Governança e Compliance",
    avaliacao: "Avaliação 2026.02",
    senha: "GOV04",
    respostas: ["C", "A", "C", "C", "D", "B", "C", "D", "C", "B"],
  },
  {
    id: 10,
    folha: "05",
    titulo: "Folha de Respostas 05",
    disciplina: "Governança e Compliance",
    avaliacao: "Avaliação 2026.02",
    senha: "GOV05",
    respostas: ["C", "D", "C", "B", "B", "E", "C", "A", "C", "C"],
  },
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
    const parametros = new URLSearchParams(window.location.search);
    const id = Number(parametros.get("prova"));

    if (id) {
      const encontrada = provas.find((item) => item.id === id);

      if (encontrada) {
        setProva(encontrada);
      }
    }
  }, []);

  const resultado = useMemo(() => {
    if (!prova) {
      return {
        acertos: 0,
        pontos: 0,
        respondidas: 0,
      };
    }

    const acertos = prova.respostas.reduce((total, correta, indice) => {
      return total + (respostasAluno[indice] === correta ? 1 : 0);
    }, 0);

    return {
      acertos,
      pontos: acertos * pontosPorQuestao,
      respondidas: Object.keys(respostasAluno
