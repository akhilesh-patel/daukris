import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import ContactForm from './components/ContactForm'

function App() {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false)

  const openContactForm = () => {
    setIsContactFormOpen(true)
  }

  const closeContactForm = () => {
    setIsContactFormOpen(false)
  }

  return (
    <div className="min-h-screen bg-secondary-50">
      <Navbar onContactClick={openContactForm} />
      <main className="flex-1">
        <Home />
      </main>
      <Footer />
      
      {/* Contact Form Modal */}
      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={closeContactForm} 
      />
    </div>
  )
}

export default App
