"use client"
import { createContext, ReactNode, useState } from "react"

type navContextType = {
  isPdf: boolean
  setIsPdf: (v: boolean) => void
}

export const NavbarContext = createContext<navContextType>({
  isPdf: false,
  setIsPdf: () => {},
})

export const NavbarContextProvider = ({ children }: { children: ReactNode }) => {
  const [isPdf, setIsPdf] = useState(false)

  return (
    <NavbarContext.Provider
      value={{
        isPdf,
        setIsPdf,
      }}
    >
      {children}
    </NavbarContext.Provider>
  )
}
