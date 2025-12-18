import React from 'react'
import { motion } from 'framer-motion'
import { Globe, WifiOff, BookOpen, Zap, Users, Shield } from 'lucide-react'
const features = [
  {
    icon: Zap,
    title: 'Real-time Translation',
    description:
      'Zero latency translation ensures conversations flow naturally without awkward pauses.',
  },
  {
    icon: Globe,
    title: 'Multi-language Support',
    description:
      'Support for ASL, BSL, and ISL, translating into over 30 spoken languages.',
  },
  {
    icon: WifiOff,
    title: 'Offline Mode',
    description:
      'Download language packs to use the translator anywhere, even without internet.',
  },
  {
    icon: BookOpen,
    title: 'Learning Assistant',
    description:
      'Not just a translator—learn new signs with our interactive dictionary and guides.',
  },
  {
    icon: Users,
    title: 'Group Conversations',
    description:
      'Connect multiple devices to host inclusive meetings and group chats.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description:
      'All processing happens on-device. Your conversations remain private and secure.',
  },
]
export function Features() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Designed for connection
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to communicate effectively, packed into one
            accessible app.
          </p>
        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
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
                duration: 0.4,
                delay: index * 0.1,
              }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-violet-200 transition-colors group"
            >
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-violet-50 transition-colors">
                <feature.icon className="h-6 w-6 text-slate-600 group-hover:text-violet-600 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}



