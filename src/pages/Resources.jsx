import { motion } from 'framer-motion'
import { FileText, Video, BookOpen, Sparkles } from 'lucide-react'

export default function Resources() {
  const resources = [
    { icon: FileText, title: 'Whitepapers', count: '15+ guides', color: 'from-blue-500 to-indigo-600' },
    { icon: Video, title: 'Webinars', count: '20+ videos', color: 'from-purple-500 to-pink-600' },
    { icon: BookOpen, title: 'Blog Posts', count: '50+ articles', color: 'from-orange-500 to-red-600' },
  ]

  return (
    <div className="min-h-screen">
      <section className="pt-32 pb-20 bg-gradient-to-br from-cream-50 via-primary-50/30 to-accent-50/30">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-primary-200 shadow-lg mb-8">
              <Sparkles className="w-4 h-4 text-primary-600" />
              <span className="text-sm font-semibold gradient-text">Learning Center</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="gradient-text">Knowledge</span> at Your Fingertips
            </h1>
            <p className="text-xl md:text-2xl text-navy-600 leading-relaxed max-w-3xl mx-auto">
              Everything you need to master automation
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource, index) => {
              const Icon = resource.icon
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-hover text-center"
                >
                  <div className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${resource.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-900 mb-2">{resource.title}</h3>
                  <p className="text-navy-600 mb-6">{resource.count}</p>
                  <button className="btn-secondary w-full">Browse {resource.title}</button>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
