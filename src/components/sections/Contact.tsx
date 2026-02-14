import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook } from "lucide-react";
import { SpeedContactForm } from "@/components/features/SpeedContactForm";

export function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#080808] text-white relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    
                    {/* Contact Info & Map */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Contacto</h2>
                            <p className="text-zinc-400 font-light">Estamos listos para evaluar su caso. Visítenos o contáctenos hoy mismo.</p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Ubicación</h4>
                                    <p className="text-zinc-400 text-sm">Tijuana, Baja California, México</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Teléfonos</h4>
                                    <p className="text-zinc-400 text-sm">+52 663 153 6643</p>
                                    <p className="text-zinc-400 text-sm">+52 56 4800 2343</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Email</h4>
                                    <p className="text-zinc-400 text-sm">contacto@medapalacios.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Facebook className="w-6 h-6 text-[#C6A87C] mt-1" />
                                <div>
                                    <h4 className="font-bold text-white">Social</h4>
                                    <a href="https://www.facebook.com/profile.php?id=100064213261500" target="_blank" rel="noreferrer" className="text-zinc-400 text-sm hover:text-white underline">
                                        Facebook Oficial
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Map Integration */}
                        <div className="w-full h-64 border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3363.386762495286!2d-116.986729!3d32.5187479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d9470000000001%3A0x0!2sDespacho+Jur%C3%ADdico+Meda+Palacios!5e0!3m2!1ses!2smx!4v1600000000000!5m2!1ses!2smx" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy"
                                title="Mapa Ubicación"
                            />
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-[#030303] border border-white/10 p-8 md:p-12">
                        <h3 className="text-2xl font-display font-bold mb-8 text-center">Evaluación de Caso</h3>
                        <SpeedContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}