import React from 'react'
import { X, Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react'

const ContactForm = ({ isOpen, onClose }) => {
  const openWhatsApp = () => {
    const phoneNumber = '919876543210'
    const message = 'Hi, I am interested in your PG accommodation. Can you please provide more details?'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-secondary-200">
          <h2 className="text-xl font-semibold text-secondary-900">Contact Us</h2>
          <button
            onClick={onClose}
            className="text-secondary-400 hover:text-secondary-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contact Info */}
        <div className="p-6 border-b border-secondary-200">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-primary-600" />
              <span className="text-secondary-700">+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-primary-600" />
              <span className="text-secondary-700">daukris@example.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-primary-600" />
              <span className="text-secondary-700">310, Saraswati Kunj, Golf Course Road, Sector 53, Gurugram, Haryana, India</span>
            </div>
            <div className="flex items-center space-x-3">
              <MessageCircle className="w-5 h-5 text-green-600" />
              <button 
                onClick={openWhatsApp}
                className="text-green-600 hover:text-green-700 font-medium"
              >
                WhatsApp Available
              </button>
            </div>
          </div>
        </div>

        {/* Form */}
        <form action="https://formspree.io/f/xaykbggk" method="POST" className="p-6 space-y-4">
          <input type="hidden" name="_next" value={window.location.origin} />
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              className="input-field"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              required
              className="input-field"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              required
              className="input-field"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Interested Room Type
            </label>
            <select
              name="roomType"
              className="input-field"
            >
              <option value="">Select room type</option>
              <option value="single">Single Room (₹24,000/month) - Big Designer Bed</option>
              <option value="double">Double Sharing (₹12,000/month) - Big Designer Bed</option>
              <option value="both">Both options</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-2">
              Message *
            </label>
            <textarea
              name="message"
              required
              rows="4"
              className="input-field resize-none"
              placeholder="Tell us about your requirements..."
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary flex items-center justify-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
