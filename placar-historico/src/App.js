import { useState } from "react";
import "../src/App.css"; 
import Placar from "../src/Components/Placar";
import AcoesJogo from "../src/Components/AcoesJogo";
import Historico from "../src/Components/Historico";

export default function App() {
  const [pontosA, setPontosA] = useState(0);
  const [pontosB, setPontosB] = useState(0);
  const [posseTimeA, setPosseTimeA] = useState(true);
  const [historico, setHistorico] = useState([]);

  const vencedor = pontosA >= 21
    ? "Time A"
    : pontosB >= 21
    ? "Time B"
    : null;

  function pontuar(pontos) {
    const time = posseTimeA ? "Time A" : "Time B";

    if (posseTimeA) {
      setPontosA(pontosA + pontos);
    } else {
      setPontosB(pontosB + pontos);
    }

    setHistorico([
      ...historico,
      {
        time: time,
        pontos: pontos,
        posseAntes: posseTimeA
      }
    ]);

    setPosseTimeA(!posseTimeA);
  }

  function passarBola() {
    setPosseTimeA(!posseTimeA);
  }

  function desfazer() {
    if (historico.length === 0) return;

    const ultima = historico[historico.length - 1];

    if (ultima.time === "Time A") {
      setPontosA(pontosA - ultima.pontos);
    } else {
      setPontosB(pontosB - ultima.pontos);
    }

    setHistorico(historico.slice(0, -1));
    setPosseTimeA(ultima.posseAntes);
  }

  function reiniciar() {
    setPontosA(0);
    setPontosB(0);
    setPosseTimeA(true);
    setHistorico([]);
  }

  return (
    <div className="app">
      <h1>Placar do Jogo</h1>

      {vencedor && (
      <div className="vencedor">
        <h2>{vencedor} venceu!</h2>
      </div>
    )}

      <Placar
        pontosA={pontosA}
        pontosB={pontosB}
        posseTimeA={posseTimeA}
      />

      <AcoesJogo
        onPontuar={pontuar}
        onPassarBola={passarBola}
        onDesfazer={desfazer}
        onReiniciar={reiniciar}
        jogoEncerrado={vencedor !== null}
      />

      <Historico historico={historico} />
    </div>
  );
}