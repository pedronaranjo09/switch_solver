/* =========================================================
   SWITCH CHALLENGE SOLVER — PERMUTATION ENGINE
   Modelo tipo P&G (permutaciones completas)
   ========================================================= */

/* ---------------------------------------------------------
   UTILIDADES
--------------------------------------------------------- */

// Compara arrays
export const arraysEqual = (a, b) => {
  if (a.length !== b.length) return false
  return a.every((v, i) => v === b[i])
}

// Clona array
export const clone = (arr) => [...arr]

/* ---------------------------------------------------------
   VALIDACIONES
--------------------------------------------------------- */

// Verifica que una permutación sea válida
export const isValidPermutation = (
  permutation,
  size
) => {
  if (permutation.length !== size)
    return false

  const sorted = [...permutation].sort(
    (a, b) => a - b
  )

  for (let i = 0; i < size; i++) {
    if (sorted[i] !== i + 1)
      return false
  }

  return true
}

// Valida todos los switches
export const validateSwitches = (
  switches,
  size
) => {
  for (const key in switches) {
    if (
      !isValidPermutation(
        switches[key],
        size
      )
    ) {
      throw new Error(
        `Switch "${key}" no es una permutación válida`
      )
    }
  }
}

/* ---------------------------------------------------------
   CORE — PERMUTACIONES
--------------------------------------------------------- */

/**
 * Aplica una permutación a un estado
 *
 * Ej:
 * state = [A,B,C,D]
 * perm  = [2,4,1,3]
 *
 * resultado:
 * [B,D,A,C]
 */
export const applyPermutation = (
  state,
  permutation
) => {
  return permutation.map(
    (pos) => state[pos - 1]
  )
}

/* ---------------------------------------------------------
   SIMULACIÓN
--------------------------------------------------------- */

/**
 * Ejecuta una secuencia de switches
 *
 * sequence = ["A","C","B"]
 */
export const simulate = (
  initial,
  switches,
  sequence
) => {
  let state = clone(initial)

  sequence.forEach((key) => {
    const permutation =
      switches[key]

    if (!permutation) {
      throw new Error(
        `Switch "${key}" no existe`
      )
    }

    state = applyPermutation(
      state,
      permutation
    )
  })

  return state
}

/* ---------------------------------------------------------
   SIMULACIÓN PASO A PASO
   (para animaciones futuras)
--------------------------------------------------------- */

export const simulateStepByStep = (
  initial,
  switches,
  sequence
) => {
  const steps = []

  let state = clone(initial)

  steps.push({
    step: 0,
    switch: null,
    state: clone(state)
  })

  sequence.forEach((key, index) => {
    const permutation =
      switches[key]

    state = applyPermutation(
      state,
      permutation
    )

    steps.push({
      step: index + 1,
      switch: key,
      state: clone(state)
    })
  })

  return steps
}

/* ---------------------------------------------------------
   SOLVER PRINCIPAL
--------------------------------------------------------- */

/**
 * Evalúa todas las opciones
 */
export const solve = (
  initial,
  switches,
  options,
  target
) => {
  if (
    initial.length !== target.length
  ) {
    throw new Error(
      "Initial y Target deben tener el mismo tamaño"
    )
  }

  validateSwitches(
    switches,
    initial.length
  )

  return options.map(
    (sequence, index) => {
      const result = simulate(
        initial,
        switches,
        sequence
      )

      return {
        option: index + 1,
        sequence,
        result,
        correct: arraysEqual(
          result,
          target
        )
      }
    }
  )
}

/* ---------------------------------------------------------
   ENCUENTRA SOLO LA CORRECTA
--------------------------------------------------------- */

export const findCorrectOption = (
  initial,
  switches,
  options,
  target
) => {
  const results = solve(
    initial,
    switches,
    options,
    target
  )

  return results.find(
    (r) => r.correct
  )
}

/* ---------------------------------------------------------
   COMPOSICIÓN DE PERMUTACIONES
   (nivel portafolio pro)
--------------------------------------------------------- */

/**
 * Combina dos permutaciones
 * equivalente a aplicar A luego B
 */
export const composePermutations = (
  permA,
  permB
) => {
  return permB.map(
    (pos) => permA[pos - 1]
  )
}

/* ---------------------------------------------------------
   INVERSO DE PERMUTACIÓN
--------------------------------------------------------- */

export const invertPermutation = (
  perm
) => {
  const inverse = []

  perm.forEach((pos, i) => {
    inverse[pos - 1] = i + 1
  })

  return inverse
}

/* ---------------------------------------------------------
   DEBUG LOGGER
--------------------------------------------------------- */

export const debugSimulation = (
  initial,
  switches,
  sequence
) => {
  const steps =
    simulateStepByStep(
      initial,
      switches,
      sequence
    )

  console.table(steps)

  return steps
}
