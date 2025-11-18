import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Building2, Heart, ShoppingBag, Factory, Briefcase, GraduationCap, Sparkles, ArrowRight } from 'lucide-react'

export default function Solutions() {
  const industries = [
    {
      icon: Building2,
      title: 'Finance & Banking',
      description: 'Automate loan processing, KYC verification, and compliance reporting.',
      benefits: ['70% faster processing', 'Zero compliance errors', '24/7 operations'],
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Patient records, appointment scheduling, and insurance claims automation.',
      benefits: ['95% less admin time', 'Better patient care', 'HIPAA compliant'],
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: ShoppingBag,
      title: 'Retail & E-commerce',
      description: 'Order processing, inventory management, and customer service automation.',
      benefits: ['10x order capacity', 'Real-time inventory', 'Instant support'],
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Factory,
      title: 'Manufacturing',
      description: 'Supply chain optimization, quality control, and production scheduling.',
      benefits: ['40% cost reduction', 'Zero defects', 'Optimized production'],
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: Briefcase,
      title: 'Professional Services',
      description: 'Invoice processing, time tracking, and client reporting automation.',
      benefits: ['60% time saved', 'Real-time reporting', 'Happy clients'],
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Student enrollment, grading automation, and administrative tasks.',
      benefits: ['80% less paperwork', 'Faster enrollment', 'Better outcomes'],
      color: 'from-yellow-500 to-orange-600',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">Industry Solutions</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Tailored <span className="gradient-text">Automation</span> for Every Industry
            </h1>
            <p className="text-xl md:text-2xl text-navy-600 leading-relaxed">
              Industry-specific solutions designed to solve your unique challenges
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon
              return (
                <motion.div
                  key={industry.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-gradient group"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-3">{industry.title}</h3>
                  <p className="text-navy-600 mb-6 leading-relaxed">{industry.description}</p>
                  <div className="space-y-2">
                    {industry.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
                        <span className="text-sm text-navy-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="inline-flex items-center mt-6 text-primary-600 font-semibold hover:text-primary-700">
                    Get Started <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Don't See Your Industry?</h2>
          <p className="text-xl mb-8 text-white/90">We create custom solutions for any business. Let's talk!</p>
          <Link to="/contact" className="btn-primary inline-block">
            Contact Us <ArrowRight className="inline ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
