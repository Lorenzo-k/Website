import { Link } from 'react-router-dom'
import { Clock, Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ArrowRight, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'How It Works', path: '/how-it-works' },
      { name: 'Case Studies', path: '/case-studies' },
      { name: 'Careers', path: '/contact' },
    ],
    Solutions: [
      { name: 'By Industry', path: '/solutions' },
      { name: 'Services', path: '/services' },
      { name: 'Pricing', path: '/pricing' },
      { name: 'ROI Calculator', path: '/pricing' },
    ],
    Resources: [
      { name: 'Blog', path: '/resources' },
      { name: 'Whitepapers', path: '/resources' },
      { name: 'Webinars', path: '/resources' },
      { name: 'Documentation', path: '/resources' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/privacy' },
      { name: 'GDPR Compliance', path: '/privacy' },
    ],
  }

  return (
    <footer className="bg-navy-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-navy-700">
        <div className="container-custom py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-2">Stay Updated</h3>
              <p className="text-navy-300">
                Get the latest insights on automation and industry trends.
              </p>
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-navy-800 border border-navy-600 rounded-xl text-white placeholder:text-navy-400 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
                <ArrowRight className="inline-block ml-2 w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Clock className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold">Klok-Automations</span>
            </Link>
            <p className="text-navy-300 mb-6 leading-relaxed">
              Transforming businesses through intelligent automation. 
              We help companies save time, reduce costs, and scale effortlessly.
            </p>
            
            {/* Founder Section */}
            <div className="mb-6 pb-6 border-b border-navy-700">
              <p className="text-sm text-navy-400 mb-2">Founded by</p>
              <a 
                href="https://www.linkedin.com/in/lorenzoklok/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 text-navy-200 hover:text-primary-400 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">JB</span>
                </div>
                <div>
                  <div className="font-semibold">Lorenzo Klok</div>
                  <div className="text-sm text-navy-400 flex items-center">
                    Connect on LinkedIn 
                    <ExternalLink className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </a>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a href="mailto:contact@klok-automations.com" className="flex items-center space-x-3 text-navy-300 hover:text-primary-400 transition-colors">
                <Mail className="w-5 h-5" />
                <span>contact@klok-automations.com</span>
              </a>
              <a href="tel:+31612345678" className="flex items-center space-x-3 text-navy-300 hover:text-primary-400 transition-colors">
                <Phone className="w-5 h-5" />
                <span>+31 6 1234 5678</span>
              </a>
              <div className="flex items-start space-x-3 text-navy-300">
                <MapPin className="w-5 h-5 mt-1" />
                <span>Rotterdam, Netherlands</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-lg mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-navy-300 hover:text-primary-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-navy-400 text-sm">
              © {currentYear} Klok-Automations. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-navy-400">
              <Link to="/privacy" className="hover:text-primary-400 transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-primary-400 transition-colors">
                Terms
              </Link>
              <span>Made in Netherlands</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
