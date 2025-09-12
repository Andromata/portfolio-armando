"use client"
import { useLenis } from "@/app/contexts/LenisContext";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Actions() {
  const { scrollTo } = useLenis();
  
  return (
    <div className="flex flex-wrap gap-3">
      <Button 
        onClick={() => scrollTo("proyectos")} 
        className="bg-lime-500 hover:bg-lime-500/90 text-black"
      >
        Ver proyectos
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <Button
        asChild
        variant="outline"
        className="border-white/10 text-zinc-200 hover:bg-white/5 bg-transparent"
      >
        <Link href="/cv">Descargar CV</Link>
      </Button>
    </div>
  )
}