import { motion } from 'framer-motion'

export default function Privacy() {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container-custom max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-5xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-navy-600 text-xl mb-8">Last updated: November 2024</p>
            
            <h2 className="text-3xl font-bold mt-12 mb-4">1. Information We Collect</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              We collect information you provide directly to us, including name, email, company information, and any other data you choose to provide when using our services or contacting us.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">2. How We Use Your Information</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              We use the information we collect to provide, maintain, and improve our services, communicate with you, and comply with legal obligations.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">3. Data Security</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">4. GDPR Compliance</h2>
            <p className="text-navy-700 leading-relaxed mb-6">
              We are fully compliant with the General Data Protection Regulation (GDPR). You have the right to access, correct, delete, or port your data at any time.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">5. Contact Us</h2>
            <p className="text-navy-700 leading-relaxed">
              For privacy-related questions, contact us at: privacy@klok-automations.com
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
