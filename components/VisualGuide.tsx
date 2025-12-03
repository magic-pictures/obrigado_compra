import React from 'react';
import { FileText, Image, Camera, MapPin, User, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

export const VisualGuide: React.FC = () => {
  return (
    <div className="relative w-full max-w-xs mx-auto mt-6 mb-2">
      {/* Phone Screen Mockup Container */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
        
        {/* Header Mockup */}
        <div className="bg-[#075E54] h-12 flex items-center px-4 space-x-3">
          <div className="w-8 h-8 rounded-full bg-slate-300/20" />
          <div className="h-3 w-24 bg-slate-300/20 rounded" />
        </div>

        {/* Chat Area Mockup */}
        <div className="bg-[#0b141a] h-32 p-4 relative opacity-90 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')]">
           <div className="absolute bottom-4 right-4 bg-[#005c4b] p-2 rounded-lg rounded-tr-none max-w-[80%]">
             <div className="h-2 w-20 bg-white/20 rounded mb-1"></div>
             <div className="h-2 w-12 bg-white/20 rounded"></div>
           </div>
        </div>

        {/* Attachment Sheet Mockup */}
        <div className="bg-[#1f2c34] p-6 pb-8">
            <div className="grid grid-cols-3 gap-6 text-center">
                
                {/* DOCUMENT ICON - THE HERO */}
                <motion.div 
                  className="flex flex-col items-center gap-2 relative z-10"
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 border-2 border-yellow-400">
                        <FileText className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[10px] text-slate-300 font-medium">Documento</span>
                    
                    {/* Cursor/Pointer Indicator */}
                    <div className="absolute -right-4 -bottom-4 bg-yellow-500 text-slate-900 text-[10px] font-bold px-2 py-1 rounded-full shadow-lg">
                        CLIQUE AQUI
                    </div>
                </motion.div>

                {/* CAMERA - Dimmed */}
                <div className="flex flex-col items-center gap-2 opacity-30 blur-[1px]">
                    <div className="w-14 h-14 rounded-full bg-pink-500 flex items-center justify-center">
                        <Camera className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[10px] text-slate-300">Câmera</span>
                </div>

                {/* GALLERY - Dimmed & Crossed */}
                <div className="flex flex-col items-center gap-2 opacity-30 blur-[1px] relative">
                    <div className="w-14 h-14 rounded-full bg-purple-500 flex items-center justify-center">
                        <Image className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-[10px] text-slate-300">Galeria</span>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-1 bg-red-500/80 rotate-45 transform" />
                    </div>
                </div>

                {/* Other Icons - Decor */}
                <div className="flex flex-col items-center gap-2 opacity-20 blur-[1px]">
                    <div className="w-14 h-14 rounded-full bg-orange-500 flex items-center justify-center">
                        <Headphones className="w-6 h-6 text-white" />
                    </div>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-20 blur-[1px]">
                    <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                    </div>
                </div>
                 <div className="flex flex-col items-center gap-2 opacity-20 blur-[1px]">
                    <div className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};