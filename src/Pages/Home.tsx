import React from "react";
import { Hero } from "../Components/Hero";
import { HowItWorks } from "../components/HowItWorks";
import { Features } from "../components/Features";
import { CTASection } from "../components/CTASection";
export function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="shrink-0 flex items-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-violet-600 to-orange-500">
                SignBridge
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-slate-600 hover:text-violet-600 font-medium transition-colors"
              >
                Features
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-violet-600 font-medium transition-colors"
              >
                How it Works
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-violet-600 font-medium transition-colors"
              >
                Community
              </a>
              <button className="px-4 py-2 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors">
                Get App
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <CTASection />
      </main>

      <footer className="bg-slate-50 py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold text-slate-900">SignBridge</span>
            <p className="text-slate-500 text-sm mt-1">
              © 2024 SignBridge Inc. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-slate-400 hover:text-violet-600 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-violet-600 transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-violet-600 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
