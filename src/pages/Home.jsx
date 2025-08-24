import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Users, Shield, Wifi, Car, Utensils, MessageCircle } from 'lucide-react'
import Gallery from '../components/Gallery'
import ContactForm from '../components/ContactForm'

const Home = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false)

  const openContactForm = () => {
    setIsContactFormOpen(true)
  }

  const closeContactForm = () => {
    setIsContactFormOpen(false)
  }

  const openWhatsApp = () => {
    const phoneNumber = '919876543210'
    const message = 'Hi, I am interested in your PG accommodation. Can you please provide more details?'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold"
            >
              Welcome to
              <span className="block text-primary-200">Daukris Home</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-primary-100 max-w-2xl mx-auto"
            >
              Affordable and comfortable accommodation for students and working professionals.
            </motion.p>
          </div>
        </div>
      </section>

      {/* PG Details Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              About Our PG
            </h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              A comfortable and well-maintained accommodation perfect for students and working professionals.
            </p>
          </div>

          {/* Room Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Single Room</h3>
              <p className="text-3xl font-bold text-primary-600 mb-2">₹24,000</p>
              <p className="text-secondary-600 text-sm">per month</p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Wifi className="w-4 h-4 text-green-500" />
                  <span>WiFi Included</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Utensils className="w-4 h-4 text-green-500" />
                  <span>Food (Optional)</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Car className="w-4 h-4 text-green-500" />
                  <span>Parking Available</span>
                </div>
              </div>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-2">Double Sharing</h3>
              <p className="text-3xl font-bold text-primary-600 mb-2">₹12,000</p>
              <p className="text-secondary-600 text-sm">per month</p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Wifi className="w-4 h-4 text-green-500" />
                  <span>WiFi Included</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Utensils className="w-4 h-4 text-green-500" />
                  <span>Food (Optional)</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-secondary-600">
                  <Car className="w-4 h-4 text-green-500" />
                  <span>Parking Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="card text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <MapPin className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-semibold text-secondary-900">Location</h3>
            </div>
            <p className="text-secondary-600 text-lg">
              310, Saraswati Kunj, Golf Course Road, Sector 53, Gurugram, Haryana, India
            </p>
            <p className="text-secondary-500 text-sm mt-2">
              Back side walking/running area near Wazirabad Lake
            </p>
            <p className="text-secondary-500 text-sm mt-1">
              Easy access to transportation, colleges, offices, and shopping centers
            </p>
          </div>

          {/* Amenities */}
          <div className="card">
            <h3 className="text-xl font-semibold text-secondary-900 mb-6 text-center">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center space-x-2">
                <Wifi className="w-5 h-5 text-green-500" />
                <span className="text-secondary-700">WiFi Included</span>
              </div>
              <div className="flex items-center space-x-2">
                <Utensils className="w-5 h-5 text-green-500" />
                <span className="text-secondary-700">Food (Optional)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Car className="w-5 h-5 text-green-500" />
                <span className="text-secondary-700">Parking</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-secondary-700">Fully Furnished</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Big Designer Bed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Sofa</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Study Table</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Kitchen</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Luxurious Bathroom</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Smart TV</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Balcony</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">AC</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Refrigerator</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Chimney</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Water Filter</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Big Public Garden</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Walking/Running Area</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded"></div>
                <span className="text-secondary-700">Wazirabad Lake View</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Photo Gallery
            </h2>
            <p className="text-secondary-600 max-w-2xl mx-auto">
              Take a look at our PG building, rooms, and facilities
            </p>
          </div>
          <Gallery />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-secondary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
              Contact Us
            </h2>
            <p className="text-secondary-600">
              Get in touch to book your room or ask any questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Phone</h3>
              <p className="text-secondary-600">+91 98765 43210</p>
              <button 
                onClick={openWhatsApp}
                className="mt-2 text-green-600 hover:text-green-700 text-sm font-medium"
              >
                WhatsApp Available
              </button>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Email</h3>
              <p className="text-secondary-600">laxmipg@example.com</p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Address</h3>
              <p className="text-secondary-600">310, Saraswati Kunj, Golf Course Road, Sector 53, Gurugram, Haryana, India</p>
            </div>
          </div>

          <div className="text-center mt-8 space-y-4">
            <button 
              onClick={openContactForm}
              className="btn-primary text-lg px-8 py-3"
            >
              Contact Us
            </button>
            <div className="flex justify-center">
              <button 
                onClick={openWhatsApp}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={closeContactForm} 
      />
    </div>
  )
}

export default Home
