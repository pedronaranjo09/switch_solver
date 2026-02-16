import { useState } from "react"

const SHAPES = [
  "▲",
  "■",
  "●",
  "◆",
  "★",
  "⬟"
]

export default function StateSelector({
  label,
  size = 4,
  onChange
}) {
  const [state, setState] = useState(
    SHAPES.slice(0, size)
  )

  const handleChange = (
    index,
    value
  ) => {
    const newState = [...state]
    newState[index] = value
    setState(newState)
    onChange(newState)
  }

  return (
    <div style={{ marginBottom: 30 }}>
      <h3>{label}</h3>

      <div
        style={{
          display: "flex",
          gap: 10
        }}
      >
        {state.map((shape, i) => (
          <div
            key={i}
            style={{
              textAlign: "center"
            }}
          >
            <select
              value={shape}
              onChange={(e) =>
                handleChange(
                  i,
                  e.target.value
                )
              }
              style={{
                fontSize: 28,
                padding: 12,
                borderRadius: 8,
                background: "#0f172a",
                color: "#e5e7eb",
                border: "1px solid #1f2937"
              }}
            >
              {SHAPES.map((s) => (
                <option
                  key={s}
                  value={s}
                >
                  {s}
                </option>
              ))}
            </select>

            <div>Pos {i + 1}</div>
          </div>
        ))}
      </div>
    </div>
  )
}