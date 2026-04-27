'use client';

import { motion } from 'framer-motion';
import ImageSequence from '@/components/ImageSequence';
import Navbar from '@/components/Navbar';
import StorySection from '@/components/StorySection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-[#050505]">
      <Navbar />
      
      {/* SCROLLYTELLING CONTAINER */}
      <div className="relative h-[1000vh]">
        {/* Navigation Anchors */}
        <div id="overview" className="absolute top-0 left-0 w-full h-1" />
        <div id="technology" className="absolute top-[20%] left-0 w-full h-1" />
        <div id="noise-cancelling" className="absolute top-[48%] left-0 w-full h-1" />
        <div id="specs" className="absolute top-[78%] left-0 w-full h-1" />

        {/* The sticky canvas background */}
        <ImageSequence frameCount={208} baseUrl="/assets/sequence" />

        {/* Story Overlays (same as before) */}
        {/* ... (keeping existing StorySections) */}
        
        {/* HERO / INTRO (0–8% scroll) */}
        <StorySection range={[0, 0.08]} align="center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-accent-cyan font-bold mb-4 md:mb-6 block"
          >
            The New Standard
          </motion.span>
          <h1 className="text-4xl md:text-9xl font-bold tracking-tighter text-white mb-4 md:mb-6 leading-[0.9]">
            Samm <br /> WH-1000XM6
          </h1>
          <h2 className="text-lg md:text-4xl font-medium mb-6 md:mb-8 text-gradient">
            Silence, perfected.
          </h2>
          <p className="text-base md:text-xl text-white/60 max-w-sm md:max-w-xl mx-auto leading-relaxed tracking-tight px-4">
            Flagship wireless noise cancelling, re‑engineered for a world that never stops.
          </p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-medium">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </StorySection>

        {/* DESIGN PHILOSOPHY (8–18% scroll) */}
        <StorySection range={[0.08, 0.18]} align="left">
          <span className="text-accent-cyan text-xs font-black uppercase tracking-[0.3em] mb-4 block">Design</span>
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Minimalist <br /> Aesthetics.
          </h2>
          <p className="text-xl text-white/60 max-w-md leading-relaxed tracking-tight">
            A seamless, "Noiseless Design" that removes distractions. Soft-fit leather and a lightweight frame ensure you forget you're wearing them.
          </p>
        </StorySection>

        {/* ENGINEERING REVEAL (18–30% scroll) */}
        <StorySection range={[0.18, 0.3]} align="left">
          <h2 className="text-3xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Precision <br /> Craftsmanship.
          </h2>
          <div className="space-y-4 md:space-y-8 max-w-lg">
            <div className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="text-white font-bold mb-2 text-sm md:text-base">Acoustic Architecture</h3>
              <p className="text-base md:text-lg text-white/60 leading-relaxed tracking-tight">
                Custom-designed 40mm drivers featuring a carbon fiber composite diaphragm for unmatched clarity across all frequencies.
              </p>
            </div>
            <div className="p-5 md:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="text-white font-bold mb-2 text-sm md:text-base">Optimized Airflow</h3>
              <p className="text-base md:text-lg text-white/60 leading-relaxed tracking-tight">
                A new structural design that minimizes internal pressure, delivering a more natural and spacious soundstage.
              </p>
            </div>
          </div>
        </StorySection>

        {/* COMPONENT LABELS (30-45% scroll) */}
        <StorySection range={[0.3, 0.45]} align="center">
          <div className="relative w-full max-w-4xl h-[70vh] md:h-[60vh] mx-auto flex flex-col justify-between md:block">
            {/* Technical labels that "float" around the exploded view */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="md:absolute left-0 top-[5%] md:top-[10%] text-left border-l-2 border-accent-cyan pl-3 md:pl-6 py-1 md:py-2 z-20 mb-4 md:mb-0"
            >
              <span className="text-accent-cyan text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-1 md:mb-2 block">Module 01</span>
              <h4 className="text-white text-sm md:text-2xl font-bold tracking-tight">Precision Cushions</h4>
              <p className="hidden md:block text-white/40 text-sm max-w-[200px]">Pressure-relieving foam engineered for infinite comfort.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="md:absolute right-0 top-[35%] md:top-[40%] text-right border-r-2 border-accent-cyan pr-3 md:pr-6 py-1 md:py-2 z-20 mb-4 md:mb-0"
            >
              <span className="text-accent-cyan text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-1 md:mb-2 block">Processor 02</span>
              <h4 className="text-white text-sm md:text-2xl font-bold tracking-tight">Dual-Chip V2</h4>
              <p className="hidden md:block text-white/40 text-sm max-w-[200px] ml-auto">Unprecedented processing power for real-time noise analysis.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              className="md:absolute left-[5%] md:left-[10%] bottom-[10%] md:bottom-0 text-left border-l-2 border-accent-cyan pl-3 md:pl-6 py-1 md:py-2 z-20"
            >
              <span className="text-accent-cyan text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] mb-1 md:mb-2 block">Driver 03</span>
              <h4 className="text-white text-sm md:text-2xl font-bold tracking-tight">40mm Carbon Fiber</h4>
              <p className="hidden md:block text-white/40 text-sm max-w-[200px]">Composite diaphragm for high-resolution clarity.</p>
            </motion.div>
          </div>
        </StorySection>

        {/* NOISE CANCELLING (45–60% scroll) */}
        <StorySection range={[0.45, 0.6]} align="right">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            The Silence <br /> of Science.
          </h2>
          <div className="space-y-6">
            <div className="flex flex-col items-end gap-2">
              <span className="text-3xl md:text-5xl font-bold text-white">8 Microphones</span>
              <p className="text-white/50 text-right max-w-xs">Controlled by two processors for industry-leading noise cancellation.</p>
            </div>
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="flex flex-col items-end gap-2">
              <span className="text-3xl md:text-5xl font-bold text-white">AI-NC Algorithm</span>
              <p className="text-white/50 text-right max-w-xs">Adapts to your environment 500 times per second for total isolation.</p>
            </div>
          </div>
        </StorySection>

        {/* SOUND TECH (60–75% scroll) */}
        <StorySection range={[0.6, 0.75]} align="left">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Studio Quality, <br /> Anywhere.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/5">
              <span className="text-accent-cyan font-bold text-2xl mb-2 block">LDAC</span>
              <p className="text-white/60 text-sm">High-Resolution Audio Wireless supported for 3x more data than conventional Bluetooth.</p>
            </div>
            <div className="p-8 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/5">
              <span className="text-accent-cyan font-bold text-2xl mb-2 block">DSEE Extreme</span>
              <p className="text-white/60 text-sm">Edge-AI restores high-range sound lost in compression for a richer experience.</p>
            </div>
          </div>
        </StorySection>

        {/* SMART FEATURES (75-90% scroll) */}
        <StorySection range={[0.75, 0.9]} align="right">
          <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
            Intelligent <br /> by Design.
          </h2>
          <ul className="space-y-8 text-xl text-white/60 tracking-tight">
            <li className="flex items-start justify-end gap-6 group cursor-default">
              <div className="text-right">
                <h4 className="text-white font-bold group-hover:text-accent-cyan transition-colors">Speak-to-Chat</h4>
                <p className="text-sm opacity-50">Music automatically stops when you start a conversation.</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-accent-cyan mt-2 shadow-[0_0_12px_#00D6FF]" />
            </li>
            <li className="flex items-start justify-end gap-6 group cursor-default">
              <div className="text-right">
                <h4 className="text-white font-bold group-hover:text-accent-cyan transition-colors">Adaptive Sound Control</h4>
                <p className="text-sm opacity-50">Learns your locations and adjusts settings accordingly.</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-accent-cyan mt-2 shadow-[0_0_12px_#00D6FF]" />
            </li>
            <li className="flex items-start justify-end gap-6 group cursor-default">
              <div className="text-right">
                <h4 className="text-white font-bold group-hover:text-accent-cyan transition-colors">40-Hour Battery</h4>
                <p className="text-sm opacity-50">Full day of playback with just 3 minutes of charging.</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-accent-cyan mt-2 shadow-[0_0_12px_#00D6FF]" />
            </li>
          </ul>
        </StorySection>

        {/* REASSEMBLY & FINAL CTA (90–100% scroll) */}
        <StorySection range={[0.9, 1.0]} align="center">
          <h2 className="text-4xl md:text-9xl font-bold tracking-tighter text-white mb-6 md:10 leading-[0.9]">
            Hear everything. <br /> Feel nothing else.
          </h2>
          <p className="text-lg md:text-2xl text-white/80 mb-10 md:16 tracking-tight max-w-2xl mx-auto">
            The WH-1000XM6 redefines focus. Crafted for the creators, the travelers, and the dreamers.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <button className="w-full md:w-auto px-10 md:px-12 py-5 md:py-6 rounded-full bg-white text-black font-black text-lg md:text-xl hover:bg-white/90 transition-all scale-100 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.2)]">
              Pre-order Now
            </button>
            <button className="text-white font-bold text-base md:text-lg hover:text-accent-cyan transition-colors tracking-widest uppercase border-b border-white/20 pb-1">
              View Technical Specs
            </button>
          </div>
          <p className="mt-16 md:mt-24 text-white/30 text-[10px] md:text-xs tracking-[0.5em] uppercase">
            Samm Electronics Inc. 2026
          </p>
        </StorySection>
      </div>

      {/* COMPARISON SECTION */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-bold tracking-tighter text-white mb-12 md:20 text-center">
            Evolution of <br /> Excellence.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="p-8 md:p-12 rounded-[30px] md:rounded-[40px] bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-colors">
              <span className="text-white/40 text-[10px] md:text-sm font-bold uppercase tracking-widest mb-4 block">The Predecessor</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">WH-1000XM5</h3>
              <ul className="space-y-4 md:space-y-6">
                <li className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Noise Cancelling</span>
                  <span className="text-white text-sm md:text-base">HD QN1 Processor</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Microphones</span>
                  <span className="text-white text-sm md:text-base">8 Mics</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Battery Life</span>
                  <span className="text-white text-sm md:text-base">30 Hours</span>
                </li>
              </ul>
            </div>

            <div className="p-8 md:p-12 rounded-[30px] md:rounded-[40px] bg-gradient-to-br from-[#0050FF]/20 to-transparent border border-[#0050FF]/30 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 md:p-8">
                <div className="px-3 py-1 rounded-full bg-accent-cyan text-black text-[8px] md:text-[10px] font-black uppercase tracking-widest">New</div>
              </div>
              <span className="text-accent-cyan text-[10px] md:text-sm font-bold uppercase tracking-widest mb-4 block">The Future</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">WH-1000XM6</h3>
              <ul className="space-y-4 md:space-y-6">
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Noise Cancelling</span>
                  <span className="text-white font-bold text-accent-cyan text-sm md:text-base">Dual V2 + QN2 Chipset</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Microphones</span>
                  <span className="text-white font-bold text-accent-cyan text-sm md:text-base">12 AI-Enhanced Mics</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-white/60 text-sm md:text-base">Battery Life</span>
                  <span className="text-white font-bold text-accent-cyan text-sm md:text-base">40 Hours</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-20 md:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 h-auto md:h-[800px]">
            <div className="md:col-span-8 h-[300px] md:h-full rounded-[30px] md:rounded-[40px] overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8 md:p-12">
                <p className="text-white text-xl md:text-2xl font-bold">Immersive Spatial Audio</p>
              </div>
              <img 
                src="/assets/sequence/ezgif-frame-001.jpg" 
                alt="Product Shot 1" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="md:col-span-4 h-[300px] md:h-full rounded-[30px] md:rounded-[40px] overflow-hidden relative group">
              <img 
                src="/assets/sequence/ezgif-frame-050.jpg" 
                alt="Product Shot 2" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="md:col-span-4 h-[300px] md:h-full rounded-[30px] md:rounded-[40px] overflow-hidden relative group">
              <img 
                src="/assets/sequence/ezgif-frame-100.jpg" 
                alt="Product Shot 3" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="md:col-span-8 h-[300px] md:h-full rounded-[30px] md:rounded-[40px] overflow-hidden relative group">
              <img 
                src="/assets/sequence/ezgif-frame-150.jpg" 
                alt="Product Shot 4" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED SPECS GRID */}
      <section id="full-specs" className="py-20 md:py-32 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 md:mb-20 tracking-tighter">Technical Specifications</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-16">
            <div>
              <h4 className="text-accent-cyan font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6 md:mb-8">Audio</h4>
              <ul className="space-y-4 md:space-y-6 text-xs md:text-sm">
                <li className="text-white/40"><span className="text-white block mb-1">Driver Unit</span> 40mm, dome type (CCAW Voice coil)</li>
                <li className="text-white/40"><span className="text-white block mb-1">Frequency Response</span> 4Hz - 40,000Hz</li>
                <li className="text-white/40"><span className="text-white block mb-1">Bluetooth Profile</span> A2DP, AVRCP, HFP, HSP</li>
              </ul>
            </div>
            <div>
              <h4 className="text-accent-cyan font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6 md:mb-8">Battery</h4>
              <ul className="space-y-4 md:space-y-6 text-xs md:text-sm">
                <li className="text-white/40"><span className="text-white block mb-1">Charge Time</span> Approx. 3.5 Hours</li>
                <li className="text-white/40"><span className="text-white block mb-1">Quick Charge</span> 3 min for 3 hours playback</li>
                <li className="text-white/40"><span className="text-white block mb-1">Continuous Playback</span> Max. 40 Hours (NC ON)</li>
              </ul>
            </div>
            <div>
              <h4 className="text-accent-cyan font-bold uppercase tracking-widest text-[10px] md:text-xs mb-6 md:mb-8">Features</h4>
              <ul className="space-y-4 md:space-y-6 text-xs md:text-sm">
                <li className="text-white/40"><span className="text-white block mb-1">Sensors</span> Capacitive Touch, Proximity</li>
                <li className="text-white/40"><span className="text-white block mb-1">Connectivity</span> NFC, Multi-point Connection</li>
                <li className="text-white/40"><span className="text-white block mb-1">Voice Assistant</span> Google, Alexa, Siri</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* Subtle background glow */}
      <div className="fixed inset-0 pointer-events-none bg-radial-gradient opacity-50 z-0" />
    </main>
  );
}
