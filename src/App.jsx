import { useState } from "react"
import SwitchInput from "./components/SwitchInput"
import OptionsInput from "./components/OptionsInput"
import ResultPanel from "./components/ResultPanel"
import StateSelector from "./components/StateSelector"

import { solve } from "./engine/solver"

export default function App() {
  /* -----------------------------
     ESTADOS
  ----------------------------- */

  // Estados visuales
  const [initialState, setInitialState] = useState([])
  const [targetState, setTargetState] = useState([])

  // Inputs de texto
  const [switchText, setSwitchText] = useState("")
  const [optionsText, setOptionsText] = useState("")

  // Resultados
  const [results, setResults] = useState([])

  /* -----------------------------
     VALIDACIONES
  ----------------------------- */

  const statesAreValid =
    initialState.length === 4 &&
    targetState.length === 4

  const canSolve =
    statesAreValid &&
    switchText.trim() !== "" &&
    optionsText.trim() !== ""

  /* -----------------------------
     PARSERS
  ----------------------------- */

  const parseSwitches = () => {
    const lines = switchText
      .split("\n")
      .filter((l) => l.trim() !== "")

    const obj = {}

    lines.forEach((line) => {
      const [key, values] = line.split(":")

      if (!key || !values) return

      obj[key.trim()] = values
        .split(",")
        .map((n) => Number(n.trim()))
    })

    return obj
  }

  const parseOptions = () =>
    optionsText
      .split("\n")
      .filter((l) => l.trim() !== "")
      .map((line) =>
        line.split(",").map((s) => s.trim())
      )

  /* -----------------------------
     SOLVER
  ----------------------------- */

  const handleSolve = () => {
    if (!statesAreValid) {
      alert(
        "Define completamente los estados inicial y final"
      )
      return
    }

    try {
      const switches = parseSwitches()
      const options = parseOptions()

      const res = solve(
        initialState,
        switches,
        options,
        targetState
      )

      setResults(res)
    } catch (err) {
      console.error(err)
      alert(
        "Error al resolver. Revisa switches y opciones."
      )
    }
  }

  /* -----------------------------
     RESET
  ----------------------------- */

  const handleReset = () => {
    setInitialState([])
    setTargetState([])
    setSwitchText("")
    setOptionsText("")
    setResults([])
  }

  /* -----------------------------
     UI
  ----------------------------- */

  return (
    <div
      style={{
        padding: 40,
        fontFamily: "sans-serif",
        maxWidth: 900,
        margin: "0 auto"
      }}
    >
      <h1>
        Switch Challenge Simulator
      </h1>

      {/* Estado inicial */}
      <StateSelector
        label="Estado inicial"
        size={4}
        onChange={setInitialState}
      />

      {/* Estado final */}
      <StateSelector
        label="Estado final"
        size={4}
        onChange={setTargetState}
      />

      {/* Switches */}
      <SwitchInput
        value={switchText}
        setValue={setSwitchText}
      />

      {/* Opciones */}
      <OptionsInput
        value={optionsText}
        setValue={setOptionsText}
      />

      {/* Botones */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 20
        }}
      >
        <button
          onClick={handleSolve}
          disabled={!canSolve}
          style={{
            padding: "12px 24px",
            fontSize: 16,
            background: canSolve
              ? "#3b82f6"
              : "#9ca3af",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: canSolve
              ? "pointer"
              : "not-allowed"
          }}
        >
          Resolver
        </button>

        <button
          onClick={handleReset}
          style={{
            padding: "12px 24px",
            fontSize: 16,
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer"
          }}
        >
          Reset
        </button>
      </div>

      {/* Resultados */}
      <ResultPanel results={results} />
    </div>
  )
}