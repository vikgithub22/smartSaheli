import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  Smartphone, Shield, CreditCard, Building2, Share2, AlertTriangle,
  ArrowRight, Play, CheckCircle, Star, ChevronRight
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const step = target / 60
    let current = 0
    const timer = setInterval(() => {
      current += step
      if (current >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, 30)
    return () => clearInterval(timer)
  }, [target])
  return <>{count.toLocaleString()}{suffix}</>
}

const features = [
  {
    icon: <Smartphone size={28} />,
    title: 'Smartphone Basics',
    description: 'Calls, contacts, camera, WhatsApp, and settings — all made simple.',
    color: 'from-purple-500 to-violet-600',
    items: ['Making & receiving calls', 'Contacts management', 'Camera & gallery', 'WhatsApp setup'],
    href: '/learn',
  },
  {
    icon: <Shield size={28} />,
    title: 'Online Safety',
    description: 'Protect yourself from OTP scams, phishing, and digital fraud.',
    color: 'from-red-500 to-rose-600',
    items: ['OTP awareness', 'Password protection', 'Scam detection', 'Privacy settings'],
    href: '/safety',
  },
  {
    icon: <CreditCard size={28} />,
    title: 'Digital Payments',
    description: 'Use UPI, QR payments, and online banking with confidence.',
    color: 'from-green-500 to-emerald-600',
    items: ['UPI setup & usage', 'QR code payments', 'Safe transactions', 'Banking awareness'],
    href: '/learn',
  },
  {
    icon: <Building2 size={28} />,
    title: 'Government Services',
    description: 'Access DigiLocker, Aadhaar, and women welfare schemes online.',
    color: 'from-blue-500 to-indigo-600',
    items: ['DigiLocker', 'Aadhaar services', 'Health schemes', 'Women welfare programs'],
    href: '/learn',
  },
  {
    icon: <Share2 size={28} />,
    title: 'Social Media Awareness',
    description: 'Use Facebook and WhatsApp safely, detect fake news.',
    color: 'from-pink-500 to-secondary-600',
    items: ['Facebook safety', 'WhatsApp privacy', 'Fake news detection', 'Responsible sharing'],
    href: '/community',
  },
  {
    icon: <AlertTriangle size={28} />,
    title: 'Emergency Help',
    description: 'Know where to report cybercrime and get immediate help.',
    color: 'from-orange-500 to-amber-600',
    items: ['1930 cybercrime helpline', 'Women helpline 1091', 'NCW support', 'SOS resources'],
    href: '/safety',
  },
]

const testimonials = [
  {
    name: 'Savita Devi',
    shg: 'Nari Shakti SHG, Pune',
    text: 'I never thought I would be able to use a smartphone confidently. Smart Saheli made it so easy for me.',
    rating: 5,
    avatar: 'SD',
  },
  {
    name: 'Meera Krishnan',
    shg: 'Mahila Unnati SHG, Chennai',
    text: 'Because of this platform, I recognized an OTP scam and saved my hard-earned money. Forever grateful!',
    rating: 5,
    avatar: 'MK',
  },
  {
    name: 'Rekha Patil',
    shg: 'Swalamban SHG, Nashik',
    text: 'Now I help other women in my SHG with digital payments. The UPI module was a game-changer.',
    rating: 5,
    avatar: 'RP',
  },
]

export default function HomePage() {
  const { t } = useTranslation()

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-16">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/30 dark:bg-primary-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-secondary-200/30 dark:bg-secondary-900/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible">
              <motion.div
                variants={fadeUp} custom={0}
                className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-medium mb-6"
              >
                <span>🌸</span> India's #1 Platform for Women's Digital Safety
              </motion.div>

              <motion.h1
                variants={fadeUp} custom={1}
                className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6"
              >
                <span className="gradient-text">{t('hero.headline')}</span>
              </motion.h1>

              <motion.p
                variants={fadeUp} custom={2}
                className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              >
                {t('hero.subheading')}
              </motion.p>

              <motion.div variants={fadeUp} custom={3} className="flex flex-wrap gap-4 mb-12">
                <Link to="/learn" className="btn-primary flex items-center gap-2">
                  {t('hero.startLearning')} <ArrowRight size={18} />
                </Link>
                <Link to="/learn" className="btn-secondary flex items-center gap-2">
                  <Play size={18} /> {t('hero.watchDemo')}
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div variants={fadeUp} custom={4} className="grid grid-cols-3 gap-4">
                {[
                  { value: 10000, suffix: '+', label: t('hero.stat1') },
                  { value: 500, suffix: '+', label: t('hero.stat2') },
                  { value: 50, suffix: '+', label: t('hero.stat3') },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-4 bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm rounded-2xl border border-white/50 dark:border-gray-700/50 shadow-sm">
                    <div className="text-2xl md:text-3xl font-display font-bold gradient-text">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative w-96 h-96">
                {/* Phone mockup */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-80 bg-gradient-to-b from-gray-900 to-gray-800 rounded-[2.5rem] border-4 border-gray-700 shadow-2xl overflow-hidden animate-float">
                    <div className="w-full h-full bg-gradient-to-br from-primary-600 to-secondary-500 flex flex-col items-center justify-center p-4 gap-3">
                      <span className="text-4xl">🌸</span>
                      <span className="text-white font-display font-bold text-lg text-center">Smart Saheli</span>
                      <span className="text-white/80 text-xs text-center">Digital Empowerment for Women</span>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {['📱', '🔐', '💳', '🏛️'].map((emoji, i) => (
                          <div key={i} className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                            {emoji}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                {[
                  { text: '✅ OTP Safety', pos: '-top-4 -right-4', color: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' },
                  { text: '💳 UPI Secure', pos: 'top-20 -left-8', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
                  { text: '🏆 Certificate', pos: '-bottom-4 -right-8', color: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' },
                  { text: '🛡️ Stay Safe', pos: 'bottom-20 -left-4', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
                ].map((badge, i) => (
                  <motion.div
                    key={i}
                    className={`absolute ${badge.pos} ${badge.color} px-3 py-2 rounded-full text-xs font-semibold shadow-lg`}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2.5, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {badge.text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Stay Safe Online</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From basic smartphone usage to advanced cyber safety — all in simple language, with examples from real life.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{feature.description}</p>
                <ul className="space-y-1.5 mb-4">
                  {feature.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to={feature.href}
                  className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:gap-2 transition-all"
                >
                  Explore module <ChevronRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Stories of <span className="gradient-text">Empowerment</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300">Real women, real impact across India</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm italic mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{t.shg}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding bg-gradient-to-r from-primary-600 via-primary-700 to-secondary-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to Start Your Digital Journey? 🌸
            </h2>
            <p className="text-primary-100 mb-8 text-lg">
              Join 10,000+ women across India who are learning, growing, and staying safe online.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/signup" className="bg-white text-primary-700 font-bold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
                Join Free Today
              </Link>
              <Link to="/learn" className="border-2 border-white/40 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
                Browse Modules
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
