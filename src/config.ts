export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "958e5eb8-634d-4c2c-a5a6-bb5564f6c4c3",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "#contact", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            title: "Asistente Legal",
            subtitle: "Meda Palacios | En línea",
            footerText: "Asesoría preliminar IA",
            // Gold/Brown Theme
            primaryColor: "bg-gradient-to-r from-[#C6A87C] to-[#A08050]", 
            gradient: "from-[#C6A87C] to-[#8C7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "Bienvenido a Meda Palacios. ¿Tiene alguna consulta legal urgente?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión. Por favor intente más tarde.",
            fallback: "Entendido. ¿Podría darme más detalles?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Cliente Potencial",
        email: "cliente@ejemplo.com",
        whatsapp: "+521234567890"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};