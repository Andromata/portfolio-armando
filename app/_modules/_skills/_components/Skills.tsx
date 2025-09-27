import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import * as d3 from "d3";

const skills = [
  { name: "React 19", level: 90 },
  { name: "Next.js 14", level: 85 },
  { name: "JavaScript", level: 95 },
  { name: "TypeScript", level: 80 },
  { name: "HTML/CSS semántico", level: 90 },
  { name: "BEM", level: 70 },
  { name: "ARIA", level: 65 },
  { name: "Redux", level: 80 },
  { name: "Context API", level: 75 },
  { name: "SSR", level: 70 },
  { name: "Sass", level: 75 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Bootstrap", level: 70 },
  { name: "PrimeReact", level: 60 },
  { name: "Lottie", level: 65 },
  { name: "Framer Motion", level: 70 },
  { name: "Jest", level: 75 },
  { name: "Cypress", level: 70 },
  { name: "Sonar", level: 60 },
  { name: "Node.js", level: 85 },
  { name: "Express", level: 80 },
  { name: "Sequelize", level: 75 },
  { name: "PostgreSQL", level: 80 },
  { name: "GitHub", level: 85 },
  { name: "Bitbucket", level: 75 },
  { name: "Jenkins", level: 70 },
  { name: "Jira", level: 75 },
  { name: "Figma", level: 70 },
  { name: "Slack", level: 80 },
  { name: "WebViews", level: 65 },
  { name: "KVS", level: 60 },
  { name: "Tracking", level: 65 },
  { name: "i18n", level: 75 },
  { name: "Inglés C1", level: 85 },
  { name: "Español nativo", level: 100 },
  { name: "Francés básico", level: 40 },
  { name: "Portugués básico", level: 40 },
];

export default function SkillsBubbles() {
  const containerRef = useRef(null);

  // Layout optimizado con d3.pack() - orden inverso para centrar habilidades altas
  const pack = d3.pack()
    .size([900, 900])
    .padding(8);
  
  const hierarchy = d3.hierarchy({ children: skills } as any)
    .sum((d: any) => 50 + (d.level * 0.5)) // Tamaño base + pequeña variación para diferencias menores
    .sort((a: any, b: any) => (a.value || 0) - (b.value || 0)); // Orden inverso: menores primero, mayores al centro
  
  const root = pack(hierarchy);
  const bubbles = root.leaves();

  // Color único para todas las burbujas
  const getSkillColor = () => {
    return "from-blue-400 to-blue-600";
  };

  // Función para obtener tamaño de texto basado en el radio
  const getTextSize = (radius: number) => {
    if (radius > 50) return "text-sm";
    if (radius > 35) return "text-xs";
    return "text-[10px]";
  };

  // Animaciones GSAP mejoradas
  useGSAP(() => {
    // Timeline principal para la entrada
    const tl = gsap.timeline();
    
    // Entrada inicial con efecto más dramático
    tl.fromTo(
      ".bubble",
      { 
        opacity: 0, 
        scale: 0,
        rotation: 360,
        filter: "blur(10px)"
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: {
          amount: 2,
          from: "center",
          grid: "auto"
        },
        ease: "elastic.out(1, 0.75)",
      }
    );

    // Palpitación muy moderada (reducción del 5%)
   

    // Flotación orgánica para cada burbuja
    document.querySelectorAll(".bubble").forEach((el, index) => {
      const radius = 8 + Math.random() * 15; // radio de movimiento
      const speed = 4 + Math.random() * 4; // duración base
      const delay = Math.random() * 2; // delay aleatorio
      
      // Movimiento en X (ondas sinusoidales)
      gsap.to(el, {
        x: `+=${radius}`,
        duration: speed,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: delay
      });

      // Movimiento en Y (ondas diferentes)
      gsap.to(el, {
        y: `+=${radius * 0.7}`,
        duration: speed * 1.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: delay + 0.5
      });

      // Variación de brillo
    
    });

    // Efecto de respiración del contenedor
    gsap.to(containerRef.current, {
      scale: 1.02,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }, []);

  // Función para manejar hover
  const handleMouseEnter = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, {
      scale: 1.2,
      zIndex: 10,
      duration: 0.3,
      ease: "back.out(1.7)"
    });
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      zIndex: 1,
      duration: 0.3,
      ease: "back.out(1.7)"
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/5 to-emerald-500/10 animate-pulse"></div>
      <div
        ref={containerRef}
        className="relative w-[900px] h-[900px] rounded-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/30 shadow-2xl"
      >
        {bubbles.map((bubble: any, i: number) => (
          <div
            key={i}
            className={`bubble absolute flex items-center justify-center rounded-full bg-gradient-to-br ${getSkillColor()} text-white font-semibold shadow-xl cursor-pointer transition-all duration-300 hover:shadow-2xl border border-white/20 backdrop-blur-sm`}
            style={{
              width: bubble.r * 2,
              height: bubble.r * 2,
              top: bubble.y - bubble.r + 50,
              left: bubble.x - bubble.r + 50,
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            title={`${bubble.data.name}: ${bubble.data.level}%`}
          >
            <span className={`text-center ${getTextSize(bubble.r)} leading-tight px-2 drop-shadow-lg`}>
              {bubble.data.name}
            </span>
            <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        ))}
        
        {/* Efecto de brillo central */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-radial from-white/5 to-transparent rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

