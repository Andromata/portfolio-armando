import TextWithSvgCutout from "./TextWithSvgCutout";
import { Kode_Mono } from "next/font/google";
const kodeMono = Kode_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kode-mono",
  display: "swap",
  fallback: ["Courier New", "Courier", "monospace"],
});

/**
 * EJEMPLOS DE USO del componente TextWithSvgCutout
 */

export default function ExamplesPage() {
  return (
    <div className="p-8 space-y-12 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">Ejemplos de TextWithSvgCutout</h1>

      {/* Ejemplo 1: Círculo básico */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">1. Círculo básico</h2>
        <TextWithSvgCutout
          text="HELLO"
          shape={<circle cx="50" cy="50" r="40" />}
          fillColor="#FF6B6B"
          fontSize={100}
          shapeSize={1.5}
          shapeOffsetY={-10}
          fontFamily={kodeMono.style.fontFamily}
          fontWeight={700}
        />
      </div>

      {/* Ejemplo 2: Estrella con tamaño controlado */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">2. Estrella (escala 2x)</h2>
        <TextWithSvgCutout
          text="STAR"
          shape={
            <path d="M50 0 L61 35 L98 35 L68 57 L79 91 L50 70 L21 91 L32 57 L2 35 L39 35 Z" />
          }
          fillColor="#FFD700"
          fontSize={120}
          shapeSize={2} // Doble de tamaño
          strokeWidth={6}
          fontFamily={kodeMono.style.fontFamily}
          fontWeight={900}
        />
      </div>

      {/* Ejemplo 3: Corazón con dimensiones específicas */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          3. Corazón (dimensiones específicas)
        </h2>
        <TextWithSvgCutout
          text="LOVE"
          shape={
            <path d="M50,90 C20,60 0,40 0,25 C0,12 10,0 25,0 C35,0 45,5 50,15 C55,5 65,0 75,0 C90,0 100,12 100,25 C100,40 80,60 50,90 Z" />
          }
          fillColor="#FF1493"
          fontSize={100}
          shapeWidth={200} // Ancho específico
          shapeHeight={200} // Alto específico
        />
      </div>

      {/* Ejemplo 4: Rectángulo redondeado pequeño */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          4. Rectángulo redondeado (pequeño)
        </h2>
        <TextWithSvgCutout
          text="BOX"
          shape={<rect x="10" y="10" width="80" height="80" rx="15" />}
          fillColor="#4ECDC4"
          fontSize={80}
          shapeSize={0.8} // 80% del tamaño original
          strokeWidth={5}
        />
      </div>

      {/* Ejemplo 5: Hexágono grande */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          5. Hexágono (3x más grande)
        </h2>
        <TextWithSvgCutout
          text="HEX"
          shape={<polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" />}
          fillColor="#9B59B6"
          fontSize={140}
          shapeSize={3} // Triple de tamaño
          strokeWidth={10}
        />
      </div>

      {/* Ejemplo 6: Triángulo con viewBox personalizado */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">6. Triángulo</h2>
        <TextWithSvgCutout
          text="PLAY"
          shape={<polygon points="50,10 90,90 10,90" />}
          fillColor="#2ECC71"
          fontSize={100}
          shapeSize={1.5}
          strokeWidth={7}
        />
      </div>

      {/* Ejemplo 7: Path complejo (nube) */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          7. Forma compleja (nube)
        </h2>
        <TextWithSvgCutout
          text="CLOUD"
          shape={
            <path d="M80,40 C80,25 68,15 55,15 C50,15 45,17 40,20 C37,12 30,5 20,5 C10,5 0,15 0,25 C0,27 0,28 1,30 C-2,33 -3,37 -3,42 C-3,52 5,60 15,60 L70,60 C82,60 92,50 92,38 C92,35 91,32 89,30 C85,33 80,35 75,35 C82,35 88,29 88,22 C88,15 82,9 75,9 C70,9 66,11 63,15 C61,10 57,6 52,4 C67,7 78,20 80,40 Z" />
          }
          fillColor="#3498DB"
          fontSize={90}
          shapeWidth={250}
          shapeHeight={150}
        />
      </div>

      {/* Ejemplo 8: SVG personalizado completo */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">8. Logo personalizado</h2>
        <TextWithSvgCutout
          text="LOGO"
          shape={
            <g>
              <circle cx="50" cy="50" r="45" />
              <circle cx="50" cy="50" r="30" fill="white" />
            </g>
          }
          fillColor="#E74C3C"
          fontSize={100}
          shapeSize={1.8}
          strokeWidth={8}
        />
      </div>
    </div>
  );
}
