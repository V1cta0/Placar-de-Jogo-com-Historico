export default function Historico({ historico }) {
  return (
    <div className="historico">
      <h3>Histórico de Jogadas</h3>

      {historico.length === 0 ? (
        <p>Nenhuma jogada ainda.</p>
      ) : (
        <ul>
          {historico.map((jogada, index) => (
            <li key={index}>
              {jogada.time} marcou +{jogada.pontos} ponto(s)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}