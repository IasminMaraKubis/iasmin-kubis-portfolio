import { createContext, useContext } from 'react'

export const IdiomaContexto = createContext(null)

export function useIdioma() {
  const valor = useContext(IdiomaContexto)
  if (!valor) throw new Error('useIdioma precisa de IdiomaProvider')
  return valor
}
