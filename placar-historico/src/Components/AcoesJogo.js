export default function AcoesJogo({
  onPontuar,
  onPassarBola,
  onDesfazer,
  onReiniciar,
  jogoEncerrado
}) {
  return (
    <div className="acoes">

      <button disabled={jogoEncerrado} onClick={() => onPontuar(1)}>
        +1 Ponto
      </button>

      <button disabled={jogoEncerrado} onClick={() => onPontuar(2)}>
        +2 Pontos
      </button>

      <button disabled={jogoEncerrado} onClick={() => onPontuar(3)}>
        +3 Pontos
      </button>

      <button disabled={jogoEncerrado} onClick={onPassarBola}>
        Trocar Posse
      </button>

      <br />

      <button onClick={onDesfazer}>
        Desfazer
      </button>

      <button onClick={onReiniciar}>
        Reiniciar
      </button>

    </div>
  );
}