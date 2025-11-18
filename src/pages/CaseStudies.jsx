import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Building2, TrendingUp, Clock, Euro, Sparkles, ArrowRight } from 'lucide-react'

export default function CaseStudies() {
  const cases = [
    {
      company: 'Company One',
      industry: 'Technology',
      challenge: 'Processing 5,000+ invoices monthly was taking 3 FTE and 3 days',
      solution: 'Automated invoice processing with OCR and validation',
      results: ['80% time saved', '€200K annual savings', '99.9% accuracy'],
      stat: '3 days → 3 hours',
      icon: '🏢',
    },
    {
      company: 'COmpany Two',
      industry: 'Financial Services',
      challenge: 'KYC compliance was manual, slow, and error-prone',
      solution: 'Automated document verification and compliance checking',
      results: ['95% faster onboarding', 'Zero compliance errors', '24/7 processing'],
      stat: '10x faster',
      icon: '💼',
    },
    {
      company: 'Company Three',
      industry: 'Logistics',
      challenge: 'Order processing delays causing customer complaints',
      solution: 'End-to-end order automation from receipt to fulfillment',
      results: ['Instant processing', '99% customer satisfaction', '50% cost reduction'],
      stat: '50% costs ↓',
      icon: '📦',
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">Success Stories</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              Real Results from <span className="gradient-text">Real Companies</span>
            </h1>
            <p className="text-xl md:text-2xl text-navy-600 leading-relaxed max-w-3xl mx-auto">
              See how we've helped businesses like yours transform operations
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom space-y-12">
          {cases.map((case_, index) => (
            <motion.div
              key={case_.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-gradient"
            >
              <div className="grid lg:grid-cols-3 gap-8">
                <div>
                  <div className="text-6xl mb-4">{case_.icon}</div>
                  <h3 className="text-3xl font-bold text-navy-900 mb-2">{case_.company}</h3>
                  <div className="badge-primary mb-6">{case_.industry}</div>
                  <div className="text-5xl font-bold gradient-text">{case_.stat}</div>
                </div>
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h4 className="font-bold text-navy-900 mb-2 flex items-center">
                      <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mr-3 font-bold">!</span>
                      The Challenge
                    </h4>
                    <p className="text-navy-700">{case_.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 mb-2 flex items-center">
                      <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mr-3 font-bold">→</span>
                      Our Solution
                    </h4>
                    <p className="text-navy-700">{case_.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 mb-3 flex items-center">
                      <span className="w-8 h-8 rounded-lg bg-green-100 text-green-600 flex items-center justify-center mr-3 font-bold">✓</span>
                      Results
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-4">
                      {case_.results.map((result) => (
                        <div key={result} className="p-4 bg-green-50 rounded-xl border border-green-200">
                          <div className="font-bold text-green-700">{result}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Want Results Like These?</h2>
          <p className="text-xl mb-8 text-white/90">Let's write your success story together</p>
          <Link to="/contact" className="btn-primary inline-block border-2 border-white text-white hover:bg-white hover:text-primary-600">
            Get Started Today <ArrowRight className="inline ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
