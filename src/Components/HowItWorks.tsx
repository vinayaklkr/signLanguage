import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Cpu, MessageCircle } from 'lucide-react'
const steps = [
  {
    icon: Camera,
    title: 'Capture',
    description:
      'Point your camera at the signer. Our app automatically detects hand gestures and facial expressions in real-time.',
    color: 'bg-violet-100 text-violet-600',
  },
  {
    icon: Cpu,
    title: 'Process',
    description:
      'Advanced AI analyzes the movement patterns, context, and syntax to accurately interpret the signed language.',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: MessageCircle,
    title: 'Communicate',
    description:
      'The translation appears instantly as text or spoken audio, bridging the communication gap seamlessly.',
    color: 'bg-emerald-100 text-emerald-600',
  },
]
export function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            How it works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Complex technology made simple. Start communicating in three easy
            steps.
          </p>
        </div>


        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-100 -z-10" />


          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
              }}
              className="relative bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className={`w-14 h-14 ${step.color} rounded-xl flex items-center justify-center mb-6 mx-auto`}
              >
                <step.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">
                {step.title}
              </h3>
              <p className="text-slate-600 text-center leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



