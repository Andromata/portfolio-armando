const Lottie = ({ 
  width,
  height,
  size = 24,
  color = "#0F0F0F",
  className,
  ...props
}: { 
  width?: number; 
  height?: number;
  size?: number;
  color?: string;
  className?: string;
  [key: string]: any;
}) => {
  const iconSize = width || height || size;
  return (
    <svg 
      width={iconSize} 
      height={iconSize} 
      viewBox="0 0 512 512" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Logo de Lottie - Curva de Bézier característica (basado en el logo oficial) */}
      <path 
        d="M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64z" 
        fill={color}
        opacity="0.1"
      />
      {/* Curva de Bézier suave característica del logo de Lottie */}
      <path 
        d="M128 256 C 128 180, 180 128, 256 128 C 332 128, 384 180, 384 256 C 384 332, 332 384, 256 384 C 180 384, 128 332, 128 256 Z" 
        fill="none"
        stroke={color}
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Curva interna más suave */}
      <path 
        d="M192 256 C 192 220, 220 192, 256 192 C 292 192, 320 220, 320 256 C 320 292, 292 320, 256 320 C 220 320, 192 292, 192 256 Z" 
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </svg>
  );
};

export default Lottie;
