"use client";

import React from 'react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-8 px-3">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xs">3D</span>
              </div>
              <span className="text-white font-heading font-medium">3D Forge</span>
            </div>
            <p className="text-[#696969] text-sm">AI-powered 3D website builder for the modern web.</p>
          </div>
          <div>
            <h4 className="text-white text-sm font-heading mb-3">Product</h4>
            <ul className="space-y-2">
              <li><a href="/pricing" className="text-[#696969] text-sm hover:text-white transition-colors">Pricing</a></li>
              <li><a href="/login" className="text-[#696969] text-sm hover:text-white transition-colors">Get Started</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-heading mb-3">Features</h4>
            <ul className="space-y-2">
              <li><span className="text-[#696969] text-sm">AI Generation</span></li>
              <li><span className="text-[#696969] text-sm">3D Editor</span></li>
              <li><span className="text-[#696969] text-sm">Custom Domains</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-heading mb-3">Company</h4>
            <ul className="space-y-2">
              <li><span className="text-[#696969] text-sm">Privacy Policy</span></li>
              <li><span className="text-[#696969] text-sm">Terms of Service</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 text-center">
          <p className="text-[#696969] text-sm">&copy; 2024 3D Forge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
