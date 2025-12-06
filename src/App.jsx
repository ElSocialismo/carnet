import React from 'react';
import { QrCode, Share2, Trash2, Smartphone, Mail, MapPin, Phone, Globe, UserPlus, Instagram, Facebook, Twitter, Linkedin, Github } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-stone-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 relative">
        
        {/* Top Navigation (Mockup) */}
        <div className="bg-white p-4 flex justify-center items-center border-b border-stone-100">
          <h1 className="text-stone-800 font-semibold">Adriano Alejo - ClickCard</h1>
        </div>

        {/* Main Card Content */}
        <div className="relative bg-white m-4 rounded-2xl shadow-inner overflow-hidden border border-stone-100">
          
          {/* Header Background */}
          <div className="h-32 bg-[#d7ccc8] relative overflow-hidden">
            {/* Geometric shapes for background */}
            <div className="absolute top-0 left-0 w-full h-full">
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#a1887f] rounded-full opacity-50 mix-blend-multiply filter blur-xl"></div>
               <div className="absolute top-0 -right-10 w-40 h-40 bg-[#8d6e63] rounded-full opacity-50 mix-blend-multiply filter blur-xl"></div>
               <div className="absolute -bottom-20 left-20 w-40 h-40 bg-[#795548] rounded-full opacity-50 mix-blend-multiply filter blur-xl"></div>
            </div>
            
            {/* Logo Area */}
            <div className="absolute top-4 w-full flex justify-center">
               <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
                 <div className="w-5 h-5 bg-stone-800 rounded-sm"></div>
                 <span className="font-bold text-stone-800 text-sm">ClickCard</span>
               </div>
            </div>
          </div>

          {/* Profile Picture */}
          <div className="relative -mt-16 flex justify-center">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-stone-200">
              <img 
                src="/1755835857359.jpg" 
                alt="Perfil de Adriano Alejo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60";
                }}
              />
            </div>
          </div>

          {/* Action Bubbles */}
          <div className="flex justify-between px-12 -mt-8 mb-6 relative z-10">
             <button className="w-10 h-10 rounded-full bg-[#8d6e63] text-white flex items-center justify-center shadow-md hover:bg-[#795548] transition">
                <Smartphone size={20} />
             </button>
             <a href="mailto:adriano.aqp00@gmail.com" className="w-10 h-10 rounded-full bg-[#8d6e63] text-white flex items-center justify-center shadow-md hover:bg-[#795548] transition">
                <Mail size={20} />
             </a>
          </div>

          {/* User Info */}
          <div className="text-center px-6 pb-6">
            <h2 className="text-2xl font-bold text-stone-800">Adriano Alejo</h2>
            <p className="text-stone-500 font-medium mb-4">UX/UI Designer</p>
            
            <div className="flex justify-center gap-1 mb-4">
               <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
               <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
               <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
            </div>

            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Desarrollador de Software apasionado por la tecnología y el aprendizaje continuo. Busco nuevas oportunidades para aplicar mis habilidades y crecer profesionalmente enfrentando nuevos desafíos.
            </p>
          </div>

          {/* Social Media Bar */}
          <div className="bg-[#8d6e63] py-3 px-6 flex justify-center gap-8 text-white">
            <a href="https://github.com/ElSocialismo" target="_blank" rel="noopener noreferrer">
              <Github size={24} className="cursor-pointer hover:text-stone-200" />
            </a>
            <div className="w-px bg-white/30"></div>
            <a href="https://www.linkedin.com/in/adriano-javier-alejo-mendoza-2b790328a/" target="_blank" rel="noopener noreferrer">
              <Linkedin size={24} className="cursor-pointer hover:text-stone-200" />
            </a>
          </div>

          {/* Contact Details */}
          <div className="p-6 space-y-4 bg-stone-50">
            <div className="flex items-center gap-4 text-stone-600">
              <Phone className="text-[#8d6e63]" size={20} />
              <span className="text-sm font-medium">979172678</span>
            </div>
            <a href="mailto:adriano.aqp00@gmail.com" className="flex items-center gap-4 text-stone-600 hover:bg-stone-100 p-2 -ml-2 rounded-lg transition">
              <Mail className="text-[#8d6e63]" size={20} />
              <span className="text-sm font-medium">adriano.aqp00@gmail.com</span>
            </a>
            <a href="https://wa.me/979172678" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-stone-600 hover:bg-stone-100 p-2 -ml-2 rounded-lg transition">
              <div className="w-5 h-5 rounded-full border border-[#8d6e63] flex items-center justify-center text-[#8d6e63] text-[10px] font-bold">W</div>
              <span className="text-sm font-medium">WhatsApp</span>
            </a>
            <a href="https://www.linkedin.com/in/adriano-javier-alejo-mendoza-2b790328a/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-stone-600 hover:bg-stone-100 p-2 -ml-2 rounded-lg transition">
              <Linkedin className="text-[#8d6e63]" size={20} />
              <span className="text-sm font-medium">Linkedin</span>
            </a>
            <div className="flex items-start gap-4 text-stone-600">
              <MapPin className="text-[#8d6e63]" size={20} />
              <span className="text-sm font-medium">Arequipa, Peru</span>
            </div>
          </div>

          {/* Add Contact Button */}
          <div className="p-6 pt-2 bg-stone-50 text-center">
            <button className="w-full bg-[#8d6e63] hover:bg-[#795548] text-white font-bold py-3 px-6 rounded-full shadow-lg transition flex items-center justify-center gap-2">
              Guardar Contacto
            </button>
            
            <div className="mt-4 flex items-center justify-center gap-1 text-xs text-stone-400">
              <span>Creado por</span>
              <div className="flex items-center gap-1 font-bold text-stone-500">
                 <div className="w-3 h-3 bg-stone-400 rounded-sm"></div>
                 ClickCard
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
