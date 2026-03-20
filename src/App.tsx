/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Wind, 
  Zap, 
  Shield, 
  Heart, 
  Activity, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  Menu, 
  X,
  Phone,
  Mail,
  MapPin,
  ArrowRight
} from 'lucide-react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  image: string;
  icon: React.ReactNode;
}

// --- Constants ---
const SERVICES: Service[] = [
  {
    id: 'hbot',
    title: 'Hyperbaric Oxygen Therapy',
    description: 'Breathe 100% pure oxygen in a pressurized chamber to accelerate healing, reduce inflammation, and boost cognitive function.',
    benefits: [
      'Accelerated wound healing',
      'Reduced inflammation',
      'Enhanced brain function',
      'Anti-aging & skin rejuvenation',
      'Improved athletic recovery'
    ],
    image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80&w=800',
    icon: <Wind className="w-6 h-6" />
  },
  {
    id: 'hocatt',
    title: 'HOCATT™ Ozone Sauna',
    description: 'A multi-modality wellness system combining ozone therapy, CO2, steam, and light therapy for total body detoxification and immune support.',
    benefits: [
      'Deep detoxification',
      'Immune system activation',
      'Weight management support',
      'Improved circulation',
      'Stress reduction'
    ],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
    icon: <Zap className="w-6 h-6" />
  }
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">OxyVital</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors">Services</a>
            <a href="#benefits" className="text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors">Benefits</a>
            <a href="#about" className="text-sm font-medium text-zinc-600 hover:text-emerald-600 transition-colors">About</a>
            <a href="#contact" className="px-5 py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-800 transition-all">
              Book Session
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-zinc-600">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-zinc-100 px-4 py-6 flex flex-col gap-4"
        >
          <a href="#services" onClick={() => setIsOpen(false)} className="text-lg font-medium text-zinc-900">Services</a>
          <a href="#benefits" onClick={() => setIsOpen(false)} className="text-lg font-medium text-zinc-900">Benefits</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-zinc-900">About</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="w-full py-3 bg-emerald-600 text-white text-center rounded-xl font-medium">Book Now</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-emerald-700 uppercase bg-emerald-50 rounded-full">
              Advanced Cellular Recovery
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-zinc-900 mb-8 leading-[1.1]">
              Unlock Your Body's <br />
              <span className="text-emerald-600 italic">Natural Healing</span> Power
            </h1>
            <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
              Experience the future of wellness with medical-grade Hyperbaric Oxygen Therapy and HOCATT™ Ozone Sauna. Optimize your health at a cellular level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-8 py-4 bg-emerald-600 text-white font-semibold rounded-2xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-200">
                Start Your Journey <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#services" className="px-8 py-4 bg-white text-zinc-900 font-semibold rounded-2xl border border-zinc-200 hover:bg-zinc-50 transition-all flex items-center justify-center">
                Explore Treatments
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-l from-white via-transparent to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1519824141121-99745c502f1f?auto=format&fit=crop&q=80&w=1200" 
          alt="Modern Wellness Center" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};

const ServiceSection = () => {
  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-zinc-900 mb-4">Our Core Technologies</h2>
          <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
            We utilize the most advanced non-invasive therapies to help you recover faster, feel better, and live longer.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-zinc-100 hover:shadow-xl transition-all group"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 lg:p-10">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
                <p className="text-zinc-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-zinc-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-sm font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 border border-zinc-200 rounded-2xl font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-all flex items-center justify-center gap-2">
                  Learn More <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const features = [
    { icon: <Shield className="w-6 h-6" />, title: "Immune Support", desc: "Strengthen your body's natural defenses against pathogens." },
    { icon: <Activity className="w-6 h-6" />, title: "Cellular Repair", desc: "Stimulate stem cell release and repair damaged tissues." },
    { icon: <Clock className="w-6 h-6" />, title: "Anti-Aging", desc: "Reverse cellular aging and improve skin elasticity." },
    { icon: <Heart className="w-6 h-6" />, title: "Vitality", desc: "Increase energy levels and overall sense of well-being." },
  ];

  return (
    <section id="benefits" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-8 leading-tight">
              Why Cellular Health <br /> Matters Most
            </h2>
            <p className="text-lg text-zinc-600 mb-12 leading-relaxed">
              Modern life exposes us to toxins, stress, and low oxygen levels. Our therapies address these issues at the root—your cells. By providing optimal conditions for cellular function, we help your body heal itself.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <div className="w-12 h-12 bg-zinc-900 text-white rounded-xl flex items-center justify-center">
                    {f.icon}
                  </div>
                  <h4 className="font-bold text-zinc-900">{f.title}</h4>
                  <p className="text-sm text-zinc-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
                alt="Wellness Experience" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-emerald-600 text-white p-8 rounded-3xl hidden md:block max-w-xs shadow-xl">
              <p className="text-2xl font-bold mb-2">98%</p>
              <p className="text-sm opacity-90">Client satisfaction rate after just 5 sessions of combined therapy.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">Ready to Optimize Your Health?</h2>
            <p className="text-zinc-400 text-lg mb-10">
              Book a consultation today and discover how our advanced therapies can help you achieve your wellness goals.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-emerald-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Call Us</p>
                  <p className="font-semibold">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-emerald-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Email Us</p>
                  <p className="font-semibold">hello@oxyvital.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-emerald-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500">Visit Us</p>
                  <p className="font-semibold">123 Wellness Way, Health City, HC 90210</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-10 text-zinc-900 shadow-2xl">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-700">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-700">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Interested In</label>
                <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option>Hyperbaric Oxygen Therapy</option>
                  <option>HOCATT™ Ozone Sauna</option>
                  <option>Combined Wellness Package</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-zinc-50 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-900">OxyVital</span>
          </div>
          <div className="flex gap-8 text-sm text-zinc-500 font-medium">
            <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Medical Disclaimer</a>
          </div>
          <p className="text-sm text-zinc-400">
            © 2026 OxyVital Wellness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <ServiceSection />
        <Benefits />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
