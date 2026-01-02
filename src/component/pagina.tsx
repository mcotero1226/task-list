import DotGrid from "../conficomponent/pagina"
import { ReactNode } from "react"

type Props = {
  children: ReactNode
}

function Pagina({ children }: Props) {
  return (
    <div className="relative w-full min-h-screen bg-black overflow-hidden">

      {/* Fondo */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <DotGrid
          dotSize={10}
          gap={15}
          baseColor="#ff1e1e"
          activeColor="#ff3b3b"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>

      {/* Contenido */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        {children}
      </div>

    </div>
  )
}

export default Pagina


