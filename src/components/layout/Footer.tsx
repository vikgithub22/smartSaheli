import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🌸</span>
              </div>
              <div>
                <span className="font-display font-bold text-lg text-white">Smart</span>
                <span className="font-display font-bold text-lg text-secondary-400">Saheli</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Empowering Women Self-Help Groups with digital skills and online safety for a safer, stronger India.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="tel:1930" className="flex items-center gap-2 text-red-400 hover:text-red-300 font-semibold transition-colors">
                <Phone size={14} />
                1930 — Cyber Crime Helpline
              </a>
              <a href="mailto:help@smartsaheli.in" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail size={14} />
                help@smartsaheli.in
              </a>
            </div>
          </div>

          {/* Learn */}
          <div>
            <h4 className="text-white font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-sm">
              {['Smartphone Basics', 'Internet Essentials', 'Safe Social Media', 'Digital Payments', 'Cyber Security'].map(item => (
                <li key={item}>
                  <Link to="/learn" className="hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              {['Safety Tips', 'Resource Library', 'Community Forum', 'Quiz & Tests', 'Certificates'].map(item => (
                <li key={item}>
                  <Link to="/resources" className="hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white font-semibold mb-4">Emergency Help</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-white transition-colors">
                  <ExternalLink size={12} /> cybercrime.gov.in
                </a>
              </li>
              <li className="text-orange-400">📞 Women Helpline: 1091</li>
              <li className="text-red-400">📞 Cyber Crime: 1930</li>
              <li className="text-blue-400">📞 Police: 100</li>
              <li className="text-pink-400">📞 NCW: 7827170170</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2024 Smart Saheli. Made with ❤️ for women of India.</p>
          <div className="flex gap-4 text-sm">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="#" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
