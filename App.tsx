import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Paperclip, MessageCircleQuestion, ChevronLeft } from 'lucide-react';
import { VisualGuide } from './components/VisualGuide';
import { WhatsAppButton } from './components/WhatsAppButton';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10
    }
  }
};

const App: React.FC = () => {
  useEffect(() => {
    // Fire confetti on load to create dopamine hit
    if (window.confetti) {
      window.confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22c55e', '#fbbf24', '#f472b6', '#3b82f6'],
        disableForReducedMotion: true
      });
      
      // Secondary burst for extra celebration
      setTimeout(() => {
        window.confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#22c55e', '#fbbf24']
        });
        window.confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#22c55e', '#fbbf24']
        });
      }, 500);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center p-4 relative overflow-x-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        className="w-full max-w-lg z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* HERO SECTION */}
        <motion.div variants={itemVariants} className="text-center mb-10">
          <motion.div 
            className="inline-flex items-center justify-center p-3 rounded-full bg-green-500/10 mb-4 ring-1 ring-green-500/30"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
          >
            <CheckCircle2 className="w-16 h-16 text-green-500 animate-pulse-slow drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
          </motion.div>
          
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-slate-400 mb-3">
            Pagamento Confirmado!<br/>A Mágica começou. ✨
          </h1>
          <p className="text-slate-400 text-lg">
            Recebemos seu pedido com sucesso.<br/>Agora só falta um passo importante.
          </p>
        </motion.div>

        {/* INSTRUCTION CARD */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-800 p-6 md:p-8 shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-colors duration-500">
            
            {/* Subtle Gradient Border Effect */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent opacity-50" />

            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center justify-center gap-2">
                <Paperclip className="w-5 h-5 text-indigo-400" />
                Como enviar suas fotos
              </h2>
            </div>

            {/* Step 1 */}
            <div className="mb-6 flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 font-bold text-sm border border-slate-700">
                1
              </div>
              <p className="text-slate-300 text-sm md:text-base pt-1">
                Toque no botão verde abaixo para abrir nosso <strong>WhatsApp</strong>.
              </p>
            </div>

            {/* Step 2 - CRITICAL WARNING */}
            <div className="relative bg-yellow-950/20 border border-yellow-700/30 rounded-2xl p-5 mb-4">
              <div className="absolute -top-3 -left-2 bg-yellow-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <AlertTriangle className="w-3 h-3" />
                IMPORTANTE
              </div>
              
              <div className="flex items-start gap-4 mt-1">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 font-bold text-sm border border-yellow-500/20">
                  2
                </div>
                <div className="space-y-3 w-full">
                  <p className="text-slate-200 text-sm md:text-base">
                    Ao anexar no WhatsApp, escolha a opção <strong className="text-yellow-400">DOCUMENTO</strong> e não Galeria/Fotos.
                  </p>
                  
                  {/* VISUAL MOCKUP */}
                  <VisualGuide />

                  <p className="text-xs text-slate-500 text-center italic">
                    Isso garante que a qualidade máxima da sua foto seja preservada.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariants} className="mb-12">
          <WhatsAppButton />
          <p className="text-center text-slate-500 text-sm mt-3">
            Geralmente respondemos em menos de 5 minutos.
          </p>
        </motion.div>

        {/* FOOTER */}
        <motion.div variants={itemVariants} className="flex flex-col items-center gap-4 text-sm text-slate-500 border-t border-slate-900 pt-8">
           <a href="#" className="flex items-center gap-2 hover:text-slate-300 transition-colors">
             <MessageCircleQuestion className="w-4 h-4" />
             Precisa de ajuda com o pedido? Falar com Suporte.
           </a>
           
           <a href="#" className="flex items-center gap-2 hover:text-slate-300 transition-colors mt-2">
             <ChevronLeft className="w-4 h-4" />
             Voltar ao Início
           </a>
        </motion.div>

      </motion.div>
    </div>
  );
};

export default App;