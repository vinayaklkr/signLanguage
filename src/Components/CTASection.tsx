import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
export function CTASection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="bg-violet-900 rounded-3xl overflow-hidden relative"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-violet-500 rounded-full mix-blend-overlay filter blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-500 rounded-full mix-blend-overlay filter blur-3xl" />
          </div>


          <div className="relative z-10 px-8 py-16 md:py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to break down barriers?
            </h2>
            <p className="text-violet-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Join thousands of users who are already communicating more
              inclusively. Download the app today and start your first
              conversation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-violet-900 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-violet-900 focus:ring-white transition-all transform hover:-translate-y-1">
                Download for iOS
              </button>
              <button className="inline-flex items-center justify-center px-8 py-4 border border-violet-700 text-lg font-medium rounded-xl text-white bg-violet-800 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-violet-900 focus:ring-violet-500 transition-all transform hover:-translate-y-1">
                Download for Android
              </button>
            </div>
            <p className="mt-6 text-sm text-violet-300">
              Free for personal use. No credit card required.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}



