export default function StateInput({
  label,
  value,
  setValue
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>{label}</h3>

      <input
        style={{ width: "100%", padding: 8 }}
        placeholder="Ej: ▲,■,●,◆"
        value={value}
        onChange={(e) =>
          setValue(e.target.value)
        }
      />
    </div>
  )
}
