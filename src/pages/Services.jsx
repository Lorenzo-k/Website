import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  FileText, Database, Mail, Calendar, ShoppingCart, Users,
  TrendingUp, Shield, Zap, Clock, CheckCircle, ArrowRight, Sparkles
} from 'lucide-react'

export default function Services() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesGrid />
      <ProcessSection />
      <BenefitsSection />
      <CTASection />
    </div>
  )
}

// HERO SECTION
function HeroSection() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
            <Sparkles className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-semibold gradient-text">
              Our Services
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Complete <span className="gradient-text">Automation Solutions</span>
          </h1>

          <p className="text-xl md:text-2xl text-navy-600 leading-relaxed">
            From document processing to customer service, we automate every 
            repetitive task so you can focus on growth.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// SERVICES GRID
function ServicesGrid() {
  const services = [
    {
      icon: FileText,
      title: 'Document Processing',
      description: 'Automatically extract, validate, and process data from invoices, contracts, and forms with 99.9% accuracy.',
      features: ['Invoice Processing', 'Contract Analysis', 'Form Extraction', 'Data Validation'],
      color: 'from-blue-500 to-indigo-600',
      savings: 'Save 80% on processing time',
    },
    {
      icon: Database,
      title: 'Data Entry & Migration',
      description: 'Eliminate manual data entry errors. Transfer data between systems flawlessly at lightning speed.',
      features: ['System Integration', 'Data Transfer', 'Database Updates', 'CRM Sync'],
      color: 'from-purple-500 to-pink-600',
      savings: 'Reduce errors by 95%',
    },
    {
      icon: Mail,
      title: 'Email Automation',
      description: 'Smart bots that read, categorize, and respond to emails. Never miss an important message again.',
      features: ['Email Sorting', 'Auto-Response', 'Attachment Processing', 'Follow-ups'],
      color: 'from-orange-500 to-red-600',
      savings: 'Handle 10x more emails',
    },
    {
      icon: Calendar,
      title: 'Scheduling & Coordination',
      description: 'Automated appointment booking, meeting scheduling, and resource allocation.',
      features: ['Meeting Scheduling', 'Resource Booking', 'Calendar Sync', 'Reminders'],
      color: 'from-green-500 to-emerald-600',
      savings: 'Free up 20 hours/week',
    },
    {
      icon: ShoppingCart,
      title: 'Order Processing',
      description: 'From order receipt to fulfillment, automate your entire order management workflow.',
      features: ['Order Entry', 'Inventory Updates', 'Shipping Labels', 'Customer Notifications'],
      color: 'from-yellow-500 to-orange-600',
      savings: 'Process orders 24/7',
    },
    {
      icon: Users,
      title: 'Customer Service',
      description: 'AI-powered chatbots and automated ticket routing for exceptional customer support.',
      features: ['Chatbot Support', 'Ticket Routing', 'FAQ Automation', 'Status Updates'],
      color: 'from-cyan-500 to-blue-600',
      savings: 'Respond instantly',
    },
    {
      icon: TrendingUp,
      title: 'Report Generation',
      description: 'Automated data collection, analysis, and report creation. Get insights without the manual work.',
      features: ['Data Collection', 'Analysis', 'Report Creation', 'Distribution'],
      color: 'from-indigo-500 to-purple-600',
      savings: 'Daily automated reports',
    },
    {
      icon: Shield,
      title: 'Compliance & Auditing',
      description: 'Ensure regulatory compliance with automated monitoring, logging, and audit trail generation.',
      features: ['Compliance Monitoring', 'Audit Trails', 'Alert Systems', 'Documentation'],
      color: 'from-red-500 to-pink-600',
      savings: '100% compliance',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-gradient group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="badge-primary">
                    {service.savings}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-navy-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-navy-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-navy-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  to="/contact"
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// PROCESS SECTION
function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Discovery Call',
      description: 'We learn about your processes and identify automation opportunities.',
      duration: '30 minutes',
    },
    {
      number: '02',
      title: 'Process Analysis',
      description: 'Our experts analyze your workflows and create a customized automation plan.',
      duration: '1-2 weeks',
    },
    {
      number: '03',
      title: 'Development',
      description: 'We build and test your automation bots with your input every step of the way.',
      duration: '2-4 weeks',
    },
    {
      number: '04',
      title: 'Deployment',
      description: 'Go live with minimal disruption. We handle everything.',
      duration: '1 week',
    },
    {
      number: '05',
      title: 'Optimization',
      description: 'Continuous monitoring and improvements to maximize ROI.',
      duration: 'Ongoing',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-navy-900 to-navy-800 text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading text-white mb-6">
            Our <span className="text-primary-400">Implementation Process</span>
          </h2>
          <p className="text-xl text-navy-300 max-w-3xl mx-auto">
            From first call to full automation in as little as 4 weeks
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary-500 to-transparent -translate-x-1/2 z-0" />
              )}

              <div className="relative z-10 glass-dark rounded-2xl p-6 h-full">
                <div className="text-5xl font-bold text-primary-400 mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-navy-300 mb-4 text-sm leading-relaxed">
                  {step.description}
                </p>
                <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-500/20 rounded-full">
                  <Clock className="w-4 h-4 text-primary-400" />
                  <span className="text-sm text-primary-300">{step.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// BENEFITS SECTION
function BenefitsSection() {
  const benefits = [
    {
      icon: Clock,
      stat: '80%',
      label: 'Time Saved',
      description: 'Focus on strategic work, not repetitive tasks',
    },
    {
      icon: TrendingUp,
      stat: '10x',
      label: 'Productivity Boost',
      description: 'Accomplish more with the same team',
    },
    {
      icon: Shield,
      stat: '99.9%',
      label: 'Accuracy Rate',
      description: 'Eliminate human errors completely',
    },
    {
      icon: Zap,
      stat: '24/7',
      label: 'Always On',
      description: 'Automation never sleeps or takes breaks',
    },
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading mb-6">
            Why Choose <span className="gradient-text">Our Services</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center mb-6 shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-2">
                  {benefit.stat}
                </div>
                <div className="text-xl font-bold text-navy-900 mb-2">
                  {benefit.label}
                </div>
                <p className="text-navy-600">
                  {benefit.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// CTA SECTION
function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 to-accent-600 text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Automate Your Business?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-12 text-white/90"
          >
            Book a free consultation and see how we can transform your operations
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <Link
              to="/contact"
              className="px-12 py-5 bg-white text-primary-600 rounded-xl font-bold text-lg hover:bg-cream-50 transform hover:scale-105 transition-all shadow-2xl"
            >
              Book Free Consultation
            </Link>
            <Link
              to="/pricing"
              className="px-12 py-5 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              View Pricing
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
