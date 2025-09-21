// "use client";

// import { createContext, useContext, useState, ReactNode } from "react";
// import Lenis from "lenis";

// type LenisStoreType = {
//   lenis: Lenis | null;
//   setLenis: (lenis: Lenis) => void;
// };

// const LenisContext = createContext<LenisStoreType | undefined>(undefined);

// export function LenisProvider({ children }: { children: ReactNode }) {
//   const [lenis, setLenis] = useState<Lenis | null>(null);

//   return (
//     <LenisContext.Provider value={{ lenis, setLenis }}>
//       {children}
//     </LenisContext.Provider>
//   );
// }

// export function useLenisStore() {
//   const context = useContext(LenisContext);
//   if (!context) {
//     throw new Error("useLenisStore debe usarse dentro de LenisProvider");
//   }
//   return context;
// }
