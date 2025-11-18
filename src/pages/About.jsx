import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Target, Heart, Lightbulb, Users, Award, Globe,
  TrendingUp, Shield, Sparkles, ArrowRight
} from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <StorySection />
      <ValuesSection />
      <TeamSection />
      <AchievementsSection />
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
              About Klok-Automations
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            We're on a Mission to <span className="gradient-text">Automate the World</span>
          </h1>

          <p className="text-xl md:text-2xl text-navy-600 leading-relaxed mb-12">
            Founded in Amsterdam, we're transforming how businesses operate 
            through intelligent automation. One process at a time.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-4xl font-bold gradient-text mb-2">2019</div>
              <div className="text-navy-600">Founded</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold gradient-text mb-2">500+</div>
              <div className="text-navy-600">Happy Clients</div>
            </div>
            <div className="card text-center">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <div className="text-navy-600">Team Members</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// STORY SECTION
function StorySection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-navy-600 leading-relaxed">
              <p>
                It started with a young master's graduate at Siemens who saw a clear opportunity: 
                businesses were drowning in repetitive backend tasks when they should be focused 
                on innovation and growth. At just 23 years old, our founder decided to pursue 
                a bold dream.
              </p>
              <p>
                The vision was simple yet powerful—create intelligent automation solutions that let companies forget about 
                the backend and concentrate on what truly matters. 
              </p>
              <p>
                Today, Klok-Automations is driven by a passion for transforming businesses through automation. 
              </p>
            </div>
            <Link to="/contact" className="btn-primary mt-8 inline-flex items-center">
              Join Our Journey
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-3xl p-8 space-y-6">
              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-navy-900 mb-2">Our Mission</h3>
                  <p className="text-navy-600">
                    Empower businesses to focus on what matters by handling the backend 
                    through intelligent, enterprise-grade automation.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 bg-gradient-to-br from-accent-50 to-primary-50 rounded-xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-navy-900 mb-2">Our Vision</h3>
                  <p className="text-navy-600">
                    A world where every company, from startups to enterprises, can scale 
                    without being held back by operational bottlenecks.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// VALUES SECTION
function ValuesSection() {
  const values = [
    {
      icon: Heart,
      title: 'Client-First',
      description: 'Your success is our success. We go above and beyond to deliver value.',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We constantly push boundaries to bring you cutting-edge solutions.',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Transparency, honesty, and ethics guide everything we do.',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Together, we achieve more. We value partnerships and teamwork.',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: TrendingUp,
      title: 'Excellence',
      description: 'We strive for perfection in every project, every interaction.',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Globe,
      title: 'Impact',
      description: 'We measure our success by the positive change we create.',
      color: 'from-cyan-500 to-blue-600',
    },
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading mb-6">
            Our <span className="gradient-text">Core Values</span>
          </h2>
          <p className="section-subheading mx-auto">
            The principles that guide our decisions and define who we are
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-hover"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-navy-900">
                  {value.title}
                </h3>
                <p className="text-navy-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// TEAM SECTION
function TeamSection() {
  const team = [
    {
      name: 'Jan Bakker',
      role: 'Founder & CEO',
      image: '👨‍💼',
      bio: 'Former McKinsey consultant with 15 years in enterprise automation.',
    },
    {
      name: 'Sophie de Jong',
      role: 'CTO',
      image: '👩‍💻',
      bio: 'AI researcher and software architect. MIT graduate.',
    },
    {
      name: 'Lucas van Dijk',
      role: 'Head of Sales',
      image: '👨‍💼',
      bio: 'Built sales teams at 3 successful SaaS startups.',
    },
    {
      name: 'Emma Peters',
      role: 'Head of Customer Success',
      image: '👩',
      bio: 'Passionate about client success and operational excellence.',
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
            Meet the <span className="gradient-text">Team</span>
          </h2>
          <p className="section-subheading mx-auto">
            The people behind Klok-Automations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-hover text-center"
            >
              <div className="text-6xl mb-4">{member.image}</div>
              <h3 className="text-xl font-bold text-navy-900 mb-1">
                {member.name}
              </h3>
              <div className="text-primary-600 font-semibold mb-4">
                {member.role}
              </div>
              <p className="text-navy-600 text-sm leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ACHIEVEMENTS SECTION
function AchievementsSection() {
  const achievements = [
    { icon: Award, text: 'Best RPA Solution 2023 - TechAwards NL' },
    { icon: Globe, text: 'Expanded to 12 countries in Europe' },
    { icon: Users, text: 'Helped 500+ companies transform operations' },
    { icon: TrendingUp, text: 'Achieved 300% year-over-year growth' },
  ]

  return (
    <section className="py-20 bg-navy-900 text-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Achievements
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-navy-800/50 rounded-xl"
              >
                <Icon className="w-8 h-8 text-primary-400 flex-shrink-0" />
                <p className="text-navy-200">{achievement.text}</p>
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
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Want to Be Part of Our Story?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 text-white/90"
          >
            We're always looking for talented people to join our team and 
            forward-thinking companies to partner with.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="px-10 py-4 bg-white text-primary-600 rounded-xl font-bold hover:bg-cream-50 transition-all shadow-xl"
            >
              Get in Touch
            </Link>
            <Link
              to="/case-studies"
              className="px-10 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all"
            >
              View Our Work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
