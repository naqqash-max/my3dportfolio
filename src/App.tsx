/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas } from '@react-three/fiber';
import { ScrollControls, Environment, Stars } from '@react-three/drei';
import { SceneContent } from './components/Scene';
import { Overlay } from './components/Overlay';
import { Effects } from './components/Effects';
import { AmbientSound } from './components/Audio';
import { Cursor } from './components/Cursor';
import { Suspense, useState, useEffect } from 'react';

export default function App() {
  const [selectedCert, setSelectedCert] = useState<any>(null);
  const [isCVOpen, setIsCVOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [certIndex, setCertIndex] = useState(0);

  const handleCertNext = () => {
    setCertIndex(prev => Math.min(prev + 1, 3)); // Max 6 certs, 3 per view
  };

  const handleCertPrev = () => {
    setCertIndex(prev => Math.max(prev - 1, 0));
  };

  return (
    <div className="w-full h-screen bg-black relative cursor-none">
      <AmbientSound />
      <Canvas
        shadows
        camera={{ position: [0, 0, 10], fov: 35 }}
        gl={{ antialias: false, alpha: false }}
        dpr={[1, 1.5]} // Optimization for high DPI screens
      >
        <color attach="background" args={['#050505']} />
        
        <Suspense fallback={null}>
          <Cursor />
          <ScrollControls pages={3} damping={0.2}>
            {/* 3D Content */}
            <SceneContent onCertSelect={setSelectedCert} certIndex={certIndex} onCertNext={handleCertNext} onCertPrev={handleCertPrev} />
            
            {/* HTML Overlay */}
            <Overlay 
              selectedCert={selectedCert} 
              onCertClose={() => setSelectedCert(null)} 
              isCVOpen={isCVOpen}
              setIsCVOpen={setIsCVOpen}
              isContactOpen={isContactOpen}
              setIsContactOpen={setIsContactOpen}
              isProjectsOpen={isProjectsOpen}
              setIsProjectsOpen={setIsProjectsOpen}
              certIndex={certIndex}
              onCertNext={handleCertNext}
              onCertPrev={handleCertPrev}
              canCertNext={certIndex + 3 < 6}
              canCertPrev={certIndex > 0}
            />
          </ScrollControls>
          
          {/* Environment & Lighting */}
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} castShadow />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          {/* Post Processing */}
          <Effects />
        </Suspense>
      </Canvas>

      {/* Global Modals (Outside Canvas) */}
      <GlobalModals 
        selectedCert={selectedCert} 
        onCertClose={() => setSelectedCert(null)}
        isCVOpen={isCVOpen}
        setIsCVOpen={setIsCVOpen}
        isContactOpen={isContactOpen}
        setIsContactOpen={setIsContactOpen}
        isProjectsOpen={isProjectsOpen}
        setIsProjectsOpen={setIsProjectsOpen}
      />
    </div>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Zap, Globe, Mail, Copy, Check, Send, Code } from 'lucide-react';
import { audioManager } from './utils/audio';

const GlobalModals = ({ selectedCert, onCertClose, isCVOpen, setIsCVOpen, isContactOpen, setIsContactOpen, isProjectsOpen, setIsProjectsOpen }: any) => {
  const [copied, setCopied] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText('contact.naqqash@proton.me');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Reset image states when cert changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [selectedCert]);

  return (
    <>
      {/* Contact Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 cursor-default"
            onClick={() => {
              setIsContactOpen(false);
            }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#0a0a0a] border border-cyan-500/30 rounded-2xl w-full max-w-lg relative shadow-[0_0_50px_rgba(6,182,212,0.15)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Background Element */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse" />
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping" />
                      <span className="text-cyan-500 font-mono text-[10px] tracking-[0.3em] uppercase">Establish Connection</span>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter">GET IN TOUCH</h3>
                  </div>
                  <button 
                    onClick={() => {
                      setIsContactOpen(false);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-xl group hover:border-cyan-500/50 transition-all">
                    <p className="text-gray-500 font-mono text-[10px] uppercase mb-2 tracking-widest">Direct Email</p>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-lg font-medium text-white truncate">contact.naqqash@proton.me</span>
                      <button 
                        onClick={copyToClipboard}
                        className="p-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg transition-all cursor-pointer flex-shrink-0"
                      >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <a 
                      href="mailto:contact.naqqash@proton.me?subject=Contact from Website&body=Hi, I found your website and would like to get in touch."
                      className="flex flex-col items-center justify-center gap-3 p-6 bg-cyan-500 text-black rounded-xl font-bold hover:bg-cyan-400 transition-all group cursor-pointer"
                    >
                      <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      <span>OPEN MAIL</span>
                    </a>
                    <div className="flex flex-col items-center justify-center gap-3 p-6 bg-white/5 border border-white/10 rounded-xl text-gray-400">
                      <Globe size={24} />
                      <span className="text-xs font-mono">PAKISTAN (GMT+5)</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-[10px] font-mono text-gray-600 text-center uppercase tracking-widest">
                    Encrypted Channel // Secure Link
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 cursor-default"
            onClick={() => {
                onCertClose();
            }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#111] border border-white/20 rounded-2xl overflow-hidden max-w-2xl w-full relative shadow-2xl shadow-cyan-500/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => {
                    onCertClose();
                }}
                className="absolute top-4 right-4 z-10 text-gray-400 hover:text-white transition-colors cursor-hover bg-black/50 p-2 rounded-lg"
              >
                <X size={24} />
              </button>
              
              {/* Certificate Image */}
              <div className="relative w-full bg-black/50 min-h-[300px] flex items-center justify-center">
                {!imageError ? (
                  <>
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                      </div>
                    )}
                    <img 
                      src={selectedCert.image} 
                      alt={selectedCert.title}
                      className={`w-full h-auto object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onLoad={() => setImageLoaded(true)}
                      onError={() => setImageError(true)}
                    />
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center w-full h-96 text-center">
                    <Award size={64} className="text-cyan-500/30 mb-4" />
                    <p className="text-gray-400 text-sm">Certificate image not found</p>
                    <p className="text-gray-500 text-xs mt-2">Place your certificate image at:<br/><code className="text-cyan-400/50 font-mono text-[10px]">{selectedCert.image}</code></p>
                  </div>
                )}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-purple-500" />
              </div>

              {/* Certificate Details */}
              <div className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <Award className="text-cyan-400 flex-shrink-0" size={48} />
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold mb-2">{selectedCert.title}</h3>
                    <p className="text-xl text-cyan-400 font-mono">{selectedCert.issuer}</p>
                  </div>
                </div>
              
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <p className="text-sm text-gray-300">
                      {selectedCert.description || "This certification verifies professional expertise and demonstrated knowledge in the respective field."}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => {
                      onCertClose();
                    }}
                    className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-center rounded-lg transition-colors"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Digital CV Modal */}
      <AnimatePresence>
        {isCVOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 cursor-default"
            onClick={() => {
              setIsCVOpen(false);
            }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#0a0a0a] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative shadow-2xl shadow-cyan-500/10"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Bar */}
              <div className="sticky top-0 z-10 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 p-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-2xl">
                    N
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight">NAQQASH</h3>
                    <p className="text-cyan-400 font-mono text-xs tracking-widest uppercase">Computer Operator / Developer</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={async () => {
                      try {
                        const response = await fetch('/cv.pdf');
                        const blob = await response.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'Naqqash_CV.pdf';
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        window.URL.revokeObjectURL(url);
                      } catch (error) {
                        console.error('Download failed:', error);
                        // Fallback to direct link
                        window.open('/cv.pdf', '_blank');
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all text-sm font-mono cursor-pointer"
                  >
                    <Zap size={14} /> DOWNLOAD_PDF
                  </button>
                  <button 
                    onClick={() => {
                      setIsCVOpen(false);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-hover"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* CV Content */}
              <div className="p-8 md:p-12 grid md:grid-cols-3 gap-12">
                
                {/* Left Column: Info */}
                <div className="space-y-10">
                  <section>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] mb-4">Contact</h4>
                    <div className="space-y-3 text-sm font-mono">
                      <p className="flex items-center gap-3 text-gray-300">
                        <Globe size={14} className="text-cyan-500" /> Rawalpindi, Pakistan
                      </p>
                      <p className="flex items-center gap-3 text-gray-300">
                        <Zap size={14} className="text-cyan-500" /> naqqashabbaxi@gmail.com
                      </p>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] mb-4">About Me</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      Motivated BSCS student aiming to strengthen technical expertise, enhance practical IT skills, and build a solid foundation for future professional growth.
                    </p>
                  </section>

                  <section>
                    <h4 className="text-xs font-mono text-gray-500 uppercase tracking-[0.3em] mb-4">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {["Computer Operator", "MS Office", "Cyber Security", "Digital Forensics", "Troubleshooting", "Customer Support"].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Right Column: Experience & Education */}
                <div className="md:col-span-2 space-y-12">
                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-[1px] bg-cyan-500" />
                      <h4 className="text-lg font-bold tracking-tight">Work Experience</h4>
                    </div>
                    <div className="relative pl-8 border-l border-white/5 space-y-8">
                      <div className="relative">
                        <div className="absolute -left-[37px] top-1 w-4 h-4 bg-cyan-500 rounded-full border-4 border-[#0a0a0a]" />
                        <div className="flex justify-between items-start mb-2">
                          <h5 className="font-bold text-white">Customer Sales Representative</h5>
                          <span className="text-xs font-mono text-cyan-500">2021 — 2023</span>
                        </div>
                        <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
                          <li>Handled customer inquiries and provided support with clear communication.</li>
                          <li>Maintained records, updated systems, and ensured timely follow-ups.</li>
                          <li>Assisted in meeting sales and customer satisfaction targets.</li>
                          <li>Strengthened interpersonal and problem-solving skills.</li>
                        </ul>
                      </div>
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-[1px] bg-purple-500" />
                      <h4 className="text-lg font-bold tracking-tight">Education</h4>
                    </div>
                    <div className="relative pl-8 border-l border-white/5 space-y-8">
                      <div className="relative">
                        <div className="absolute -left-[37px] top-1 w-4 h-4 bg-purple-500 rounded-full border-4 border-[#0a0a0a]" />
                        <div className="flex justify-between items-start mb-1">
                          <h5 className="font-bold text-white">Bachelor in Computer Science</h5>
                          <span className="text-xs font-mono text-purple-500">2022 — 2026</span>
                        </div>
                        <p className="text-sm text-gray-500">Punjab University</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-[1px] bg-yellow-500" />
                      <h4 className="text-lg font-bold tracking-tight">Expertise</h4>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
                        <p className="text-sm text-gray-400">Successfully managed customer retention and query resolution.</p>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
                        <p className="text-sm text-gray-400">Completed PMYSDP Cyber Security program with practical skill exposure.</p>
                      </div>
                    </div>
                  </section>
                </div>

              </div>

              {/* Footer Decoration */}
              <div className="p-6 border-t border-white/5 text-center">
                <p className="text-[10px] font-mono text-gray-600 tracking-[0.5em] uppercase">
                  End of Transmission // Naqqash Digital Profile
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Projects Modal */}
      <AnimatePresence>
        {isProjectsOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 cursor-default"
            onClick={() => {
              setIsProjectsOpen(false);
            }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-[#0a0a0a] border border-blue-500/30 rounded-2xl w-full max-w-2xl relative shadow-[0_0_50px_rgba(59,130,246,0.15)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Background Element */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse" />
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                      <span className="text-blue-500 font-mono text-[10px] tracking-[0.3em] uppercase">Portfolio Showcase</span>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tighter">MY PROJECTS</h3>
                  </div>
                  <button 
                    onClick={() => {
                      setIsProjectsOpen(false);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Featured Project Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl hover:border-blue-400/50 transition-all group cursor-pointer">
                      <div className="flex items-center gap-2 mb-3">
                        <Code size={20} className="text-blue-400" />
                        <h4 className="font-bold text-lg">Portfolio Project</h4>
                      </div>
                      <p className="text-sm text-gray-400 mb-4">Interactive 3D web portfolio with React, Three.js, and advanced animations.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded font-mono">React</span>
                        <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded font-mono">Three.js</span>
                        <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded font-mono">WebGL</span>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-xl hover:border-blue-400/50 transition-all group cursor-pointer">
                      <div className="flex items-center gap-2 mb-3">
                        <Code size={20} className="text-blue-400" />
                        <h4 className="font-bold text-lg">Upcoming Projects</h4>
                      </div>
                      <p className="text-sm text-gray-400 mb-4">More projects coming soon showcasing full-stack applications and case studies.</p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded font-mono">Soon</span>
                        <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded font-mono">Loading</span>
                        <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded font-mono">...</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      setIsProjectsOpen(false);
                    }}
                    className="w-full py-3 bg-blue-500 hover:bg-blue-400 text-black font-bold text-center rounded-lg transition-colors"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

