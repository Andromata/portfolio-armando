import TextWithSvgCutout from "./TextWithSvgCutout";

/**
 * EJEMPLOS DE MORPHING con TextWithSvgCutout
 *
 * IMPORTANTE: Necesitas el MorphSVGPlugin (premium) de GSAP
 * Instalación: npm install gsap-trial (para probar) o compra en https://gsap.com/pricing
 */

export default function MorphingExamples() {
  return (
    <div className="p-8 space-y-12 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8">Ejemplos de Morphing SVG</h1>

      {/* Ejemplo 1: Corazón → Calavera → Cruz */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          1. Morphing: Corazón ❤️ → Calavera 💀 → Cruz ✝️
        </h2>
        <TextWithSvgCutout
          text="MORPH"
          fontSize={100}
          fillColor="#FF0066"
          shapeOffsetY={-10}
          shapeSize={2}
          shape={
            // Corazón
            <path d="M50,90 C20,60 0,40 0,25 C0,12 10,0 25,0 C35,0 45,5 50,15 C55,5 65,0 75,0 C90,0 100,12 100,25 C100,40 80,60 50,90 Z" />
          }
          morphShapes={[
            // Calavera
            <path
              key="skull"
              d="M50,5 C30,5 15,20 15,35 C15,42 17,48 20,53 L18,65 C18,68 20,70 23,70 L30,70 L30,80 C30,83 32,85 35,85 C38,85 40,83 40,80 L40,70 L45,70 L45,80 C45,83 47,85 50,85 C53,85 55,83 55,80 L55,70 L60,70 L60,80 C60,83 62,85 65,85 C68,85 70,83 70,80 L70,70 L77,70 C80,70 82,68 82,65 L80,53 C83,48 85,42 85,35 C85,20 70,5 50,5 Z M35,30 C35,26 38,23 42,23 C46,23 49,26 49,30 C49,34 46,37 42,37 C38,37 35,34 35,30 Z M51,30 C51,26 54,23 58,23 C62,23 65,26 65,30 C65,34 62,37 58,37 C54,37 51,34 51,30 Z M35,48 L37,52 L40,48 L43,52 L46,48 L50,52 L54,48 L57,52 L60,48 L63,52 L65,48 L63,45 L37,45 Z"
            />,
            // Cruz
            <path
              key="cross"
              d="M40,10 L60,10 L60,35 L85,35 L85,55 L60,55 L60,95 L40,95 L40,55 L15,55 L15,35 L40,35 Z"
            />,
          ]}
          morphConfig={{
            duration: 2.5,
            ease: "expo.inOut",
            repeat: -1,
            yoyo: true,
          }}
        />
      </div>

      {/* Ejemplo 2: Formas geométricas */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          2. Formas Geométricas: Cuadrado → Triángulo → Hexágono
        </h2>
        <TextWithSvgCutout
          text="SHAPES"
          fontSize={80}
          shape={<rect x="10" y="10" width="80" height="80" />}
          morphShapes={[
            // Triángulo
            <polygon key="triangle" points="50,10 90,90 10,90" />,
            // Hexágono
            <polygon
              key="hexagon"
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
            />,
          ]}
          morphConfig={{
            duration: 1.5,
            ease: "power2.inOut",
            repeat: -1,
            yoyo: true,
          }}
        />
      </div>

      {/* Ejemplo 3: Diamante → Rayo */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          3. Diamante → Rayo (Ejemplo del docs de GSAP)
        </h2>
        <TextWithSvgCutout
          text="POWER"
          fontSize={90}
          fillColor="#FFD700"
          shape={
            // Diamante
            <path d="M50,1 L99,50 L50,99 L1,50 L50,1 Z" />
          }
          morphShapes={[
            // Rayo
            <path
              key="lightning"
              d="M47.1,0.8 L73.3,0.8 L61.9,37.2 L77.1,37.2 L30.7,99.4 L45.8,51.9 L29,51.9 Z"
            />,
          ]}
          morphConfig={{
            duration: 2,
            ease: "expo.inOut",
            repeat: -1,
            yoyo: true,
          }}
        />
      </div>

      {/* Ejemplo 4: Múltiples shapes con timing personalizado */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          4. Morphing Rápido: Círculo → Cuadrado → Estrella → Corazón
        </h2>
        <TextWithSvgCutout
          text="FAST"
          fontSize={100}
          fillColor="#9B59B6"
          shape={<circle cx="50" cy="50" r="40" />}
          morphShapes={[
            <rect key="square" x="10" y="10" width="80" height="80" rx="5" />,
            <path
              key="star"
              d="M50 0 L61 35 L98 35 L68 57 L79 91 L50 70 L21 91 L32 57 L2 35 L39 35 Z"
            />,
            <path
              key="heart"
              d="M50,90 C20,60 0,40 0,25 C0,12 10,0 25,0 C35,0 45,5 50,15 C55,5 65,0 75,0 C90,0 100,12 100,25 C100,40 80,60 50,90 Z"
            />,
          ]}
          morphConfig={{
            duration: 1,
            ease: "power1.inOut",
            repeat: -1,
            yoyo: false, // No vuelve atrás, sigue adelante
          }}
        />
      </div>

      {/* Ejemplo 5: Animación lenta y suave */}
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">
          5. Morphing Suave y Lento
        </h2>
        <TextWithSvgCutout
          text="SMOOTH"
          fontSize={100}
          shape={<circle cx="50" cy="50" r="45" />}
          morphShapes={[
            <ellipse key="ellipse" cx="50" cy="50" rx="70" ry="30" />,
          ]}
          morphConfig={{
            duration: 4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }}
        />
      </div>

      {/* Instrucciones */}
      <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
        <h2 className="text-xl font-bold mb-2">
          📦 Instalación del MorphSVGPlugin
        </h2>
        <p className="mb-2">
          El MorphSVGPlugin es un plugin <strong>premium</strong> de GSAP.
          Necesitas:
        </p>
        <ol className="list-decimal list-inside space-y-2 mb-4">
          <li>
            Obtener acceso en{" "}
            <a
              href="https://gsap.com/pricing"
              className="text-blue-600 underline"
            >
              gsap.com/pricing
            </a>
          </li>
          <li>Descargar los archivos del plugin desde tu cuenta GSAP</li>
          <li>
            Colocar el archivo en tu proyecto (ej:{" "}
            <code className="bg-gray-200 px-1">src/gsap/</code>)
          </li>
          <li>
            Importarlo:{" "}
            <code className="bg-gray-200 px-1">
              import {"{ MorphSVGPlugin }"} from "gsap/MorphSVGPlugin"
            </code>
          </li>
        </ol>
        <p className="text-sm text-gray-600">
          O usar la versión trial:{" "}
          <code className="bg-gray-200 px-1">npm install gsap-trial</code>
        </p>
      </div>
    </div>
  );
}
