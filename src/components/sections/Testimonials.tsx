import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
    { 
        author: "Alejandrina Meda", 
        role: "Cliente Verificado", 
        quote: "Excelente servicio y atención profesional.", 
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" 
    },
    { 
        author: "Luis Madera", 
        role: "Cliente Verificado", 
        quote: "Resultados rápidos y comunicación clara.", 
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop" 
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Section Title */}
                    <div className="md:pr-12">
                        <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
                            La Voz de <br/> <span className="text-[#C6A87C] italic">Nuestros Clientes</span>
                        </h2>
                        <p className="text-zinc-400 text-lg max-w-md">
                            La confianza se construye con resultados. Historias reales de éxito en Tijuana.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="space-y-12">
                        {items.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="relative pl-8 border-l-2 border-[#C6A87C]"
                            >
                                <Quote className="w-8 h-8 text-[#C6A87C]/20 absolute -top-4 left-4" />
                                <p className="text-2xl md:text-3xl font-display italic text-zinc-200 mb-6 relative z-10">
                                    "{item.quote}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <img 
                                        src={item.image} 
                                        alt={item.author} 
                                        className="w-12 h-12 rounded-full object-cover grayscale opacity-70"
                                    />
                                    <div>
                                        <div className="font-bold text-white uppercase tracking-wider text-sm">{item.author}</div>
                                        <div className="text-xs text-[#C6A87C]">{item.role}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}