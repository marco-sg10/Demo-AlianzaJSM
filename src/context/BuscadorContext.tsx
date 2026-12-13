import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

interface BuscadorContextType {
  anioBusqueda: string
  setAnioBusqueda: (anio: string) => void
}

const BuscadorContext = createContext<BuscadorContextType | undefined>(undefined)

export const BuscadorProvider = ({ children }: { children: ReactNode }) => {
  const [anioBusqueda, setAnioBusqueda] = useState('')

  return (
    <BuscadorContext.Provider value={{ anioBusqueda, setAnioBusqueda }}>
      {children}
    </BuscadorContext.Provider>
  )
}

export const useBuscador = () => {
  const context = useContext(BuscadorContext)
  if (context === undefined) {
    throw new Error('useBuscador must be used within a BuscadorProvider')
  }
  return context
}
