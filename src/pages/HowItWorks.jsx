import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, Settings, Rocket, TrendingUp, CheckCircle, Sparkles } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    { icon: Search, title: 'Analyze', description: 'We assess your processes and identify automation opportunities', color: 'from-blue-500 to-indigo-600' },
    { icon: Settings, title: 'Configure', description: 'Custom automation workflows tailored to your needs', color: 'from-purple-500 to-pink-600' },
    { icon: Rocket, title: 'Deploy', description: 'Launch your bots with minimal disruption', color: 'from-orange-500 to-red-600' },
    { icon: TrendingUp, title: 'Optimize', description: 'Continuous monitoring and improvement for maximum ROI', color: 'from-green-500 to-emerald-600' },
  ]

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">Our Process</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              From Idea to <span className="gradient-text">Automation</span> in 4 Simple Steps
            </h1>
            <p className="text-xl md:text-2xl text-navy-600 leading-relaxed max-w-3xl mx-auto">
              Our proven process has helped 500+ companies achieve automation success
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card text-center relative"
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {index + 1}
                  </div>
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 mt-6 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-navy-900">{step.title}</h3>
                  <p className="text-navy-600">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white/90">Book your free consultation today</p>
          <Link to="/contact" className="btn-primary inline-block bg-white text-primary-600 hover:bg-cream-50">
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  )
}
