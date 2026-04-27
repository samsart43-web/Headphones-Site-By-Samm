'use client';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="space-y-6">
          <span className="text-2xl font-bold tracking-tighter text-white">Samm</span>
          <p className="text-white/40 text-sm leading-relaxed">
            Redefining the standard of sound. The WH-1000XM6 is the pinnacle of noise cancelling technology and acoustic engineering.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#overview" className="hover:text-accent-cyan transition-colors">Overview</a></li>
            <li><a href="#technology" className="hover:text-accent-cyan transition-colors">Technology</a></li>
            <li><a href="#noise-cancelling" className="hover:text-accent-cyan transition-colors">Noise Cancelling</a></li>
            <li><a href="#specs" className="hover:text-accent-cyan transition-colors">Technical Specs</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-white transition-colors">Product Registration</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Firmware Updates</a></li>
            <li><a href="#" className="hover:text-white transition-colors">User Manuals</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Connect</h4>
          <ul className="space-y-4 text-sm text-white/40">
            <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
            <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
          © 2026 Samm Electronics Inc. All rights reserved.
        </p>
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/20">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
