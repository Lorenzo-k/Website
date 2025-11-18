import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Check, Sparkles, Zap, Rocket, Crown } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '€999',
      period: '/month',
      description: 'Perfect for small businesses starting their automation journey',
      icon: Zap,
      color: 'from-blue-500 to-indigo-600',
      features: ['Up to 5 bots', '1,000 tasks/month', 'Email support', 'Basic analytics', '1 user account'],
      popular: false,
    },
    {
      name: 'Professional',
      price: '€2,499',
      period: '/month',
      description: 'Most popular for growing businesses',
      icon: Rocket,
      color: 'from-primary-500 to-accent-600',
      features: ['Up to 20 bots', '10,000 tasks/month', 'Priority support', 'Advanced analytics', '5 user accounts', 'Custom integrations'],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      description: 'Unlimited automation for large organizations',
      icon: Crown,
      color: 'from-purple-500 to-pink-600',
      features: ['Unlimited bots', 'Unlimited tasks', '24/7 dedicated support', 'Custom development', 'Unlimited users', 'On-premise deployment'],
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">Simple, Transparent Pricing</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Choose Your <span className="gradient-text">Perfect Plan</span>
            </h1>
            <p className="text-xl md:text-2xl text-navy-600 leading-relaxed max-w-3xl mx-auto">
              Start automating today. Let's meet to explore what's possible for your business.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const Icon = plan.icon
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`card relative ${plan.popular ? 'ring-2 ring-primary-500 shadow-2xl transform scale-105' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-sm font-bold rounded-full shadow-lg">
                      Most Popular
                    </div>
                  )}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">{plan.name}</h3>
                  <p className="text-navy-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-navy-600">{plan.period}</span>
                  </div>
                  <Link
                    to="/contact"
                    className={`block w-full py-4 rounded-xl font-bold text-center transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-xl'
                        : 'bg-cream-100 text-primary-600 hover:bg-primary-50'
                    }`}
                  >
                    Schedule Introduction Meeting
                  </Link>
                  <div className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-navy-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Automation?</h2>
          <p className="text-xl text-white/90 mb-8">Let's meet to discuss your business needs and explore the perfect solution</p>
          <Link to="/contact" className="btn-primary inline-block bg-white bg-white hover:bg-cream-50">
            Schedule Your Introduction Meeting
          </Link>
        </div>
      </section>
    </div>
  )
}
