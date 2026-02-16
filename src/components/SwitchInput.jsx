export default function SwitchInput({
  value,
  setValue
}) {
  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Switches</h3>

      <textarea
        style={{ width: "100%", height: 120 }}
        placeholder={"A:0-1\nB:1-2"}
        value={value}
        onChange={(e) =>
          setValue(e.target.value)
        }
      />
    </div>
  )
}
