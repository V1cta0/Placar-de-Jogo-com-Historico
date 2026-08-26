export default function Placar({ pontosA, pontosB, posseTimeA }) {
  return (
    <div>
      <h2>
        Time A: {pontosA} | Time B: {pontosB}
      </h2>

      <p>
        Posse: <strong>{posseTimeA ? "Time A" : "Time B"}</strong>
      </p>
    </div>
  );
}