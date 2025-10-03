import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, Award, Users, Eye, CheckCircle, ArrowRight, Star, Calendar, Shield, Heart } from 'lucide-react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2">
                <Phone size={14} />
                +234 (0) 803 123 4567
              </span>
              <span className="flex items-center gap-2">
                <Mail size={14} />
                info@dominioneyeclinic.com
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} />
              Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 2:00 PM
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg nav-scrolled' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Eye size={32} className="text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">Dominion Eye Clinic</div>
                <div className="text-xs text-gray-600">Clear Vision, Bright Future</div>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['home', 'services', 'about', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium hover:text-blue-600 transition-colors ${activeSection === item ? 'text-blue-600' : 'text-gray-700'}`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
              >
                <Calendar size={18} />
                Book Appointment
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t mobile-menu-enter-active">
            <div className="px-4 pt-2 pb-3 space-y-1">
              {['home', 'services', 'about', 'testimonials', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-gray-100 rounded-md transition-colors text-gray-700"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium mt-2"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-gradient py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Your Vision is Our Priority
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Experience exceptional eye care with state-of-the-art technology and compassionate service. From routine exams to advanced treatments, we're here for your complete eye health.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-blue-600 text-white px-8 py-4 rounded-md hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center gap-2"
                >
                  <Calendar size={20} />
                  Schedule Appointment
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-md hover:bg-blue-50 transition-colors font-semibold text-lg"
                >
                  Our Services
                </button>
              </div>
              <div className="flex gap-8 mt-12">
                <div className="stat-number">
                  <div className="text-4xl font-bold text-blue-600">10,000+</div>
                  <div className="text-gray-600">Patients Served</div>
                </div>
                <div className="stat-number">
                  <div className="text-4xl font-bold text-blue-600">25+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="stat-number">
                  <div className="text-4xl font-bold text-blue-600">99%</div>
                  <div className="text-gray-600">Satisfaction Rate</div>
                </div>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl image-overlay">
                  <img 
                    src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop" 
                    alt="Eye examination" 
                    className="rounded-lg w-full h-80 object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Shield size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Certified</div>
                      <div className="text-sm text-gray-600">Board Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Comprehensive Eye Care Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From preventive care to advanced treatments, we offer complete eye health solutions
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Eye, 
                title: 'Eye Examinations', 
                desc: 'Comprehensive eye exams using advanced diagnostic technology to ensure optimal vision health.',
                features: ['Vision Testing', 'Glaucoma Screening', 'Retinal Imaging'],
                image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop'
              },
              { 
                icon: Users, 
                title: 'Contact Lenses', 
                desc: 'Expert fitting and wide selection of contact lenses for all vision needs and lifestyles.',
                features: ['Daily Disposables', 'Colored Lenses', 'Specialty Lenses'],
                image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=400&h=300&fit=crop'
              },
              { 
                icon: Award, 
                title: 'Surgical Consultations', 
                desc: 'Professional guidance for LASIK, cataract surgery, and other vision correction procedures.',
                features: ['LASIK Evaluation', 'Cataract Assessment', 'Post-Op Care'],
                image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=300&fit=crop'
              }
            ].map((item, idx) => (
              <div key={idx} className="service-card bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-lg">
                    <item.icon size={28} className="text-blue-600" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <ul className="space-y-2 mb-4">
                    {item.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle size={16} className="text-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-blue-600 font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=600&h=400&fit=crop" 
                  alt="Modern clinic interior" 
                  className="rounded-2xl shadow-2xl w-full h-96 object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-lg shadow-xl">
                  <div className="text-3xl font-bold">25+</div>
                  <div className="text-sm">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Dominion Eye Clinic
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over 25 years of excellence in eye care, our team of board-certified ophthalmologists and optometrists are committed to providing personalized care with the latest technology.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Award, text: 'Board-certified eye care professionals' },
                  { icon: Shield, text: 'State-of-the-art diagnostic equipment' },
                  { icon: Heart, text: 'Personalized care for every patient' },
                  { icon: Clock, text: 'Convenient appointment scheduling' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg mt-1">
                      <item.icon size={20} className="text-blue-600" />
                    </div>
                    <span className="text-gray-700 text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { number: '10,000+', label: 'Patients Treated' },
              { number: '5', label: 'Expert Doctors' },
              { number: '15+', label: 'Awards Won' },
              { number: '99%', label: 'Success Rate' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md text-center border border-gray-100">
                <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from our valued patients
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Sarah Johnson', 
                role: 'Patient since 2020', 
                text: 'The staff at Dominion Eye Clinic are incredibly professional and caring. Dr. Smith took the time to explain everything about my treatment. Highly recommend!',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
              },
              { 
                name: 'Michael Chen', 
                role: 'LASIK Patient', 
                text: 'Best decision I ever made! The LASIK procedure was quick and painless. The entire team made me feel comfortable throughout the process.',
                image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
              },
              { 
                name: 'Emily Rodriguez', 
                role: 'Contact Lens Wearer', 
                text: 'I have been wearing contacts for years, but the fitting here was exceptional. They found the perfect lenses for my lifestyle. Amazing service!',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="testimonial-card bg-gray-50 p-8 rounded-lg border border-gray-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Schedule Your Eye Exam Today
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Take the first step towards better vision. Our friendly team is ready to help you.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Visit Our Clinic</div>
                    <div className="text-blue-100">456 Vision Boulevard, Suite 200<br />Healthcare District, Lagos, Nigeria</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Call Us</div>
                    <div className="text-blue-100">+234 (0) 803 123 4567</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Email Us</div>
                    <div className="text-blue-100">info@dominioneyeclinic.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <div className="font-semibold mb-1">Office Hours</div>
                    <div className="text-blue-100">
                      Mon - Fri: 8:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 2:00 PM<br />
                      Sunday: Closed
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Book an Appointment</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 transition-all"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 transition-all"
                />
                <select className="w-full border border-gray-300 rounded-md px-4 py-3 transition-all text-gray-700">
                  <option>Select Service</option>
                  <option>Eye Examination</option>
                  <option>Contact Lens Fitting</option>
                  <option>LASIK Consultation</option>
                  <option>Other</option>
                </select>
                <textarea
                  placeholder="Additional Information (Optional)"
                  rows="4"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 transition-all"
                />
                <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center justify-center gap-2">
                  <Calendar size={20} />
                  Request Appointment
                </button>
                <p className="text-sm text-gray-600 text-center">
                  We'll contact you within 24 hours to confirm your appointment
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Eye size={24} className="text-white" />
                </div>
                <div className="text-xl font-bold">Dominion Eye Clinic</div>
              </div>
              <p className="text-gray-400">
                Your trusted partner for comprehensive eye care and vision health.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Eye Examinations</li>
                <li>Contact Lenses</li>
                <li>LASIK Consultation</li>
                <li>Pediatric Eye Care</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Our Doctors</li>
                <li>Patient Resources</li>
                <li>Insurance</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>HIPAA Compliance</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 Dominion Eye Clinic. All rights reserved. | Clear Vision, Bright Future</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;