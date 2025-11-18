import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, Zap, Users, TrendingUp, Shield, Clock, Award,
  Play, CheckCircle, Sparkles, BarChart3, Cloud, Workflow
} from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StatsSection />
      <AutomationSimulator />
      <FeaturesSection />
      <TrustSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  )
}

// HERO SECTION
function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden min-h-screen flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mix-blend-multiply filter blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full mix-blend-multiply filter blur-3xl"
        />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">#1 RPA Solution in Netherlands</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Transform Your Business with <span className="gradient-text">Intelligent Automation</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-xl md:text-2xl text-navy-600 leading-relaxed max-w-2xl">
              Save time, reduce costs by 70%, and scale effortlessly with our AI-powered Robotic Process Automation solutions.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-primary group text-lg">
                Start Free Trial <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/how-it-works" className="btn-secondary text-lg group">
                <Play className="inline-block mr-2 w-5 h-5" /> Watch Demo
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-wrap items-center gap-8 pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-900">10x</p>
                  <p className="text-sm text-navy-600">Faster Processes</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-900">70%</p>
                  <p className="text-sm text-navy-600">Cost Reduction</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="relative hidden lg:block">
            <div className="glass rounded-3xl p-8 shadow-2xl">
              <div className="space-y-4">
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-cream-200">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-medium text-navy-800">Processing invoices...</span>
                  <span className="ml-auto text-primary-600 font-semibold">Active</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3 }} className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-cream-200">
                  <div className="w-3 h-3 bg-primary-400 rounded-full animate-pulse" />
                  <span className="font-medium text-navy-800">Extracting data...</span>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.6 }} className="flex items-center space-x-3 p-4 bg-white rounded-xl border border-cream-200">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-medium text-navy-800">Analysis complete</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// STATS SECTION
function StatsSection() {
  const stats = [
    { label: 'Active Clients', value: '500+', icon: Users },
    { label: 'Processes Automated', value: '10K+', icon: Workflow },
    { label: 'Hours Saved Monthly', value: '1M+', icon: Clock },
    { label: 'Client Satisfaction', value: '99%', icon: Award },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 mb-4">
                  <Icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-navy-600 font-medium">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// AUTOMATION SIMULATOR - THE MEMORABLE CENTERPIECE!
function AutomationSimulator() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [invoicesProcessed, setInvoicesProcessed] = useState(0)

  const steps = [
    { title: 'Scanning Documents', icon: '📄', duration: 1000 },
    { title: 'Extracting Data', icon: '🔍', duration: 1500 },
    { title: 'Validating Information', icon: '✓', duration: 1200 },
    { title: 'Updating Database', icon: '💾', duration: 1000 },
    { title: 'Sending Confirmation', icon: '📧', duration: 800 },
  ]

  const runSimulation = () => {
    setIsRunning(true)
    setCurrentStep(0)
    setInvoicesProcessed(0)

    steps.forEach((step, index) => {
      setTimeout(() => {
        setCurrentStep(index + 1)
        if (index === steps.length - 1) {
          setInvoicesProcessed(prev => prev + 1)
          setTimeout(() => {
            setIsRunning(false)
            setCurrentStep(0)
          }, 1000)
        }
      }, steps.slice(0, index + 1).reduce((acc, s) => acc + s.duration, 0))
    })
  }

  return (
    <section className="section-padding bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 text-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-semibold text-primary-300">Interactive Demo</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading text-white mb-6">
            See Automation in <span className="text-primary-400">Real-Time</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl text-navy-300 max-w-2xl mx-auto">
            Watch our AI bot process invoices automatically. This is what happens behind the scenes, 24/7.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-dark rounded-3xl p-8 mb-8">
            <div className="bg-navy-800/50 rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-navy-600'}`} />
                  <span className="text-sm font-semibold text-navy-300">{isRunning ? 'Bot Active' : 'Bot Idle'}</span>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-400">{invoicesProcessed}</div>
                  <div className="text-sm text-navy-400">Invoices Processed</div>
                </div>
              </div>

              <div className="space-y-3">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0.5 }}
                    animate={{
                      opacity: currentStep > index ? 1 : currentStep === index ? 1 : 0.5,
                      scale: currentStep === index ? 1.02 : 1,
                    }}
                    className={`flex items-center space-x-4 p-4 rounded-xl transition-all ${
                      currentStep > index ? 'bg-green-500/20 border border-green-500/30' : currentStep === index ? 'bg-primary-500/20 border border-primary-500/30' : 'bg-navy-700/30 border border-navy-600/30'
                    }`}
                  >
                    <div className="text-3xl">{step.icon}</div>
                    <div className="flex-1">
                      <div className="font-semibold text-white">{step.title}</div>
                      {currentStep === index && <div className="text-sm text-primary-400 mt-1">Processing...</div>}
                      {currentStep > index && <div className="text-sm text-green-400 mt-1">✓ Complete</div>}
                    </div>
                    {currentStep === index && <div className="w-6 h-6 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />}
                    {currentStep > index && <CheckCircle className="w-6 h-6 text-green-400" />}
                  </motion.div>
                ))}
              </div>
            </div>

            <button onClick={runSimulation} disabled={isRunning} className={`w-full py-6 rounded-xl font-bold text-lg transition-all ${isRunning ? 'bg-navy-700 text-navy-400 cursor-not-allowed' : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 shadow-lg hover:shadow-xl'}`}>
              {isRunning ? <span className="flex items-center justify-center"><div className="w-5 h-5 border-2 border-navy-400 border-t-transparent rounded-full animate-spin mr-3" />Processing...</span> : <span className="flex items-center justify-center"><Play className="w-5 h-5 mr-2" />Run Automation Demo</span>}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-navy-800/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-primary-400">2.5s</div>
              <div className="text-sm text-navy-400">Per Invoice</div>
            </div>
            <div className="bg-navy-800/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-green-400">100%</div>
              <div className="text-sm text-navy-400">Accuracy</div>
            </div>
            <div className="bg-navy-800/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-accent-400">24/7</div>
              <div className="text-sm text-navy-400">Availability</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Continuing in next message...

