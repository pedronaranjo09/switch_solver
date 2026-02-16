export default function OptionsInput({
  value,
  setValue
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Opciones</h3>

      <textarea
        style={{ width: "100%", height: 120 }}
        placeholder={"A,B,C\nB,A,C"}
        value={value}
        onChange={(e) =>
          setValue(e.target.value)
        }
      />
    </div>
  )
}
