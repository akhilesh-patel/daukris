import React from 'react'
import { Link } from 'react-router-dom'
import { Home, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Daukris Home</span>
            </div>
            <p className="text-secondary-300 text-sm">
              Comfortable and affordable accommodation for students and working professionals.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-secondary-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#contact" className="text-secondary-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

                              {/* Services */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold">Services</h3>
                      <ul className="space-y-2">
                        <li>
                          <span className="text-secondary-300">
                            Single Room (₹24,000)
                          </span>
                        </li>
                        <li>
                          <span className="text-secondary-300">
                            Double Sharing (₹12,000)
                          </span>
                        </li>
                        <li>
                          <span className="text-secondary-300">
                            Fully Furnished
                          </span>
                        </li>
                        <li>
                          <span className="text-secondary-300">
                            Food (Optional)
                          </span>
                        </li>
                        <li>
                          <span className="text-secondary-300">
                            AC & Refrigerator
                          </span>
                        </li>
                      </ul>
                    </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary-400" />
                <span className="text-secondary-300 text-sm">
                  310, Saraswati Kunj, Golf Course Road, Sector 53, Gurugram, Haryana, India
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-400" />
                <span className="text-secondary-300 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-400" />
                <span className="text-secondary-300 text-sm">daukris@example.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-800 mt-8 pt-8 flex justify-center">
          <p className="text-secondary-400 text-sm">
            © 2024 Daukris Home. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