// FEATURES SECTION
function FeaturesSection() {
  const features = [
    { icon: Zap, title: 'Lightning Fast', description: 'Process thousands of tasks in minutes',  color: 'from-primary-500 to-accent-600' },
    { icon: Shield, title: 'Enterprise Security', description: 'Bank-level encryption and compliance', color: 'from-green-500 to-emerald-600' },
    { icon: Cloud, title: 'Cloud Native', description: 'Deploy anywhere, scale instantly', color: 'from-blue-500 to-indigo-600' },
    { icon: BarChart3, title: 'Real-Time Analytics', description: 'Monitor performance with dashboards', color: 'from-purple-500 to-pink-600' },
    { icon: Workflow, title: 'Easy Integration', description: 'Connect with existing tools seamlessly', color: 'from-orange-500 to-red-600' },
    { icon: Users, title: 'Expert Support', description: '24/7 dedicated RPA specialists', color: 'from-cyan-500 to-blue-600' },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading mb-6">
            Everything You Need to <span className="gradient-text">Succeed</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-subheading mx-auto">
            Powerful features designed for modern businesses
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} whileHover={{ y: -8 }} className="card-hover group cursor-pointer">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-navy-900">{feature.title}</h3>
                <p className="text-navy-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// TRUST SECTION
function TrustSection() {
  return (
    <section className="py-16 bg-cream-100">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center">
          <p className="text-navy-600 font-semibold mb-8">Trusted by Leading Companies Worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {['ING', 'Philips', 'KPN', 'ABN AMRO', 'Unilever', 'Shell'].map((company) => (
              <div key={company} className="text-3xl font-bold text-navy-400">{company}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// TESTIMONIALS SECTION
function TestimonialsSection() {
  const testimonials = [
    { quote: "Klok-Automations transformed our invoice processing. We went from 3 days to 3 hours. The ROI was immediate.", author: "Sarah van der Berg", role: "CFO", company: "TechCorp Netherlands", image: "👩‍💼" },
    { quote: "The automation simulator sold us immediately. Seeing it in action made the decision easy. Best investment we've made.", author: "Mark de Vries", role: "Operations Director", company: "LogiFlow BV", image: "👨‍💼" },
    { quote: "We've saved over €200K in the first year alone. The Klok team was there every step of the way. Highly recommend!", author: "Emma Janssen", role: "CEO", company: "FinanceFirst", image: "👩" },
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading mb-6">
            What Our Clients <span className="gradient-text">Say</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div key={testimonial.author} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="card-gradient">
              <div className="mb-6">
                <div className="flex text-primary-500 mb-4">
                  {[...Array(5)].map((_, i) => (<span key={i} className="text-2xl">★</span>))}
                </div>
                <p className="text-navy-700 text-lg leading-relaxed italic">"{testimonial.quote}"</p>
              </div>
              <div className="flex items-center space-x-4 pt-6 border-t border-primary-200">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <div className="font-bold text-navy-900">{testimonial.author}</div>
                  <div className="text-sm text-navy-600">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA SECTION
function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Transform Your Business?
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-xl md:text-2xl mb-12 text-white/90">
            Join hundreds of companies already automating with Klok. Start your free trial today, no credit card required.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="px-12 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:bg-cream-50 transform hover:scale-105 transition-all shadow-2xl">
              Start Free Trial
            </Link>
            <Link to="/pricing" className="px-12 py-5 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all">
              View Pricing
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="mt-12 flex flex-wrap justify-center items-center gap-8 text-white/80">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5" />
              <span>Cancel anytime</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
