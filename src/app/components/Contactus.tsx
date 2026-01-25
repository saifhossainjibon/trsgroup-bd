"use client";
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, Clock, Globe, MessageCircle, Building2, User, Calendar } from 'lucide-react';

const Contactus: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className=" max-w-7xl mx-auto rounded-4xl relative  bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-800 overflow-hidden">
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-black/40 py-10">
            {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-purple-600/20"></div>
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/10 rounded-full -translate-x-36 -translate-y-36"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full translate-x-48 translate-y-48"></div>
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <MessageCircle className="w-4 h-4 text-blue-300" />
            <span className="text-sm font-semibold text-blue-100">Get In Touch</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Let&apos;s Start a{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your business? Our team is here to provide personalized solutions 
            and answer all your questions about our comprehensive services.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information - Enhanced */}
          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-10">
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <Building2 className="w-8 h-8 text-blue-400" />
                Contact Information
              </h3>
              <p className="text-blue-100 mb-8">Multiple ways to connect with our team</p>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <p className="text-blue-200 text-sm">+880 1711-123456</p>
                    <p className="text-blue-200 text-sm">+880 1811-654321</p>
                  </div>
                </div>
                
                {/* Email */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Email</h4>
                    <p className="text-blue-200 text-sm">info@trsgroup.com</p>
                    <p className="text-blue-200 text-sm">contact@trsgroup.bd</p>
                  </div>
                </div>
                
                {/* Address */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Office Address</h4>
                    <p className="text-blue-200 text-sm">House # 45, Road # 12</p>
                    <p className="text-blue-200 text-sm">Dhanmondi, Dhaka-1209, Bangladesh</p>
                  </div>
                </div>
                
                {/* Business Hours */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Business Hours</h4>
                    <p className="text-blue-200 text-sm">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-blue-200 text-sm">Saturday: 9:00 AM - 2:00 PM</p>
                  </div>
                </div>
                
                {/* Service Coverage */}
                <div className="group flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Service Coverage</h4>
                    <p className="text-blue-200 text-sm">Nationwide & International</p>
                    <p className="text-blue-200 text-sm">24/7 Emergency Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form - Enhanced */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <User className="w-8 h-8 text-cyan-400" />
              Send Us A Message
            </h3>
            <p className="text-blue-100 mb-8">We typically respond within 2 hours</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Row */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-200/50 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all duration-300"
                    placeholder="Your first name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white text-sm font-medium">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-200/50 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all duration-300"
                    placeholder="Your last name"
                    required
                  />
                </div>
              </div>
              
              {/* Email */}
              <div className="space-y-2">
                <label className="text-white text-sm font-medium">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-200/50 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all duration-300"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              {/* Service Interest */}
              <div className="space-y-2">
                <label className="text-white text-sm font-medium">Service Interest</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTYgOEwxMCAxMkwxNCA4IiBzdHJva2U9IiM5N0Y1RkYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=')] bg-[length:20px_20px] bg-no-repeat bg-[center_right_1rem]"
                  required
                >
                  <option value="" className="bg-slate-800">Select a service</option>
                  <option value="logistics" className="bg-slate-800">TRS Global Service - Logistics</option>
                  <option value="freight" className="bg-slate-800">Promico Logistic - Freight Forwarding</option>
                  <option value="clearance" className="bg-slate-800">TRS Syndicate - Government Clearance</option>
                  <option value="fashion" className="bg-slate-800">R.R Fashion - Fashion Services</option>
                </select>
              </div>
              
              {/* Message */}
              <div className="space-y-2">
                <label className="text-white text-sm font-medium">Message</label>
                <textarea
                  rows={5}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white placeholder-blue-200/50 focus:outline-none focus:border-cyan-400 focus:bg-white/10 transition-all duration-300 resize-none"
                  placeholder="Tell us about your project or inquiry..."
                  required
                ></textarea>
              </div>
              
              {/* Submit Button */}
              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              {/* Quick Response Note */}
              <div className="flex items-center gap-2 text-blue-200 text-sm">
                <Calendar className="w-4 h-4" />
                <span>We&apos;ll get back to you within 2 business hours</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;