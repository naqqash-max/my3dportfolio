import { Scroll } from '@react-three/drei';
import { ArrowRight, Terminal as TerminalIcon, Cpu, Globe, Zap, Award, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Terminal } from './Terminal';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audioManager } from '../utils/audio';

export const Overlay = ({ 
  selectedCert, 
  onCertClose, 
  isCVOpen, 
  setIsCVOpen,
  isContactOpen,
  setIsContactOpen,
  isProjectsOpen,
  setIsProjectsOpen,
  certIndex,
  onCertNext,
  onCertPrev,
  canCertNext,
  canCertPrev
}: { 
  selectedCert: any, 
  onCertClose: () => void,
  isCVOpen: boolean,
  setIsCVOpen: (val: boolean) => void,
  isContactOpen: boolean,
  setIsContactOpen: (val: boolean) => void,
  isProjectsOpen: boolean,
  setIsProjectsOpen: (val: boolean) => void,
  certIndex?: number,
  onCertNext?: () => void,
  onCertPrev?: () => void,
  canCertNext?: boolean,
  canCertPrev?: boolean
}) => {
  return (
    <>
      <Scroll html style={{ width: '100%' }}>
        {/* Section 1: Hero */}
        <section className="h-screen flex flex-col justify-center items-start px-6 md:px-12 w-full pointer-events-none">
          <div className="max-w-3xl pointer-events-auto">
            <div className="flex items-center gap-2 mb-4 text-cyan-400 font-mono text-xs md:text-sm tracking-widest">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              <span>SYSTEM ONLINE</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-bold mb-2 tracking-tighter text-white leading-none">
              NAQQASH
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              FULL-STACK WEB DEVELOPER
            </h2>
            <p className="text-base md:text-xl text-gray-400 font-mono mb-8 max-w-lg border-l-2 border-cyan-500/50 pl-4">
              Building responsive, scalable, and interactive web applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button 
                onClick={() => {
                  setIsCVOpen(true);
                }}
                className="cursor-hover group flex items-center justify-center gap-2 px-6 md:px-8 py-2 md:py-3 bg-white text-black font-bold text-sm md:text-base rounded-full hover:bg-cyan-400 transition-all hover:scale-105"
              >
                VIEW CV
                <ArrowRight size={16} className="hidden md:inline group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="relative group/contact">
                {/* Tooltip */}
                <motion.div 
                  initial={{ opacity: 0, y: 10, x: '-50%' }}
                  whileHover={{ opacity: 1, y: -10 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-cyan-500 text-black text-xs font-bold rounded-lg whitespace-nowrap pointer-events-none opacity-0 group-hover/contact:opacity-100 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                >
                  Click to Email Me!
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-cyan-500 rotate-45" />
                </motion.div>

                <button 
                  onClick={() => {
                    setIsContactOpen(true);
                  }}
                  className="cursor-hover px-6 md:px-8 py-2 md:py-3 border border-white/20 text-white font-bold text-sm md:text-base rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  CONTACT ME
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: About & Services */}
        <section className="h-screen flex flex-col justify-center items-center md:items-end px-6 md:px-12 w-full pointer-events-none">
          <div className="max-w-4xl w-full flex flex-col gap-8 md:gap-12 pointer-events-auto">
            
            {/* Terminal About */}
            <div className="w-full">
              <div className="flex items-center gap-2 mb-4 text-green-400 font-mono text-xs md:text-sm tracking-widest">
                <TerminalIcon size={14} className="md:size-4" />
                <span>ABOUT_ME.EXE</span>
              </div>
              <Terminal />
            </div>

            {/* Services Grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <div 
                className="p-4 md:p-6 border border-white/10 rounded-xl bg-black/50 backdrop-blur-sm hover:border-cyan-400/50 transition-all group cursor-hover"
              >
                <Globe className="text-cyan-400 mb-2 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="text-lg md:text-xl font-bold mb-1">Frontend Dev</h3>
                <p className="text-xs md:text-sm text-gray-500">React, Next.js, Three.js experiences.</p>
              </div>
              <div 
                className="p-4 md:p-6 border border-white/10 rounded-xl bg-black/50 backdrop-blur-sm hover:border-purple-400/50 transition-all group cursor-hover"
              >
                <Cpu className="text-purple-400 mb-2 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="text-lg md:text-xl font-bold mb-1">Full-Stack Apps</h3>
                <p className="text-xs md:text-sm text-gray-500">Node.js, Databases, API integration.</p>
              </div>
              <button 
                onClick={() => setIsProjectsOpen(true)}
                className="p-4 md:p-6 border border-white/10 rounded-xl bg-black/50 backdrop-blur-sm hover:border-blue-400/50 transition-all group cursor-hover cursor-pointer text-left"
              >
                <Zap className="text-blue-400 mb-2 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="text-lg md:text-xl font-bold mb-1">Projects</h3>
                <p className="text-xs md:text-sm text-gray-500">Portfolio & case studies.</p>
              </button>
            </div>

          </div>
        </section>

        {/* Section 3: Certificates */}
        <section className="h-screen flex flex-col items-center px-6 md:px-12 w-full pointer-events-none relative">
          {/* Title Section - Top */}
          <div className="pt-8 md:pt-16 max-w-2xl text-center pointer-events-auto mb-auto relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4 text-yellow-400 font-mono text-xs md:text-sm tracking-widest">
              <Award size={14} className="md:size-4" />
              <span>CERTIFICATIONS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">VERIFIED SKILLS</h2>
            <p className="text-xs md:text-base text-gray-400">Click on a certificate card to view details.</p>
          </div>
          
          {/* Certificates Display - Middle - Auto centered */}
          <div className="flex-1 flex items-center justify-center w-full">
            {/* Certificates rendered here via 3D canvas */}
          </div>
          
          {/* Navigation Buttons - Bottom */}
          <div className="pb-16 flex items-center justify-center gap-8 pointer-events-auto">
            <button
              onClick={onCertPrev}
              disabled={!canCertPrev}
              className={`p-3 rounded-full border transition-all ${
                canCertPrev
                  ? 'border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/10 cursor-pointer'
                  : 'border-gray-600/30 opacity-30 cursor-not-allowed'
              }`}
            >
              <ChevronLeft size={24} className="text-cyan-400" />
            </button>
            
            <div className="text-gray-500 font-mono text-sm min-w-12">
              {certIndex !== undefined ? `${certIndex + 1} / 6` : ''}
            </div>
            
            <button
              onClick={onCertNext}
              disabled={!canCertNext}
              className={`p-3 rounded-full border transition-all ${
                canCertNext
                  ? 'border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/10 cursor-pointer'
                  : 'border-gray-600/30 opacity-30 cursor-not-allowed'
              }`}
            >
              <ChevronRight size={24} className="text-cyan-400" />
            </button>
          </div>
        </section>
      </Scroll>
    </>
  );
};
