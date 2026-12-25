import React, { useState, useEffect, useRef } from 'react';
import {
  Wrench,
  Cpu,
  FileText,
  Compass,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  DollarSign,
  Menu,
  X,
  Award,
  Layers,
  Sliders,
  Send,
  Building2,
  Zap,
  Target,
  Sun,
  Moon,
  ChevronDown
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviceType, setServiceType] = useState('drawing');
  const [projectScale, setProjectScale] = useState('mid');
  const [urgency, setUrgency] = useState('standard');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [animateBars, setAnimateBars] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Drawing & CAD Design',
    message: ''
  });

  const skillsRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServiceDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Trigger skill bar animation when scrolled into view using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateBars(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sections = ['services', 'estimator', 'portfolio', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
      if (window.scrollY < 300) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Estimator logic
  const calculateEstimate = () => {
    let baseRate = {
      drawing: { small: 2500, mid: 7500, large: 22000 },
      commissioning: { small: 4000, mid: 14000, large: 45000 },
      consultancy: { small: 3000, mid: 9500, large: 30000 }
    }[serviceType][projectScale];

    let multiplier = urgency === 'express' ? 1.35 : 1.0;
    const estMin = Math.round(baseRate * multiplier);
    const estMax = Math.round(baseRate * 1.3 * multiplier);

    let timelineWeeks = {
      small: '2 - 4 Weeks',
      mid: '6 - 12 Weeks',
      large: '3 - 8 Months'
    }[projectScale];

    return { estMin, estMax, timelineWeeks };
  };

  const estimate = calculateEstimate();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
  };

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen font-sans selection:bg-brass-500 selection:text-white transition-colors duration-500 ${
      isLight ? 'bg-slate-50 text-slate-900' : 'bg-industrial-950 text-slate-100'
    }`}>

      {/* Navbar */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-500 ${
        isLight ? 'bg-white/90 border-slate-200' : 'bg-industrial-950/90 border-industrial-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brass-500 to-amber-700 flex items-center justify-center shadow-lg shadow-brass-500/20 group-hover:scale-105 transition-transform">
              <span className="font-mono font-bold text-xl text-white tracking-wider">AT</span>
            </div>
            <div className="hidden sm:block">
              <span className={`font-bold text-base md:text-lg tracking-tight transition-colors whitespace-nowrap ${isLight ? 'text-slate-900' : 'text-white'}`}>Alexander Townbell</span>
              <span className="text-xs text-brass-500 font-mono tracking-wide uppercase block whitespace-nowrap">Principal Mechanical Engineer</span>
            </div>
          </a>

          {/* Desktop Nav using 2xl: breakpoint so smaller laptops use the mobile menu and never wrap */}
          <nav className="hidden 2xl:flex items-center gap-6 font-medium text-sm">
            <a
              href="#services"
              className={`transition-colors py-1 whitespace-nowrap ${activeSection === 'services' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-600 hover:text-brass-500' : 'text-slate-300 hover:text-brass-400'}`}
            >
              Services
            </a>
            <a
              href="#estimator"
              className={`transition-colors py-1 whitespace-nowrap ${activeSection === 'estimator' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-600 hover:text-brass-500' : 'text-slate-300 hover:text-brass-400'}`}
            >
              Project Estimator
            </a>
            <a
              href="#portfolio"
              className={`transition-colors py-1 whitespace-nowrap ${activeSection === 'portfolio' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-600 hover:text-brass-500' : 'text-slate-300 hover:text-brass-400'}`}
            >
              Case Studies
            </a>
            <a
              href="#about"
              className={`transition-colors py-1 whitespace-nowrap ${activeSection === 'about' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-600 hover:text-brass-500' : 'text-slate-300 hover:text-brass-400'}`}
            >
              About
            </a>
            <a
              href="#contact"
              className={`transition-colors py-1 whitespace-nowrap ${activeSection === 'contact' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-600 hover:text-brass-500' : 'text-slate-300 hover:text-brass-400'}`}
            >
              Contact
            </a>
          </nav>

          <div className="hidden 2xl:flex items-center gap-3 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              aria-label="Toggle Theme"
              className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center ${
                isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200 shadow-sm'
                  : 'bg-industrial-900 border-industrial-700 text-amber-400 hover:bg-industrial-800 shadow-md'
              }`}
            >
              <div className="relative w-5 h-5 overflow-hidden">
                <Sun size={20} className={`absolute inset-0 transition-transform duration-500 ${isLight ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'}`} />
                <Moon size={20} className={`absolute inset-0 transition-transform duration-500 ${isLight ? '-rotate-90 opacity-0' : 'rotate-0 opacity-100'}`} />
              </div>
            </button>

            <a href="#contact" className="px-4 py-2.5 rounded-lg bg-brass-500 hover:bg-brass-600 text-white font-semibold text-sm shadow-md shadow-brass-500/20 transition-all hover:shadow-lg hover:shadow-brass-500/30 whitespace-nowrap">
              Book Consultation
            </a>
          </div>

          <div className="flex 2xl:hidden items-center gap-3 shrink-0">
            <button
              onClick={() => setTheme(isLight ? 'dark' : 'light')}
              aria-label="Toggle Theme"
              className={`p-2 rounded-lg border transition-all ${
                isLight ? 'bg-slate-100 border-slate-300 text-slate-700' : 'bg-industrial-900 border-industrial-700 text-amber-400'
              }`}
            >
              {isLight ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${isLight ? 'text-slate-700' : 'text-slate-300'}`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Nav */}
        {mobileMenuOpen && (
          <div className={`2xl:hidden border-b px-4 pt-3 pb-6 space-y-3 transition-colors shadow-xl ${
            isLight ? 'bg-white border-slate-200' : 'bg-industrial-900 border-industrial-800'
          }`}>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${activeSection === 'services' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-700' : 'text-slate-200'}`}>Services</a>
            <a href="#estimator" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${activeSection === 'estimator' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-700' : 'text-slate-200'}`}>Project Estimator</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${activeSection === 'portfolio' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-700' : 'text-slate-200'}`}>Case Studies</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${activeSection === 'about' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-700' : 'text-slate-200'}`}>About</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${activeSection === 'contact' ? 'text-brass-500 font-semibold' : isLight ? 'text-slate-700' : 'text-slate-200'}`}>Contact</a>
            <div className="pt-2">
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block w-full text-center py-3 rounded-lg bg-brass-500 text-white font-semibold">
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className={`relative pt-20 pb-28 overflow-hidden border-b transition-colors duration-500 ${
        isLight ? 'border-slate-200 bg-gradient-to-b from-slate-50 via-white to-slate-50' : 'border-industrial-800/60 bg-gradient-to-b from-industrial-950 via-industrial-900 to-industrial-950'
      }`}>
        <div className={`absolute inset-0 opacity-10 pointer-events-none ${isLight ? 'bg-[radial-gradient(#b45309_1px,transparent_1px)]' : 'bg-[radial-gradient(#d97706_1px,transparent_1px)]'} [background-size:16px_16px]`}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brass-500/10 border border-brass-500/30 text-brass-600 dark:text-brass-400 text-xs font-mono font-medium tracking-wide uppercase">
                <ShieldCheck size={14} className="text-brass-500" /> US-Based PE • ASME, ASTM & ISO Compliant • Contract Basis
              </div>

              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Rigorous Mechanical Engineering & <span className="text-transparent bg-clip-text bg-gradient-to-r from-brass-600 to-amber-600 dark:from-brass-400 dark:to-amber-600">Contract Consultancy</span>
              </h1>

              <p className={`text-lg max-w-2xl leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                Precision mechanical design drawings, flawless industrial commissioning, and high-stakes technical consultancy for manufacturing, energy, and robotics enterprises nationwide.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a href="#estimator" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brass-500 hover:bg-brass-600 text-white font-bold text-base shadow-xl shadow-brass-500/20 transition-all hover:translate-y-[-2px]">
                  Calculate Project Cost <ArrowRight size={18} />
                </a>
                <a href="#contact" className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base border transition-all ${
                  isLight ? 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100 shadow-sm' : 'bg-industrial-800 border-industrial-700 text-slate-200 hover:bg-industrial-700'
                }`}>
                  Schedule Direct Call
                </a>
              </div>

              <div className={`grid grid-cols-3 gap-6 pt-8 border-t ${isLight ? 'border-slate-200' : 'border-industrial-800/80'}`}>
                <div>
                  <div className={`text-3xl font-extrabold font-mono ${isLight ? 'text-slate-900' : 'text-white'}`}>18+</div>
                  <div className={`text-xs uppercase tracking-wider mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Years Experience</div>
                </div>
                <div>
                  <div className={`text-3xl font-extrabold font-mono ${isLight ? 'text-slate-900' : 'text-white'}`}>150+</div>
                  <div className={`text-xs uppercase tracking-wider mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Projects Commissioned</div>
                </div>
                <div>
                  <div className={`text-3xl font-extrabold font-mono ${isLight ? 'text-slate-900' : 'text-white'}`}>100%</div>
                  <div className={`text-xs uppercase tracking-wider mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>US Compliance Rate</div>
                </div>
              </div>
            </div>

            {/* Engineer Profile Card & Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brass-500 to-amber-600 opacity-30 blur-lg"></div>
                <div className={`relative rounded-2xl border p-6 shadow-2xl overflow-hidden transition-colors ${
                  isLight ? 'bg-white border-slate-200 shadow-slate-200' : 'bg-industrial-900 border-industrial-700/80'
                }`}>
                  <div className={`absolute top-4 right-4 backdrop-blur border px-3 py-1 rounded-full text-xs font-mono ${
                    isLight ? 'bg-slate-100 border-slate-200 text-brass-600' : 'bg-industrial-950/80 border-industrial-700 text-brass-400'
                  }`}>
                    Principal PE
                  </div>

                  <div className={`aspect-[4/5] w-full rounded-xl overflow-hidden mb-5 relative group ${isLight ? 'bg-slate-200' : 'bg-industrial-950'}`}>
                    <img
                      src="https://hips.hearstapps.com/hmg-prod/images/alexander-skarsg-c3-a5rd-attends-the-uk-premiere-of-lee-at-the-news-photo-1729091686.jpg"
                      alt="Alexander Townbell - Mechanical Engineer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter contrast-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-950 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white font-bold text-lg">Alexander Townbell, P.E.</div>
                      <div className="text-brass-400 text-xs font-mono">Contract Mechanical Consultant • US Base</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className={`flex items-center justify-between text-xs border-b pb-2 ${isLight ? 'border-slate-100 text-slate-500' : 'border-industrial-800 text-slate-400'}`}>
                      <span>Primary Specialization</span>
                      <span className={`font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>CAD, Commissioning & FEA</span>
                    </div>
                    <div className={`flex items-center justify-between text-xs border-b pb-2 ${isLight ? 'border-slate-100 text-slate-500' : 'border-industrial-800 text-slate-400'}`}>
                      <span>Base Location</span>
                      <span className={`font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>Houston, TX (Serving USA)</span>
                    </div>
                    <div className={`flex items-center justify-between text-xs pb-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                      <span>Contract Availability</span>
                      <span className="text-emerald-500 font-medium flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Available Q1/Q2
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-24 transition-colors ${isLight ? 'bg-slate-50' : 'bg-industrial-950'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-brass-500">Core Expertise</h2>
            <h3 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Contract Engineering Services</h3>
            <p className={`text-base ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Deployed on a flexible contract basis to accelerate your engineering lifecycle, from initial blueprints to final operational sign-off.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Service 1 */}
            <div className={`rounded-2xl border p-8 transition-all duration-300 group hover:-translate-y-1 ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:border-brass-500/50 hover:shadow-md' : 'bg-industrial-900 border-industrial-800 hover:border-brass-500/50'
            }`}>
              <div className="w-14 h-14 rounded-xl bg-brass-500/10 border border-brass-500/20 flex items-center justify-center text-brass-500 mb-6 group-hover:bg-brass-500 group-hover:text-white transition-all">
                <FileText size={28} />
              </div>
              <h4 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Drawing & CAD Design</h4>
              <p className={`text-sm leading-relaxed mb-6 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                Precise 3D parametric modeling, GD&T documentation, fabrication blueprints, assembly schematics, and patent illustrations using SolidWorks, AutoCAD, and Creo.
              </p>
              <ul className={`space-y-2 text-xs font-mono ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> ASME Y14.5 Standard Tolerancing</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> Sheet Metal & Weldment Details</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> DFM & DFA Optimized Blueprints</li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className={`rounded-2xl border p-8 transition-all duration-300 group hover:-translate-y-1 ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:border-brass-500/50 hover:shadow-md' : 'bg-industrial-900 border-industrial-800 hover:border-brass-500/50'
            }`}>
              <div className="w-14 h-14 rounded-xl bg-brass-500/10 border border-brass-500/20 flex items-center justify-center text-brass-500 mb-6 group-hover:bg-brass-500 group-hover:text-white transition-all">
                <Wrench size={28} />
              </div>
              <h4 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Plant & System Commissioning</h4>
              <p className={`text-sm leading-relaxed mb-6 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                Rigorous Site Acceptance Testing (SAT), Factory Acceptance Testing (FAT), hydraulic & pneumatic loop validation, thermal loop balancing, and startup certification.
              </p>
              <ul className={`space-y-2 text-xs font-mono ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> End-to-End Operational Validation</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> Safety Interlock & OSHA Compliance</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> Complete Commissioning Protocols</li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className={`rounded-2xl border p-8 transition-all duration-300 group hover:-translate-y-1 ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:border-brass-500/50 hover:shadow-md' : 'bg-industrial-900 border-industrial-800 hover:border-brass-500/50'
            }`}>
              <div className="w-14 h-14 rounded-xl bg-brass-500/10 border border-brass-500/20 flex items-center justify-center text-brass-500 mb-6 group-hover:bg-brass-500 group-hover:text-white transition-all">
                <Cpu size={28} />
              </div>
              <h4 className={`text-xl font-bold mb-3 ${isLight ? 'text-slate-900' : 'text-white'}`}>Engineering Consultancy</h4>
              <p className={`text-sm leading-relaxed mb-6 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                Expert finite element analysis (FEA), computational fluid dynamics (CFD), structural integrity audits, failure root-cause analysis, and energy efficiency optimization.
              </p>
              <ul className={`space-y-2 text-xs font-mono ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> FEA Stress & Thermal Simulation</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> Root Cause Failure Investigation</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-brass-500" /> Expert Witness & Peer Review</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Project Estimator */}
      <section id="estimator" className={`py-24 border-y transition-colors ${
        isLight ? 'bg-slate-100/60 border-slate-200' : 'bg-industrial-900/60 border-industrial-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-brass-500">Interactive Calculator</h2>
            <h3 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Contract Project Estimator</h3>
            <p className={`text-base ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              Configure your project parameters below to receive an instant timeline and budget estimate for Alexander Townbell's contract services.
            </p>
          </div>

          <div className={`grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 border rounded-2xl p-6 sm:p-10 shadow-2xl transition-colors ${
            isLight ? 'bg-white border-slate-200 shadow-slate-200/50' : 'bg-industrial-900 border-industrial-700/80'
          }`}>

            <div className="xl:col-span-7 space-y-8">

              {/* Service Selection */}
              <div>
                <label className={`block text-sm font-semibold mb-3 ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>1. Select Primary Service</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'drawing', label: 'Drawing & CAD', icon: FileText },
                    { id: 'commissioning', label: 'Commissioning', icon: Wrench },
                    { id: 'consultancy', label: 'Consultancy', icon: Cpu }
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setServiceType(s.id)}
                        className={`p-4 rounded-xl border text-left transition-all flex sm:flex-col items-center sm:items-start justify-between sm:justify-between gap-3 ${
                          serviceType === s.id
                            ? 'bg-brass-500/10 border-brass-500 text-brass-600 dark:text-white shadow-lg shadow-brass-500/10'
                            : isLight
                              ? 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                              : 'bg-industrial-950 border-industrial-800 text-slate-400 hover:border-industrial-700'
                        }`}
                      >
                        <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                          <Icon size={22} className={serviceType === s.id ? 'text-brass-500 shrink-0' : isLight ? 'text-slate-400 shrink-0' : 'text-slate-500 shrink-0'} />
                          <span className={`font-semibold text-sm ${serviceType === s.id && isLight ? 'text-slate-900' : ''}`}>{s.label}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Scale */}
              <div>
                <label className={`block text-sm font-semibold mb-3 ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>2. Project Scope & Complexity</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'small', label: 'Small Component / Startup', desc: 'Single assembly or quick audit' },
                    { id: 'mid', label: 'Mid-Scale System', desc: 'Complete sub-system or line' },
                    { id: 'large', label: 'Large Industrial Facility', desc: 'Full plant or multi-system' }
                  ].map((scale) => (
                    <button
                      key={scale.id}
                      type="button"
                      onClick={() => setProjectScale(scale.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        projectScale === scale.id
                          ? 'bg-brass-500/10 border-brass-500 text-brass-600 dark:text-white shadow-lg shadow-brass-500/10'
                          : isLight
                            ? 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                            : 'bg-industrial-950 border-industrial-800 text-slate-400 hover:border-industrial-700'
                      }`}
                    >
                      <div className={`font-semibold text-sm mb-1 ${projectScale === scale.id && isLight ? 'text-slate-900' : ''}`}>{scale.label}</div>
                      <div className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>{scale.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label className={`block text-sm font-semibold mb-3 ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>3. Timeline Urgency</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'standard', label: 'Standard Schedule', desc: 'Normal allocation & queuing' },
                    { id: 'express', label: 'Priority / Express', desc: 'Immediate resource dedication (+35%)' }
                  ].map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setUrgency(u.id)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        urgency === u.id
                          ? 'bg-brass-500/10 border-brass-500 text-brass-600 dark:text-white shadow-lg shadow-brass-500/10'
                          : isLight
                            ? 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                            : 'bg-industrial-950 border-industrial-800 text-slate-400 hover:border-industrial-700'
                      }`}
                    >
                      <div className={`font-semibold text-sm mb-1 ${urgency === u.id && isLight ? 'text-slate-900' : ''}`}>{u.label}</div>
                      <div className="text-xs text-slate-500">{u.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Estimator Results Box */}
            <div className={`xl:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-colors ${
              isLight ? 'bg-slate-50 border-slate-200' : 'bg-industrial-950 border-industrial-800'
            }`}>
              <div className="space-y-6">
                <div className={`flex items-center justify-between border-b pb-4 ${isLight ? 'border-slate-200' : 'border-industrial-800'}`}>
                  <span className={`text-xs font-mono uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Estimated Budget Range</span>
                  <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">USD Contract</span>
                </div>

                <div className="space-y-2">
                  <div className={`text-2xl sm:text-3xl font-extrabold font-mono ${isLight ? 'text-slate-900' : 'text-white'}`}>
                    ${estimate.estMin.toLocaleString()} - ${estimate.estMax.toLocaleString()}
                  </div>
                  <p className={`text-xs leading-relaxed ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Estimated fixed-fee or retainer contract value based on US engineering standards.</p>
                </div>

                <div className={`space-y-5 pt-4 border-t ${isLight ? 'border-slate-200' : 'border-industrial-800'}`}>
                  <div className="flex flex-col gap-1 text-sm">
                    <span className={`flex items-center gap-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}><Clock size={16} className="text-brass-500" /> Estimated Timeline</span>
                    <span className={`font-mono font-semibold pl-6 text-base ${isLight ? 'text-slate-900' : 'text-white'}`}>{estimate.timelineWeeks}</span>
                  </div>
                  <div className="flex flex-col gap-1 text-sm">
                    <span className={`flex items-center gap-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}><MapPin size={16} className="text-brass-500" /> Execution Base</span>
                    <span className={`font-mono font-semibold pl-6 text-base ${isLight ? 'text-slate-900' : 'text-white'}`}>Remote / US On-Site Available</span>
                  </div>
                  <div className="flex flex-col gap-1 text-sm">
                    <span className={`flex items-center gap-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}><ShieldCheck size={16} className="text-brass-500" /> Deliverables</span>
                    <span className={`font-mono font-semibold pl-6 text-base ${isLight ? 'text-slate-900' : 'text-white'}`}>Stamped P.E. Packages</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="#contact"
                  className="w-full py-4 rounded-xl bg-brass-500 hover:bg-brass-600 text-white font-bold text-center block shadow-lg shadow-brass-500/20 transition-all hover:shadow-xl"
                >
                  Inquire For This Scope
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Case Studies / Portfolio */}
      <section id="portfolio" className={`py-24 transition-colors ${isLight ? 'bg-slate-50' : 'bg-industrial-950'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-mono uppercase tracking-widest text-brass-500">Track Record</h2>
            <h3 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>Recent Engineering Case Studies</h3>
            <p className={`text-base ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              A sample of complex mechanical systems successfully drawn, commissioned, and consulted on behalf of US industrial clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Project 1 */}
            <div className={`rounded-2xl border overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-brass-500/70 hover:shadow-2xl ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-slate-200' : 'bg-industrial-900 border-industrial-800 hover:shadow-brass-500/20'
            }`}>
              <div className={`h-48 relative overflow-hidden flex items-center justify-center ${isLight ? 'bg-slate-200' : 'bg-industrial-800'}`}>
                <div className={`absolute inset-0 bg-gradient-to-tr group-hover:scale-110 transition-transform duration-700 ${
                  isLight ? 'from-slate-300 via-slate-100 to-amber-100/40' : 'from-industrial-950 via-industrial-900 to-amber-950/40'
                }`}></div>
                <div className="relative text-center p-6 transition-transform duration-500 group-hover:scale-105">
                  <span className="text-xs font-mono text-brass-500 uppercase tracking-widest block mb-1">Commissioning Lead</span>
                  <h4 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Automated Robotics Assembly Line</h4>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  Directed end-to-end SAT/FAT and safety interlock validation for a Tier-1 automotive robotics cell in Michigan. Achieved zero punch-list items at handover.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>FAT / SAT</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>Pneumatics</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>OSHA Safety</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className={`rounded-2xl border overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-brass-500/70 hover:shadow-2xl ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-slate-200' : 'bg-industrial-900 border-industrial-800 hover:shadow-brass-500/20'
            }`}>
              <div className={`h-48 relative overflow-hidden flex items-center justify-center ${isLight ? 'bg-slate-200' : 'bg-industrial-800'}`}>
                <div className={`absolute inset-0 bg-gradient-to-tr group-hover:scale-110 transition-transform duration-700 ${
                  isLight ? 'from-slate-300 via-slate-100 to-amber-100/40' : 'from-industrial-950 via-industrial-900 to-amber-950/40'
                }`}></div>
                <div className="relative text-center p-6 transition-transform duration-500 group-hover:scale-105">
                  <span className="text-xs font-mono text-brass-500 uppercase tracking-widest block mb-1">CAD & GD&T Design</span>
                  <h4 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>High-Pressure Cryogenic Piping Network</h4>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  Created complete 3D parametric models and ASME B31.3 compliant fabrication drawings for a specialty chemical plant in Texas.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>SolidWorks</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>ASME B31.3</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>FEA Stress</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className={`rounded-2xl border overflow-hidden group transition-all duration-500 hover:-translate-y-2 hover:border-brass-500/70 hover:shadow-2xl ${
              isLight ? 'bg-white border-slate-200 shadow-sm hover:shadow-slate-200' : 'bg-industrial-900 border-industrial-800 hover:shadow-brass-500/20'
            }`}>
              <div className={`h-48 relative overflow-hidden flex items-center justify-center ${isLight ? 'bg-slate-200' : 'bg-industrial-800'}`}>
                <div className={`absolute inset-0 bg-gradient-to-tr group-hover:scale-110 transition-transform duration-700 ${
                  isLight ? 'from-slate-300 via-slate-100 to-amber-100/40' : 'from-industrial-950 via-industrial-900 to-amber-950/40'
                }`}></div>
                <div className="relative text-center p-6 transition-transform duration-500 group-hover:scale-105">
                  <span className="text-xs font-mono text-brass-500 uppercase tracking-widest block mb-1">Consultancy & Audit</span>
                  <h4 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Manufacturing Plant Energy & HVAC Optimization</h4>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <p className={`text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                  Conducted comprehensive thermal imaging and airflow CFD simulations, resulting in a 24% reduction in facility HVAC energy consumption.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>CFD Thermal</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>Energy Audit</span>
                  <span className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${isLight ? 'bg-slate-100 text-slate-700 group-hover:bg-brass-500/10 group-hover:text-brass-600' : 'bg-industrial-950 text-slate-300 group-hover:bg-brass-500/20 group-hover:text-brass-300'}`}>HVAC Design</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section with Animated Expertise Bars */}
      <section id="about" className={`py-24 border-y transition-colors ${
        isLight ? 'bg-slate-100/60 border-slate-200' : 'bg-industrial-900/60 border-industrial-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brass-500/10 border border-brass-500/30 text-brass-600 dark:text-brass-400 text-xs font-mono font-medium">
                Professional Background
              </div>
              <h2 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Uncompromising Engineering Rigor for US Industry
              </h2>
              <p className={`leading-relaxed text-base ${isLight ? 'text-slate-700' : 'text-slate-300'}`}>
                I am <strong className={isLight ? 'text-slate-900' : 'text-white'}>Alexander Townbell</strong>, a U.S.-based Principal Mechanical Engineer specializing in contract deliverables that demand absolute precision. Over my 18-year career, I have partnered with aerospace contractors, heavy machinery fabricators, and automated production facilities to solve complex technical hurdles.
              </p>
              <p className={`leading-relaxed text-sm ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                Whether you need precise CAD drawings ready for CNC fabrication, an experienced commissioning lead to validate a multimillion-dollar production line, or high-level consultancy on structural and thermal failure modes, I deliver actionable results on strict contract timelines.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className={`p-4 rounded-xl border transition-colors ${
                  isLight ? 'bg-white border-slate-200 hover:border-brass-500/40' : 'bg-industrial-950 border-industrial-800 hover:border-brass-500/40'
                }`}>
                  <div className="text-brass-500 font-mono font-bold text-lg mb-1">P.E. Certified</div>
                  <div className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Licensed Professional Engineer across multiple US jurisdictions.</div>
                </div>
                <div className={`p-4 rounded-xl border transition-colors ${
                  isLight ? 'bg-white border-slate-200 hover:border-brass-500/40' : 'bg-industrial-950 border-industrial-800 hover:border-brass-500/40'
                }`}>
                  <div className="text-brass-500 font-mono font-bold text-lg mb-1">Turnkey Delivery</div>
                  <div className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>From concept sketch to final on-site operational sign-off.</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6" ref={skillsRef}>
              <div className={`rounded-2xl border p-8 space-y-6 shadow-xl group transition-colors ${
                isLight ? 'bg-white border-slate-200 shadow-slate-200/50' : 'bg-industrial-900 border-industrial-700/80'
              }`}>
                <h3 className={`text-xl font-bold border-b pb-4 flex items-center justify-between ${
                  isLight ? 'text-slate-900 border-slate-200' : 'text-white border-industrial-800'
                }`}>
                  <span>Core Standards & Tools</span>
                  <span className="text-xs font-mono text-brass-500 animate-pulse">● Live Proficiency</span>
                </h3>

                <div className="space-y-5">
                  <div>
                    <div className={`flex justify-between text-xs font-mono mb-2 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      <span>SolidWorks / AutoCAD / Creo (CAD & GD&T)</span>
                      <span className="text-brass-500 font-bold">99%</span>
                    </div>
                    <div className={`w-full h-3 rounded-full overflow-hidden p-0.5 border relative ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-industrial-950 border-industrial-800'}`}>
                      <div className={`bg-gradient-to-r from-brass-600 via-amber-500 to-yellow-400 h-full rounded-full transition-all duration-[2500ms] ease-out shadow-sm shadow-amber-500/30 relative overflow-hidden ${animateBars ? 'w-[99%]' : 'w-0'}`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`flex justify-between text-xs font-mono mb-2 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      <span>Plant Commissioning & FAT/SAT Validation</span>
                      <span className="text-brass-500 font-bold">95%</span>
                    </div>
                    <div className={`w-full h-3 rounded-full overflow-hidden p-0.5 border relative ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-industrial-950 border-industrial-800'}`}>
                      <div className={`bg-gradient-to-r from-brass-600 via-amber-500 to-yellow-400 h-full rounded-full transition-all duration-[2500ms] ease-out shadow-sm shadow-amber-500/30 relative overflow-hidden ${animateBars ? 'w-[95%]' : 'w-0'}`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`flex justify-between text-xs font-mono mb-2 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      <span>FEA / CFD Thermal & Stress Simulation</span>
                      <span className="text-brass-500 font-bold">92%</span>
                    </div>
                    <div className={`w-full h-3 rounded-full overflow-hidden p-0.5 border relative ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-industrial-950 border-industrial-800'}`}>
                      <div className={`bg-gradient-to-r from-brass-600 via-amber-500 to-yellow-400 h-full rounded-full transition-all duration-[2500ms] ease-out shadow-sm shadow-amber-500/30 relative overflow-hidden ${animateBars ? 'w-[92%]' : 'w-0'}`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`flex justify-between text-xs font-mono mb-2 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      <span>ASME, ASTM, OSHA & EPA Compliance</span>
                      <span className="text-brass-500 font-bold">98%</span>
                    </div>
                    <div className={`w-full h-3 rounded-full overflow-hidden p-0.5 border relative ${isLight ? 'bg-slate-100 border-slate-200' : 'bg-industrial-950 border-industrial-800'}`}>
                      <div className={`bg-gradient-to-r from-brass-600 via-amber-500 to-yellow-400 h-full rounded-full transition-all duration-[2500ms] ease-out shadow-sm shadow-amber-500/30 relative overflow-hidden ${animateBars ? 'w-[98%]' : 'w-0'}`}>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" className={`py-24 transition-colors ${isLight ? 'bg-slate-50' : 'bg-industrial-950'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brass-500/10 border border-brass-500/30 text-brass-600 dark:text-brass-400 text-xs font-mono font-medium">
                Get In Touch
              </div>
              <h2 className={`text-3xl sm:text-4xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                Initiate a Contract Engagement
              </h2>
              <p className={`text-base leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
                Ready to bring rigorous mechanical engineering expertise to your next project? Fill out the form or reach out directly via email or phone.
              </p>

              <div className="space-y-4 pt-4">
                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                  isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-industrial-900 border-industrial-800'
                }`}>
                  <div className="w-12 h-12 rounded-lg bg-brass-500/10 flex items-center justify-center text-brass-500">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className={`text-xs uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Direct Email</div>
                    <div className={`font-mono text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>alexander.townbell@engineering-us.com</div>
                  </div>
                </div>

                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                  isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-industrial-900 border-industrial-800'
                }`}>
                  <div className="w-12 h-12 rounded-lg bg-brass-500/10 flex items-center justify-center text-brass-500">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className={`text-xs uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Direct Phone / Office</div>
                    <div className={`font-mono text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>+1 (832) 555-0198 (Houston, TX)</div>
                  </div>
                </div>

                <div className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                  isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-industrial-900 border-industrial-800'
                }`}>
                  <div className="w-12 h-12 rounded-lg bg-brass-500/10 flex items-center justify-center text-brass-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className={`text-xs uppercase tracking-wider ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>Jurisdiction</div>
                    <div className={`font-mono text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>United States Nationwide (Remote & On-Site)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className={`rounded-2xl border p-8 shadow-2xl transition-colors ${
                isLight ? 'bg-white border-slate-200 shadow-slate-200/50' : 'bg-industrial-900 border-industrial-700/80'
              }`}>
                {formSubmitted ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className={`text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>Consultation Request Received</h3>
                    <p className={`max-w-md mx-auto text-sm ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                      Thank you, <strong className={isLight ? 'text-slate-900' : 'text-white'}>{formData.name}</strong>. Alexander Townbell has received your project inquiry and will respond within 24 business hours.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className={`mt-6 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                        isLight ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200' : 'bg-industrial-800 border-industrial-700 text-slate-200 hover:bg-industrial-700'
                      }`}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <h3 className={`text-xl font-bold border-b pb-4 ${isLight ? 'text-slate-900 border-slate-200' : 'text-white border-industrial-800'}`}>Project Inquiry Form</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className={`block text-xs font-mono uppercase mb-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Your Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="John Doe"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brass-500 transition-colors ${
                            isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-industrial-950 border-industrial-800 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs font-mono uppercase mb-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          placeholder="john@company.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brass-500 transition-colors ${
                            isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-industrial-950 border-industrial-800 text-white'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className={`block text-xs font-mono uppercase mb-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Company / Organization</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({...formData, company: e.target.value})}
                          placeholder="Acme Industrial Corp"
                          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-brass-500 transition-colors ${
                            isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-industrial-950 border-industrial-800 text-white'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-xs font-mono uppercase mb-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Service Required</label>

                        {/* Custom Styled Dropdown to replace native select */}
                        <div className="relative" ref={dropdownRef}>
                          <button
                            type="button"
                            onClick={() => setServiceDropdownOpen(!serviceDropdownOpen)}
                            className={`w-full px-4 py-3 rounded-xl border text-sm text-left flex items-center justify-between focus:outline-none focus:border-brass-500 transition-colors ${
                              isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-industrial-950 border-industrial-800 text-white'
                            }`}
                          >
                            <span>{formData.service}</span>
                            <ChevronDown size={16} className={`transition-transform duration-300 ${serviceDropdownOpen ? 'rotate-180 text-brass-500' : 'text-slate-400'}`} />
                          </button>

                          {serviceDropdownOpen && (
                            <div className={`absolute z-30 mt-2 w-full rounded-xl border shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ${
                              isLight ? 'bg-white border-slate-200 shadow-slate-200' : 'bg-industrial-900 border-industrial-700 shadow-black/50'
                            }`}>
                              {[
                                'Drawing & CAD Design',
                                'Plant & System Commissioning',
                                'Engineering Consultancy',
                                'Full Turnkey Package'
                              ].map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setFormData({...formData, service: opt});
                                    setServiceDropdownOpen(false);
                                  }}
                                  className={`w-full px-4 py-3 text-left text-sm transition-colors flex items-center justify-between ${
                                    formData.service === opt
                                      ? 'bg-brass-500/20 text-brass-500 font-semibold'
                                      : isLight
                                        ? 'text-slate-700 hover:bg-slate-100'
                                        : 'text-slate-200 hover:bg-industrial-800 hover:text-white'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  {formData.service === opt && <CheckCircle2 size={16} className="text-brass-500" />}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                      </div>
                    </div>

                    <div>
                      <label className={`block text-xs font-mono uppercase mb-2 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Project Scope & Details</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        placeholder="Describe your mechanical project requirements, timeline, and deliverables..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm resize-none focus:outline-none focus:border-brass-500 transition-colors ${
                          isLight ? 'bg-slate-50 border-slate-200 text-slate-900' : 'bg-industrial-950 border-industrial-800 text-white'
                        }`}
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-brass-500 hover:bg-brass-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-brass-500/20 transition-all hover:shadow-xl"
                    >
                      <Send size={18} /> Send Project Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-12 text-sm transition-colors ${
        isLight ? 'bg-white border-slate-200 text-slate-600' : 'bg-industrial-950 border-industrial-800 text-slate-400'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brass-500 flex items-center justify-center text-white font-mono font-bold text-sm shadow-md shadow-brass-500/30">
              AT
            </div>
            <span className={`font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>Alexander Townbell, P.E.</span>
          </div>

          <div className={`text-center sm:text-right text-xs ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>
            <p>© {new Date().getFullYear()} Alexander Townbell Engineering LLC. All rights reserved.</p>
            <p className="mt-1">US-Based Principal Mechanical Engineering Consultancy & Contract Services.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
