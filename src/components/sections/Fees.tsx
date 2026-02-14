import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const fees = [
    { 
        name: "Asesoría Inicial", 
        price: "Consulta", 
        features: ["Revisión de Caso", "Estrategia Legal", "Presupuesto Claro"] 
    },
    { 
        name: "Representación", 
        price: "A Medida", 
        featured: true, 
        features: ["Defensa Penal", "Litigio Civil", "Trámites Familiares", "Soporte Continuo"] 
    },
    { 
        name: "Corporativo", 
        price: "Iguala", 
        features: ["Contratos", "Laboral", "Blindaje Legal"] 
    }
];

export function Fees() {
    return (
        <section id="fees" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">Nuestros Honorarios</h2>
                    <p className="text-zinc-500 font-light">Transparencia y valor desde el primer día.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {fees.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-10 flex flex-col border transition-all duration-300 ${plan.featured
                                ? "bg-[#C6A87C]/10 border-[#C6A87C]/50 shadow-[0_0_30px_rgba(198,168,124,0.1)]"
                                : "bg-white/5 border-white/5 hover:border-white/20"
                                }`}
                        >
                            <h3 className="text-xl font-display font-bold mb-2 text-white">{plan.name}</h3>
                            <div className="text-3xl font-light text-[#C6A87C] mb-8">{plan.price}</div>

                            <ul className="space-y-4 mb-10 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-center gap-3 text-zinc-400 text-sm">
                                        <Check className="w-4 h-4 text-[#C6A87C]" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-none uppercase tracking-widest text-xs py-6 ${plan.featured ? "bg-[#C6A87C] text-black hover:bg-[#b0936a]" : "bg-transparent border border-white/20 hover:bg-white hover:text-black"}`}
                                onClick={() => window.location.href = '#contact'}
                            >
                                Solicitar Información
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}