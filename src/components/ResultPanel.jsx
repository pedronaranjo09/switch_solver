export default function ResultPanel({ results }) {
  if (!results.length) return null

  return (
    <div>
      <h3>Resultados</h3>

      {results.map((r) => (
        <div
          key={r.option}
          style={{
            padding: 10,
            marginBottom: 10,
            border: "1px solid #ccc",
            background: r.correct
              ? "#d4edda"
              : "#f8d7da"
          }}
        >
          <strong>Opción {r.option}</strong>

          <div>
            Secuencia: {r.sequence.join(" → ")}
          </div>

          <div>
            Resultado: {r.result.join(", ")}
          </div>

          <div>
            {r.correct
              ? "✅ Correcta"
              : "❌ Incorrecta"}
          </div>
        </div>
      ))}
    </div>
  )
}
