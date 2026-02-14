import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10 overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center">
                    <motion.h1 
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[12vw] font-display font-bold leading-none text-[#1a1a1a] select-none tracking-tighter"
                    >
                        MEDA PALACIOS
                    </motion.h1>
                    
                    <div className="w-full flex flex-col md:flex-row justify-between items-center mt-12 border-t border-white/10 pt-8 text-zinc-500 text-sm font-mono">
                        <p>© {new Date().getFullYear()} Meda & Asociados. Todos los derechos reservados.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                            <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos Legales</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}