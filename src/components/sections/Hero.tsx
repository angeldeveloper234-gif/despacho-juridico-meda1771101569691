import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Office" 
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-[#030303]/80 to-[#030303]" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                
                {/* Left Content */}
                <div className="flex-1 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-6"
                    >
                        <h1 className="font-display leading-tight">
                            <span className="block text-white/40 italic text-4xl md:text-5xl mb-4">Justicia y</span> 
                            <span className="block text-white text-6xl md:text-8xl font-bold tracking-tighter">DEFENSA</span> 
                            <span className="block text-[#C6A87C] text-6xl md:text-8xl font-bold ml-0 md:ml-20">INTEGRAL</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-xl text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed font-light"
                    >
                        Protegemos su patrimonio y libertad con estrategias legales sólidas en Tijuana.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-[#b0936a] border-none rounded-none px-10 py-6 text-lg tracking-widest uppercase"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Consulta Inicial
                        </Button>
                    </motion.div>
                </div>

                {/* Right Floating Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="hidden md:block w-64 h-64 border border-[#C6A87C]/30 backdrop-blur-sm flex items-center justify-center p-8 relative"
                >
                    <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#C6A87C]" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#C6A87C]" />
                    <p className="font-display text-2xl text-center text-white/80 italic">
                        Est. Tijuana <br/> 
                        <span className="text-[#C6A87C] not-italic text-sm tracking-widest mt-2 block font-body">MEDA PALACIOS</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}