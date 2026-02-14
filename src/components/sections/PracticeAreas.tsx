import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    { id: "01", title: "Derecho Civil", desc: "Contratos, disputas y obligaciones." },
    { id: "02", title: "Familiar", desc: "Divorcios, custodia y pensiones." },
    { id: "03", title: "Penal", desc: "Defensa estratégica y debido proceso." },
    { id: "04", title: "Inmobiliario", desc: "Regularización y litigio de propiedades." }
];

export function PracticeAreas() {
    return (
        <section id="areas" className="py-32 bg-[#030303] text-white relative noise-bg">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 border-b border-white/10 pb-8 flex justify-between items-end"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-[#C6A87C]">Áreas de Práctica</h2>
                    <span className="hidden md:block text-zinc-500 font-mono">ESPECIALIZACIÓN JURÍDICA</span>
                </motion.div>

                <div className="grid grid-cols-1">
                    {areas.map((area, index) => (
                        <motion.div
                            key={area.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 py-12 hover:bg-white/5 transition-colors duration-500 cursor-default"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4">
                                <div className="flex items-baseline gap-8">
                                    <span className="font-mono text-[#C6A87C] text-sm">{area.id}</span>
                                    <h3 className="text-3xl md:text-5xl font-display text-zinc-300 group-hover:text-white transition-colors">
                                        {area.title}
                                    </h3>
                                </div>
                                
                                <div className="flex items-center gap-8">
                                    <p className="text-zinc-500 group-hover:text-zinc-300 transition-colors max-w-xs text-sm md:text-right">
                                        {area.desc}
                                    </p>
                                    <ArrowUpRight className="w-6 h-6 text-[#C6A87C] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2 group-hover:-translate-y-2" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}