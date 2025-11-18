import { motion } from 'framer-motion'

export default function Terms() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-custom max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold mb-8">Terms of Service</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-navy-600 text-xl mb-8">Last updated: November 2024</p>
            
            <h2 className="text-3xl font-bold mt-12 mb-4">1. Acceptance of Terms</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              By accessing and using Klok-Automations services, you accept and agree to be bound by these Terms of Service.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">2. Use of Services</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              You agree to use our services only for lawful purposes and in accordance with these Terms. You must not use our services in any way that violates applicable laws or regulations.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">3. Service Level Agreement</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              We guarantee 99.9% uptime for our automation services. Any downtime exceeding this will result in service credits as outlined in your service agreement.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">4. Limitation of Liability</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              To the maximum extent permitted by law, Klok-Automations shall not be liable for any indirect, incidental, special, consequential, or punitive damages.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">5. Contact</h2>
            <p className="text-navy-700 leading-relaxed">
              For questions about these Terms, contact: legal@klok-automations.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
