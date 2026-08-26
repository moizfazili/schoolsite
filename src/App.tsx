import React, { useState, useEffect } from 'react';
import {
  Phone, Mail, MapPin, ChevronRight, Menu, X, Calendar, Search, User, 
  GraduationCap, BookOpen, Trophy, Compass, ShieldCheck, Bus, Award, 
  Sparkles, ArrowRight, CheckCircle2, Heart, Download, Filter, Eye,
  LayoutDashboard, FileText, Bell, LogOut, Lock, ExternalLink, HelpCircle,
  Play, Users, Star, Layers, ChevronDown, Check, AlertCircle, Plus, Trash2
} from 'lucide-react';

// --- REAL SCHOOL & COMPREHENSIVE CONFIGURATION ---
const SCHOOL_CONFIG = {
  name: "Cambridge International School",
  location: "Purkhoo Camp, Domana, Jammu, J&K – 181206",
  phones: ["9906304800", "9419704800"],
  email: "cisjammu2018@gmail.com",
  officialWebsite: "https://www.cambridgejammu.in/",
  tagline: "Inspiring Minds. Building Character. Shaping Futures.",
  subTagline: "At Cambridge International School, we nurture curious learners, confident thinkers, and responsible global citizens through experiential learning, innovation, and strong community values.",
  principalName: "Pooja Chib",
  principalDesignation: "Principal, Cambridge International School Jammu"
};

// --- AUTHENTIC & ACCESSIBLE ASSET PATHS (WITH FALLBACKS) ---
const SCHOOL_IMAGES = {
  logo: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=200&q=80",
  hero: [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1600&q=80"
  ],
  principal: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  facilities: {
    smartClass: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    labs: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
    library: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    sports: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
    auditorium: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80",
    transport: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80"
  },
  gallery: [
    { id: 1, title: "Annual Sports Day Competition", category: "Sports", src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "Robotics & Innovation Lab", category: "Academics", src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "Cultural Music & Dance Showcase", category: "Arts", src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80" },
    { id: 4, title: "Inter-House Athletics Meet", category: "Sports", src: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=800&q=80" },
    { id: 5, title: "Interactive Science Exhibition", category: "Academics", src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80" },
    { id: 6, title: "Campus Environment Drive", category: "Events", src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" }
  ]
};

// --- MOCK DATABASE AND INITIAL DATA ---
const INITIAL_NEWS = [
  { id: 1, title: "Excellence in CBSE Board Examination Results", date: "Aug 15, 2026", category: "Academics", summary: "Students at Cambridge International School, Jammu secure top ranks in regional CBSE evaluations.", details: "Our students have once again demonstrated exceptional academic standards in the latest examinations. Management and faculty congratulate all top achievers and parents." },
  { id: 2, title: "Inter-School STEM & Robotics Championship 2026", date: "Aug 10, 2026", category: "Events", summary: "Young innovators achieve 1st position in regional automated design and coding challenge.", details: "The CIS Innovation Club showcased advanced automation projects, securing top honors among 25 participating schools across the Jammu region." },
  { id: 3, title: "Annual Cultural Fest 'Tarang' Announced", date: "Jul 28, 2026", category: "Activities", summary: "A celebration of performing arts, heritage, and creative expression coming this autumn.", details: "Auditions for music, theatrical performances, and traditional art installations will begin next week across Middle and Senior divisions." }
];

const INITIAL_EVENTS = [
  { id: 1, title: "Parent-Teacher Interaction (PTI)", date: "2026-09-05", category: "Academic", time: "09:00 AM - 01:30 PM", location: "Main Auditorium" },
  { id: 2, title: "Annual Inter-House Football Tournament", date: "2026-09-12", category: "Sports", time: "08:30 AM - 02:00 PM", location: "Sports Complex Ground" },
  { id: 3, title: "Science & Technology Fair 2026", date: "2026-09-20", category: "Academic", time: "10:00 AM - 03:00 PM", location: "Exhibition Hall" },
  { id: 4, title: "Admissions Open House & Campus Tour", date: "2026-10-02", category: "Admissions", time: "10:00 AM - 01:00 PM", location: "Administrative Block" }
];

// --- MAIN APPLICATION COMPONENT ---
export default function CambridgeSchoolApp() {
  const [currentRoute, setCurrentRoute] = useState<string>('home');
  const [announcementDismissed, setAnnouncementDismissed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persistent Storage State
  const [enquiries, setEnquiries] = useState<any[]>(() => {
    const saved = localStorage.getItem('cis_enquiries');
    return saved ? JSON.parse(saved) : [
      { id: "ENQ-9081", parentName: "Rajesh Kumar", childName: "Aarav Kumar", grade: "Grade 5", phone: "9876543210", date: "2026-08-20", status: "New" }
    ];
  });

  const [news, setNews] = useState<any[]>(() => {
    const saved = localStorage.getItem('cis_news');
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });

  const [events, setEvents] = useState<any[]>(() => {
    const saved = localStorage.getItem('cis_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  useEffect(() => {
    localStorage.setItem('cis_enquiries', JSON.stringify(enquiries));
  }, [enquiries]);

  useEffect(() => {
    localStorage.setItem('cis_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('cis_events', JSON.stringify(events));
  }, [events]);

  const navigateTo = (route: string) => {
    setCurrentRoute(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-navy-900 selection:text-white">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      {!announcementDismissed && (
        <div className="bg-amber-400 text-navy-950 px-4 py-2 text-xs md:text-sm font-semibold flex items-center justify-between border-b border-amber-500/20 transition-all">
          <div className="flex items-center space-x-2 container mx-auto justify-center">
            <span className="bg-navy-950 text-amber-400 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full">Notice</span>
            <span>Admissions Open for Session 2026–27 | Nursery to Grade 10</span>
            <button onClick={() => navigateTo('admissions-enquiry')} className="underline hover:text-navy-900 ml-2 font-bold">
              Enquire Online &rarr;
            </button>
          </div>
          <button onClick={() => setAnnouncementDismissed(true)} className="p-1 hover:bg-amber-500/20 rounded-full" aria-label="Dismiss">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. STICKY HEADER & NAV BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100">
        {/* Desktop Utility Bar */}
        <div className="hidden lg:block bg-navy-950 text-slate-300 text-xs py-1.5 border-b border-navy-900">
          <div className="container mx-auto px-6 flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <span className="flex items-center text-amber-400 font-medium">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Admissions Open 2026–27
              </span>
              <a href={`tel:${SCHOOL_CONFIG.phones[0]}`} className="flex items-center hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5 mr-1.5 text-blue-400" /> {SCHOOL_CONFIG.phones[0]}
              </a>
              <a href={`mailto:${SCHOOL_CONFIG.email}`} className="flex items-center hover:text-white transition-colors">
                <Mail className="w-3.5 h-3.5 mr-1.5 text-blue-400" /> {SCHOOL_CONFIG.email}
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => navigateTo('parent-portal')} className="hover:text-white transition-colors flex items-center">
                <User className="w-3.5 h-3.5 mr-1" /> Parent Portal
              </button>
              <span className="text-slate-700">|</span>
              <button onClick={() => navigateTo('student-portal')} className="hover:text-white transition-colors flex items-center">
                <GraduationCap className="w-3.5 h-3.5 mr-1" /> Student Portal
              </button>
              <span className="text-slate-700">|</span>
              <button onClick={() => navigateTo('demo-admin')} className="hover:text-amber-400 transition-colors flex items-center text-slate-400">
                <Lock className="w-3.5 h-3.5 mr-1" /> Admin Login
              </button>
            </div>
          </div>
        </div>

        {/* Main Header Nav */}
        <div className="container mx-auto px-4 lg:px-6 py-3.5 flex items-center justify-between">
          {/* School Brand / Logo */}
          <div onClick={() => navigateTo('home')} className="flex items-center space-x-3 cursor-pointer group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-navy-950 rounded-xl flex items-center justify-center text-amber-400 font-bold text-xl shadow-md border border-navy-800">
              C
            </div>
            <div>
              <span className="block font-serif text-lg md:text-xl font-bold tracking-tight text-navy-950 group-hover:text-blue-900 transition-colors">
                Cambridge International School
              </span>
              <span className="block text-[11px] text-slate-500 font-medium tracking-wide uppercase">
                Purkhoo Camp, Domana, Jammu
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7 font-medium text-sm text-slate-700">
            <button onClick={() => navigateTo('home')} className={`hover:text-navy-950 ${currentRoute === 'home' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>Home</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-navy-950 ${currentRoute === 'about' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>About Us</button>
            <button onClick={() => navigateTo('academics')} className={`hover:text-navy-950 ${currentRoute === 'academics' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>Academics</button>
            <button onClick={() => navigateTo('admissions')} className={`hover:text-navy-950 ${currentRoute === 'admissions' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>Admissions</button>
            <button onClick={() => navigateTo('facilities')} className={`hover:text-navy-950 ${currentRoute === 'facilities' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>Campus & Facilities</button>
            <button onClick={() => navigateTo('news-events')} className={`hover:text-navy-950 ${currentRoute === 'news-events' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>News & Events</button>
            <button onClick={() => navigateTo('contact')} className={`hover:text-navy-950 ${currentRoute === 'contact' ? 'text-navy-950 font-bold border-b-2 border-amber-400 py-1' : ''}`}>Contact</button>
          </nav>

          {/* Desktop Action & Search */}
          <div className="hidden lg:flex items-center space-x-3">
            <button onClick={() => setSearchModalOpen(true)} className="p-2 text-slate-600 hover:text-navy-950 hover:bg-slate-100 rounded-full transition-colors" aria-label="Search">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => navigateTo('apply-online')} className="bg-amber-400 text-navy-950 font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg hover:bg-amber-500 shadow-sm transition-all transform hover:-translate-y-0.5">
              Apply Now
            </button>
            <button onClick={() => navigateTo('admissions-enquiry')} className="bg-navy-950 text-white font-medium text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg hover:bg-navy-900 shadow-sm transition-all">
              Book Visit
            </button>
          </div>

          {/* Mobile Menu Icon Toggle */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button onClick={() => setSearchModalOpen(true)} className="p-2 text-slate-700">
              <Search className="w-5 h-5" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-900 rounded-lg hover:bg-slate-100">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 shadow-xl animate-fadeIn">
            <div className="flex flex-col space-y-3 font-medium text-slate-800">
              <button onClick={() => navigateTo('home')} className="text-left py-2 border-b border-slate-100 text-navy-950 font-bold">Home</button>
              <button onClick={() => navigateTo('about')} className="text-left py-2 border-b border-slate-100">About School</button>
              <button onClick={() => navigateTo('academics')} className="text-left py-2 border-b border-slate-100">Academics & Curriculum</button>
              <button onClick={() => navigateTo('admissions')} className="text-left py-2 border-b border-slate-100">Admissions 2026–27</button>
              <button onClick={() => navigateTo('facilities')} className="text-left py-2 border-b border-slate-100">Campus Facilities</button>
              <button onClick={() => navigateTo('news-events')} className="text-left py-2 border-b border-slate-100">News & Events Calendar</button>
              <button onClick={() => navigateTo('contact')} className="text-left py-2 border-b border-slate-100">Contact Us</button>
              <button onClick={() => navigateTo('parent-portal')} className="text-left py-2 text-blue-700 font-semibold">Parent Portal</button>
              <button onClick={() => navigateTo('student-portal')} className="text-left py-2 text-blue-700 font-semibold">Student Portal</button>
              <button onClick={() => navigateTo('demo-admin')} className="text-left py-2 text-slate-500">Demo Admin Portal</button>
            </div>
            <div className="pt-2 flex flex-col space-y-2">
              <button onClick={() => navigateTo('apply-online')} className="w-full bg-amber-400 text-navy-950 py-3 rounded-lg font-bold text-center">
                Apply Online
              </button>
              <button onClick={() => navigateTo('admissions-enquiry')} className="w-full bg-navy-950 text-white py-3 rounded-lg font-bold text-center">
                Schedule a Campus Visit
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 3. SEARCH OVERLAY MODAL */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-scaleUp">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <Search className="w-5 h-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search CIS Jammu (e.g. Admissions, Fee Structure, Robotics, Sports)..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent outline-none text-slate-900 text-base"
                  autoFocus
                />
              </div>
              <button onClick={() => setSearchModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 max-h-96 overflow-y-auto">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3">Suggested Quick Pages</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  { name: "Admissions Process", route: "admissions" },
                  { name: "Fee Guidance", route: "admissions" },
                  { name: "Academic Stages", route: "academics" },
                  { name: "Campus Facilities", route: "facilities" },
                  { name: "Parent Portal", route: "parent-portal" },
                  { name: "Contact & Location", route: "contact" }
                ].map((item, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => { navigateTo(item.route); setSearchModalOpen(false); }}
                    className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-left text-sm font-semibold text-slate-700 flex justify-between items-center group transition-colors"
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. DYNAMIC ROUTE PAGE RENDERER */}
      <main className="flex-1">
        {currentRoute === 'home' && <HomePage navigateTo={navigateTo} events={events} news={news} />}
        {currentRoute === 'about' && <AboutPage navigateTo={navigateTo} />}
        {currentRoute === 'academics' && <AcademicsPage navigateTo={navigateTo} />}
        {currentRoute === 'admissions' && <AdmissionsPage navigateTo={navigateTo} />}
        {currentRoute === 'facilities' && <FacilitiesPage navigateTo={navigateTo} />}
        {currentRoute === 'news-events' && <NewsEventsPage events={events} news={news} />}
        {currentRoute === 'contact' && <ContactPage />}
        {currentRoute === 'admissions-enquiry' && <EnquiryFormPage setEnquiries={setEnquiries} navigateTo={navigateTo} />}
        {currentRoute === 'apply-online' && <ApplicationWizardPage navigateTo={navigateTo} />}
        {currentRoute === 'parent-portal' && <ParentPortalPage />}
        {currentRoute === 'student-portal' && <StudentPortalPage />}
        {currentRoute === 'demo-admin' && <DemoAdminDashboard enquiries={enquiries} setEnquiries={setEnquiries} news={news} setNews={setNews} events={events} setEvents={setEvents} />}
      </main>

      {/* 5. GLOBAL FLOATING QUICK CONTACT WIDGET */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col space-y-3 items-end">
        <a 
          href={`tel:${SCHOOL_CONFIG.phones[0]}`}
          className="bg-navy-950 text-white p-3.5 rounded-full shadow-xl hover:bg-blue-900 transition-all flex items-center space-x-2 group"
          title="Call Admissions"
        >
          <Phone className="w-5 h-5 text-amber-400" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold pr-1">
            Call Admissions: {SCHOOL_CONFIG.phones[0]}
          </span>
        </a>
      </div>

      {/* 6. GLOBAL FOOTER */}
      <footer className="bg-navy-950 text-slate-300 pt-16 pb-8 border-t border-navy-900">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-navy-900/60">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-amber-400 text-navy-950 font-bold flex items-center justify-center rounded-lg text-xl">C</div>
              <span className="font-serif text-lg font-bold text-white tracking-tight">Cambridge International</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Purkhoo Camp, Domana, Jammu, J&K – 181206. Dedicated to educational excellence, holistic development, and modern learning standard in Jammu.
            </p>
            <div className="pt-2 text-xs space-y-1 text-slate-400">
              <p>Phone: <a href={`tel:${SCHOOL_CONFIG.phones[0]}`} className="text-slate-200 hover:underline">{SCHOOL_CONFIG.phones[0]}</a>, <a href={`tel:${SCHOOL_CONFIG.phones[1]}`} className="text-slate-200 hover:underline">{SCHOOL_CONFIG.phones[1]}</a></p>
              <p>Email: <a href={`mailto:${SCHOOL_CONFIG.email}`} className="text-slate-200 hover:underline">{SCHOOL_CONFIG.email}</a></p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">Explore School</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => navigateTo('about')} className="hover:text-white transition-colors">About Cambridge Jammu</button></li>
              <li><button onClick={() => navigateTo('academics')} className="hover:text-white transition-colors">Academics & CBSE Learning</button></li>
              <li><button onClick={() => navigateTo('facilities')} className="hover:text-white transition-colors">Campus & Facilities</button></li>
              <li><button onClick={() => navigateTo('news-events')} className="hover:text-white transition-colors">Latest News & Announcements</button></li>
              <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors">Location & Contact</button></li>
            </ul>
          </div>

          {/* Col 3: Admissions & Portals */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">Admissions & Portals</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => navigateTo('admissions-enquiry')} className="hover:text-white transition-colors">Online Enquiry Form</button></li>
              <li><button onClick={() => navigateTo('apply-online')} className="hover:text-white transition-colors">Apply Online (2026–27)</button></li>
              <li><button onClick={() => navigateTo('parent-portal')} className="hover:text-white transition-colors">Parent Dashboard</button></li>
              <li><button onClick={() => navigateTo('student-portal')} className="hover:text-white transition-colors">Student Dashboard</button></li>
              <li><button onClick={() => navigateTo('demo-admin')} className="hover:text-white transition-colors text-slate-500">Demo Admin Console</button></li>
            </ul>
          </div>

          {/* Col 4: Mandatory Disclosure Note */}
          <div className="space-y-3 bg-navy-900/50 p-4 rounded-xl border border-navy-800">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Campus Location</h4>
            <p className="text-xs text-slate-400 leading-normal">
              Purkhoo Camp, Akhnoor Road, Domana, Jammu, Jammu and Kashmir 181206.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => navigateTo('admissions-enquiry')} 
                className="w-full bg-amber-400 text-navy-950 font-bold text-xs py-2 rounded-lg hover:bg-amber-500 transition-colors"
              >
                Schedule Campus Visit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="container mx-auto px-6 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 space-y-3 md:space-y-0">
          <p>© 2026 Cambridge International School, Domana, Jammu. All Rights Reserved.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms & Conditions</span>
            <span>•</span>
            <a href={SCHOOL_CONFIG.officialWebsite} target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center">
              Official Site <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==========================================
// 1. HOMEPAGE COMPONENT
// ==========================================
function HomePage({ navigateTo, events, news }: { navigateTo: (r: string) => void, events: any[], news: any[] }) {
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    { title: "Inspiring Minds. Building Character.", sub: "Where holistic CBSE curriculum meets world-class facilities in Domana, Jammu.", image: SCHOOL_IMAGES.hero[0] },
    { title: "Empowering Next-Gen Learners", sub: "Interactive Smart Classrooms, Robotics Labs & Experiential STEM Learning.", image: SCHOOL_IMAGES.hero[1] },
    { title: "Excellence in Sports & Athletics", sub: "Dedicated grounds, experienced coaches, and inter-house athletic opportunities.", image: SCHOOL_IMAGES.hero[2] },
    { title: "A Warm & Supportive Community", sub: "Nurturing confidence, leadership, and ethical values in every child.", image: SCHOOL_IMAGES.hero[3] }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const [activeStageTab, setActiveStageTab] = useState('primary');

  const stageData: Record<string, any> = {
    early: { title: "Early Years (Nursery - KG)", desc: "Building curiosity through play-based discovery, sensory activities, and soft emotional development.", highlight: "Sensory Play & Phonetics Base" },
    primary: { title: "Primary School (Grade 1 - 5)", desc: "Building strong foundations in numeracy, communication, inquiry-based science, and environmental awareness.", highlight: "Core Literacy, Math & STEM Intro" },
    middle: { title: "Middle School (Grade 6 - 8)", desc: "Transitioning to analytical thinking, hands-on scientific experiments, collaborative coding, and sports teams.", highlight: "Critical Thinking & Lab Experiments" },
    senior: { title: "Secondary & Senior School", desc: "Rigorous academic preparation for CBSE boards along with competitive career counseling and leadership.", highlight: "CBSE Prep & Career Guidance" }
  };

  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="relative h-[85vh] min-h-[550px] bg-navy-950 text-white overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === heroSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover object-center opacity-40 scale-105 transform transition-transform duration-10000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
          </div>
        ))}

        <div className="relative z-20 container mx-auto h-full px-6 flex flex-col justify-center max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-amber-400/20 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full mb-6 w-max">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Cambridge International School Jammu</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-white leading-tight mb-4">
            {heroSlides[heroSlide].title}
          </h1>
          <p className="text-base md:text-xl text-slate-200 font-light mb-8 max-w-2xl leading-relaxed">
            {heroSlides[heroSlide].sub}
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => navigateTo('apply-online')} className="bg-amber-400 text-navy-950 font-bold text-sm px-7 py-3.5 rounded-xl hover:bg-amber-500 transition-all shadow-lg transform hover:-translate-y-0.5">
              Admissions Open 2026–27
            </button>
            <button onClick={() => navigateTo('about')} className="bg-white/10 backdrop-blur-md text-white border border-white/20 font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-white/20 transition-all">
              Explore Our Campus
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 right-6 z-20 flex space-x-2">
          {heroSlides.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setHeroSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all ${idx === heroSlide ? 'bg-amber-400 w-8' : 'bg-white/40'}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ADMISSIONS CTA STRIP */}
      <section className="container mx-auto px-6 -mt-10 relative z-30">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Enquire Online", desc: "Submit basic information for quick callback", action: () => navigateTo('admissions-enquiry'), icon: FileText },
            { title: "Apply Online", desc: "Complete 2026–27 application registration", action: () => navigateTo('apply-online'), icon: CheckCircle2 },
            { title: "Schedule Visit", desc: "Tour our modern Domana campus facilities", action: () => navigateTo('admissions-enquiry'), icon: MapPin },
            { title: "Call Admissions", desc: "Direct phone line: 9906304800", action: () => window.open(`tel:${SCHOOL_CONFIG.phones[0]}`), icon: Phone }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} onClick={item.action} className="p-4 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-100 hover:border-blue-200 transition-all cursor-pointer group">
                <div className="w-10 h-10 bg-navy-950 text-amber-400 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-900 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-navy-950 text-base mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY CIS JAMMU */}
      <section className="container mx-auto px-6 py-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Why Choose Us</span>
          <h2 className="text-3xl font-serif font-bold text-navy-950 mt-1">A Foundation Built on Academic & Character Excellence</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "CBSE Academic Standards", desc: "Structured conceptual learning with focus on national competitive alignment.", icon: BookOpen },
            { title: "STEM & Tech Classrooms", desc: "Smart boards, digital learning tools, and dedicated computer laboratories.", icon: Sparkles },
            { title: "Holistic Student Growth", desc: "Equal emphasis on sports, arts, public speaking, and community leadership.", icon: Trophy },
            { title: "Safe & Secure Campus", desc: "Continuous CCTV surveillance, guarded entry points, and verified transport.", icon: ShieldCheck },
            { title: "Experienced Faculty", desc: "Passionate teachers committed to individual student attention and mentorship.", icon: Users },
            { title: "Transport Coverage", desc: "Comprehensive school bus network connecting Domana, Purkhoo, and Jammu areas.", icon: Bus }
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-lg text-navy-950 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* STUDENT JOURNEY BY GRADE STAGE */}
      <section className="bg-slate-100 py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Educational Stages</span>
            <h2 className="text-3xl font-serif font-bold text-navy-950 mt-1">Nurturing Growth at Every Learning Stage</h2>
          </div>

          <div className="flex justify-center flex-wrap gap-2 mb-8">
            {Object.keys(stageData).map((key) => (
              <button
                key={key}
                onClick={() => setActiveStageTab(key)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${activeStageTab === key ? 'bg-navy-950 text-amber-400 shadow-md' : 'bg-white text-slate-700 hover:bg-slate-200'}`}
              >
                {stageData[key].title.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="bg-blue-100 text-blue-800 text-[10px] uppercase font-extrabold px-3 py-1 rounded-full">
                {stageData[activeStageTab].highlight}
              </span>
              <h3 className="text-2xl font-serif font-bold text-navy-950">{stageData[activeStageTab].title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{stageData[activeStageTab].desc}</p>
              <button onClick={() => navigateTo('academics')} className="inline-flex items-center text-xs font-bold text-navy-950 hover:text-blue-700">
                View Stage Curriculum <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <div className="h-64 rounded-xl overflow-hidden shadow-md">
              <img src={SCHOOL_IMAGES.facilities.smartClass} alt="Classroom stage" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPAL MESSAGE SPLIT SECTION */}
      <section className="container mx-auto px-6">
        <div className="bg-navy-950 text-white rounded-3xl p-8 md:p-12 grid md:grid-cols-3 gap-8 items-center shadow-xl">
          <div className="h-80 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400/40">
            <img src={SCHOOL_IMAGES.principal} alt="Principal Pooja Chib" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-2 space-y-4">
            <span className="text-amber-400 text-xs uppercase font-extrabold tracking-widest">Leadership Perspective</span>
            <h2 className="text-3xl font-serif font-bold">A Message from the Principal</h2>
            <p className="text-slate-300 text-sm leading-relaxed italic">
              "Education at Cambridge International School, Jammu is designed to go beyond textbooks. We aim to ignite curiosity, nurture personal integrity, and empower students to become resilient leaders of tomorrow."
            </p>
            <div>
              <h4 className="font-bold text-white text-base">{SCHOOL_CONFIG.principalName}</h4>
              <p className="text-xs text-amber-400">{SCHOOL_CONFIG.principalDesignation}</p>
            </div>
            <button onClick={() => navigateTo('about')} className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-5 py-2.5 rounded-lg border border-white/20">
              Read Complete Address &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* NEWS AND UPCOMING EVENTS DUAL PANEL */}
      <section className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Latest News */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif font-bold text-navy-950">Latest School News</h3>
              <button onClick={() => navigateTo('news-events')} className="text-xs font-bold text-blue-700 hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {news.slice(0, 2).map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-2">
                  <div className="flex justify-between items-center text-xs text-slate-400">
                    <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded text-[10px]">{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                  <h4 className="font-bold text-navy-950 text-base">{item.title}</h4>
                  <p className="text-xs text-slate-600">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-serif font-bold text-navy-950">Upcoming Events</h3>
              <button onClick={() => navigateTo('news-events')} className="text-xs font-bold text-blue-700 hover:underline">Full Calendar</button>
            </div>
            <div className="space-y-4">
              {events.slice(0, 3).map((evt) => (
                <div key={evt.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-4">
                  <div className="bg-navy-950 text-amber-400 p-3 rounded-lg text-center min-w-[65px]">
                    <span className="block text-xs font-bold uppercase">{new Date(evt.date).toLocaleString('default', { month: 'short' })}</span>
                    <span className="block text-xl font-extrabold">{new Date(evt.date).getDate()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-blue-700">{evt.category}</span>
                    <h4 className="font-bold text-navy-950 text-sm">{evt.title}</h4>
                    <p className="text-xs text-slate-500">{evt.time} | {evt.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// 2. ABOUT PAGE COMPONENT
// ==========================================
function AboutPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">About Our Institution</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">Cambridge International School, Domana</h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          Located at Purkhoo Camp, Domana, Jammu, Cambridge International School provides a nurturing and technologically equipped environment where students excel academically, ethically, and socially.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl font-serif font-bold text-navy-950">Our Educational Philosophy</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            We believe every student possesses unique talents and capabilities. Our CBSE-aligned framework focuses on conceptual clarity rather than rote memorization, building problem-solving capabilities essential for the 21st century.
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-center"><Check className="w-4 h-4 text-emerald-600 mr-2" /> Student-Centered Experiential Learning</li>
            <li className="flex items-center"><Check className="w-4 h-4 text-emerald-600 mr-2" /> Strong Emphasis on Ethics & Value Systems</li>
            <li className="flex items-center"><Check className="w-4 h-4 text-emerald-600 mr-2" /> Integrated Sports & Creative Arts Programs</li>
          </ul>
        </div>
        <div className="h-72 rounded-2xl overflow-hidden shadow-lg">
          <img src={SCHOOL_IMAGES.hero[0]} alt="School Campus" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. ACADEMICS PAGE COMPONENT
// ==========================================
function AcademicsPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Academic Framework</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">Comprehensive CBSE Curriculum</h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          Our academic structure provides a seamless progression from foundational early learning through secondary and senior secondary stages.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          { stage: "Early Years", desc: "Sensory learning, language development, and social integration." },
          { stage: "Primary School", desc: "Foundational mathematics, environmental sciences, reading fluency, and digital exposure." },
          { stage: "Middle School", desc: "Physics, Chemistry, Biology, Mathematics, Social Sciences, and Computer Programming." },
          { stage: "Secondary School", desc: "Rigorous preparation for CBSE Board Exams with career counseling." },
          { stage: "STEM & Robotics", desc: "Hands-on projects teaching robotics, logic building, and computational thinking." },
          { stage: "Assessment System", desc: "Continuous and comprehensive evaluation focused on overall intellectual progress." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <h3 className="font-serif font-bold text-xl text-navy-950 mb-2">{item.stage}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 4. ADMISSIONS PAGE COMPONENT
// ==========================================
function AdmissionsPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Join CIS Jammu</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">Admissions Guide 2026–27</h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          We welcome applications from prospective parents seeking a balanced and high-quality educational environment for their children.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          <h2 className="text-2xl font-serif font-bold text-navy-950">Step-by-Step Admission Process</h2>
          <ol className="space-y-4 text-sm text-slate-700 list-decimal list-inside">
            <li className="font-semibold">Submit Online Enquiry or Visit Campus</li>
            <li className="font-semibold">Counseling & Interactive Session</li>
            <li className="font-semibold">Document Verification & Registration</li>
            <li className="font-semibold">Confirmation & Enrollment Fee Payment</li>
          </ol>
          <div className="pt-4 flex space-x-4">
            <button onClick={() => navigateTo('admissions-enquiry')} className="bg-navy-950 text-white font-bold text-xs px-5 py-3 rounded-xl hover:bg-navy-900">
              Submit Admission Enquiry
            </button>
            <button onClick={() => navigateTo('apply-online')} className="bg-amber-400 text-navy-950 font-bold text-xs px-5 py-3 rounded-xl hover:bg-amber-500">
              Apply Online Registration
            </button>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-2xl font-serif font-bold">Required Documents</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>• Birth Certificate of Student</li>
            <li>• Recent Passport Size Photographs</li>
            <li>• Transfer Certificate (TC) from previous recognized school</li>
            <li>• Academic Marks Sheet / Report Card of previous class</li>
            <li>• Aadhaar Card copy of Student and Parents</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. FACILITIES PAGE COMPONENT
// ==========================================
function FacilitiesPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  const [selectedFacility, setSelectedFacility] = useState<any>(null);

  const facilityList = [
    { title: "Smart Digital Classrooms", desc: "Interactive smart boards, high-speed connectivity, and modern seating.", img: SCHOOL_IMAGES.facilities.smartClass },
    { title: "Science Laboratories", desc: "Fully equipped Physics, Chemistry, and Biology practical work stations.", img: SCHOOL_IMAGES.facilities.labs },
    { title: "Library & Learning Resource", desc: "Vast collection of reference books, journals, and digital research terminals.", img: SCHOOL_IMAGES.facilities.library },
    { title: "Sports Complex & Grounds", desc: "Football ground, basketball court, athletics track, and indoor games facilities.", img: SCHOOL_IMAGES.facilities.sports },
    { title: "Modern Auditorium", desc: "Multi-purpose performance hall for assemblies, seminars, and cultural programs.", img: SCHOOL_IMAGES.facilities.auditorium },
    { title: "Transport Fleet", desc: "GPS-enabled fleet of buses covering major routes in Jammu.", img: SCHOOL_IMAGES.facilities.transport }
  ];

  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Campus Infrastructure</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">Modern Facilities for Complete Development</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {facilityList.map((fac, idx) => (
          <div 
            key={idx} 
            onClick={() => setSelectedFacility(fac)}
            className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="h-48 overflow-hidden">
              <img src={fac.img} alt={fac.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5 space-y-2">
              <h3 className="font-serif font-bold text-lg text-navy-950">{fac.title}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{fac.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Facility Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full rounded-2xl overflow-hidden shadow-2xl">
            <img src={selectedFacility.img} alt={selectedFacility.title} className="w-full h-64 object-cover" />
            <div className="p-6 space-y-4">
              <h3 className="text-2xl font-serif font-bold text-navy-950">{selectedFacility.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedFacility.desc}</p>
              <button onClick={() => setSelectedFacility(null)} className="w-full bg-navy-950 text-white font-bold py-2.5 rounded-xl">
                Close Facility View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 6. NEWS & EVENTS PAGE COMPONENT
// ==========================================
function NewsEventsPage({ events, news }: { events: any[], news: any[] }) {
  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Campus Updates</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">News & Event Calendar</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-serif font-bold text-navy-950 mb-6">School News Articles</h2>
          <div className="space-y-4">
            {news.map((n) => (
              <div key={n.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <span className="text-[10px] font-bold uppercase text-blue-700">{n.category} • {n.date}</span>
                <h3 className="font-bold text-navy-950 text-lg mt-1">{n.title}</h3>
                <p className="text-xs text-slate-600 mt-2">{n.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold text-navy-950 mb-6">Upcoming Scheduled Events</h2>
          <div className="space-y-4">
            {events.map((e) => (
              <div key={e.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-4">
                <div className="bg-amber-400 text-navy-950 font-bold p-3 rounded-xl text-center min-w-[70px]">
                  <span className="block text-xs uppercase">{new Date(e.date).toLocaleString('default', { month: 'short' })}</span>
                  <span className="block text-2xl font-extrabold">{new Date(e.date).getDate()}</span>
                </div>
                <div>
                  <h4 className="font-bold text-navy-950 text-base">{e.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">Time: {e.time}</p>
                  <p className="text-xs text-slate-500">Location: {e.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 7. CONTACT PAGE COMPONENT
// ==========================================
function ContactPage() {
  return (
    <div className="py-12 space-y-12 container mx-auto px-6">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Reach Us</span>
        <h1 className="text-4xl font-serif font-bold text-navy-950">Contact Cambridge International School</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-serif font-bold text-navy-950">Campus Information</h2>
          <div className="space-y-4 text-sm text-slate-700">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-950">Address:</strong>
                <span>Purkhoo Camp, Domana, Jammu, Jammu & Kashmir – 181206</span>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Phone className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-950">Phone Lines:</strong>
                <span>9906304800 / 9419704800</span>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-950">Email Support:</strong>
                <span>cisjammu2018@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-100 p-8 rounded-2xl border border-slate-200 h-80 flex items-center justify-center text-center">
          <div>
            <MapPin className="w-12 h-12 text-navy-950 mx-auto mb-2" />
            <h3 className="font-bold text-navy-950 text-base">Interactive Campus Map Placeholder</h3>
            <p className="text-xs text-slate-500 mt-1">Purkhoo Camp, Domana, Jammu, J&K</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 8. ADMISSION ENQUIRY FORM COMPONENT
// ==========================================
function EnquiryFormPage({ setEnquiries, navigateTo }: { setEnquiries: React.Dispatch<React.SetStateAction<any[]>>, navigateTo: (r: string) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: '',
    childName: '',
    grade: 'Grade 1',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEnquiry = {
      id: `ENQ-${Math.floor(1000 + Math.random() * 9000)}`,
      ...formData,
      date: new Date().toISOString().split('T')[0],
      status: "New"
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
    setSubmitted(true);
  };

  return (
    <div className="py-12 container mx-auto px-6 max-w-2xl">
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl">
        <h1 className="text-3xl font-serif font-bold text-navy-950 mb-2">Admission Enquiry Form</h1>
        <p className="text-xs text-slate-500 mb-6">Fill out the details below to receive a response from our admissions team.</p>

        {submitted ? (
          <div className="p-6 bg-emerald-50 text-emerald-900 rounded-xl space-y-3 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-xl font-bold">Enquiry Submitted Successfully!</h3>
            <p className="text-xs">Thank you for your interest in Cambridge International School. Our representative will contact you shortly.</p>
            <button onClick={() => navigateTo('home')} className="mt-4 bg-navy-950 text-white text-xs font-bold px-5 py-2.5 rounded-lg">
              Return to Homepage
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Parent/Guardian Name *</label>
              <input required type="text" value={formData.parentName} onChange={e => setFormData({...formData, parentName: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" placeholder="Full Name" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Child's Name *</label>
              <input required type="text" value={formData.childName} onChange={e => setFormData({...formData, childName: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" placeholder="Student Name" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Applying for Grade *</label>
                <select value={formData.grade} onChange={e => setFormData({...formData, grade: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm">
                  {["Nursery", "KG", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10"].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" placeholder="10-digit Phone" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" placeholder="name@example.com" />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message / Notes</label>
              <textarea value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm h-24" placeholder="Any specific questions regarding admissions..." />
            </div>

            <button type="submit" className="w-full bg-navy-950 text-white font-bold py-3 rounded-xl hover:bg-navy-900 transition-colors text-sm">
              Submit Enquiry Form
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 9. MULTI-STEP APPLICATION WIZARD COMPONENT
// ==========================================
function ApplicationWizardPage({ navigateTo }: { navigateTo: (r: string) => void }) {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);

  return (
    <div className="py-12 container mx-auto px-6 max-w-3xl">
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl">
        <h1 className="text-3xl font-serif font-bold text-navy-950 mb-2">Online Student Application Registration</h1>
        <p className="text-xs text-slate-500 mb-6">Complete step 1 of 3 for 2026–27 Session Registration.</p>

        {completed ? (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
            <h2 className="text-2xl font-serif font-bold text-navy-950">Application Registration Complete!</h2>
            <p className="text-xs text-slate-600">Your registration reference ID is CIS-REG-2026-894. Please save this for future correspondence.</p>
            <button onClick={() => navigateTo('home')} className="bg-navy-950 text-white text-xs font-bold px-6 py-3 rounded-xl">
              Back to Home Page
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between border-b pb-4">
              <span className={`text-xs font-bold ${step >= 1 ? 'text-blue-700' : 'text-slate-400'}`}>1. Student Info</span>
              <span className={`text-xs font-bold ${step >= 2 ? 'text-blue-700' : 'text-slate-400'}`}>2. Guardian Info</span>
              <span className={`text-xs font-bold ${step >= 3 ? 'text-blue-700' : 'text-slate-400'}`}>3. Review & Submit</span>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <input type="text" placeholder="Student First & Last Name" className="w-full border p-2.5 rounded text-sm" />
                <input type="date" placeholder="Date of Birth" className="w-full border p-2.5 rounded text-sm" />
                <select className="w-full border p-2.5 rounded text-sm">
                  <option>Select Grade</option>
                  <option>Grade 1</option>
                  <option>Grade 2</option>
                  <option>Grade 3</option>
                </select>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <input type="text" placeholder="Father/Mother Name" className="w-full border p-2.5 rounded text-sm" />
                <input type="tel" placeholder="Mobile Contact Number" className="w-full border p-2.5 rounded text-sm" />
                <input type="text" placeholder="Residential Address in Jammu" className="w-full border p-2.5 rounded text-sm" />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 bg-slate-50 p-4 rounded-xl text-xs space-y-2">
                <p><strong>Status:</strong> Ready for Submission</p>
                <p><strong>Session:</strong> Academic Year 2026–2027</p>
                <p className="text-slate-500">By submitting, you declare all supplied information is accurate.</p>
              </div>
            )}

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <button onClick={() => setStep(step - 1)} className="px-4 py-2 bg-slate-200 text-xs font-bold rounded">Back</button>
              )}
              {step < 3 ? (
                <button onClick={() => setStep(step + 1)} className="ml-auto px-6 py-2 bg-navy-950 text-white text-xs font-bold rounded">Next Step</button>
              ) : (
                <button onClick={() => setCompleted(true)} className="ml-auto px-6 py-2 bg-amber-400 text-navy-950 font-bold text-xs rounded">Final Submit</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 10. PARENT PORTAL COMPONENT
// ==========================================
function ParentPortalPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="py-12 container mx-auto px-6 max-w-4xl">
      {!loggedIn ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl max-w-md mx-auto space-y-4">
          <div className="text-center">
            <User className="w-12 h-12 text-navy-950 mx-auto mb-2" />
            <h1 className="text-2xl font-serif font-bold text-navy-950">Parent Portal Login</h1>
            <p className="text-xs text-slate-500">Demo Login Access</p>
          </div>
          <input type="text" placeholder="Parent ID (e.g. PAR-2026)" className="w-full border p-2.5 rounded-lg text-sm" defaultValue="PAR-8921" />
          <input type="password" placeholder="Password" className="w-full border p-2.5 rounded-lg text-sm" defaultValue="••••••••" />
          <button onClick={() => setLoggedIn(true)} className="w-full bg-navy-950 text-white font-bold py-2.5 rounded-lg text-sm">
            Sign In to Parent Dashboard
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-navy-950 text-white p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase">Welcome Parent</span>
              <h2 className="text-2xl font-bold">Aarav Kumar's Portal (Grade 4-A)</h2>
            </div>
            <button onClick={() => setLoggedIn(false)} className="bg-white/10 px-3 py-1.5 rounded text-xs">Logout</button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <h4 className="text-xs font-bold text-slate-400 uppercase">Attendance</h4>
              <p className="text-3xl font-bold text-navy-950 mt-1">96.4%</p>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <h4 className="text-xs font-bold text-slate-400 uppercase">Pending Fee</h4>
              <p className="text-3xl font-bold text-emerald-600 mt-1">Cleared</p>
            </div>
            <div className="bg-white p-5 rounded-xl border shadow-sm">
              <h4 className="text-xs font-bold text-slate-400 uppercase">Next Exam</h4>
              <p className="text-lg font-bold text-navy-950 mt-1">Sep 15, 2026</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 11. STUDENT PORTAL COMPONENT
// ==========================================
function StudentPortalPage() {
  return (
    <div className="py-12 container mx-auto px-6 max-w-4xl">
      <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-xl space-y-6">
        <div className="flex items-center space-x-4 border-b pb-4">
          <GraduationCap className="w-12 h-12 text-navy-950" />
          <div>
            <h1 className="text-2xl font-serif font-bold text-navy-950">Student Learning Dashboard</h1>
            <p className="text-xs text-slate-500">Class 8-B | Academic Session 2026–27</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-base text-navy-950">Today's Timetable</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 rounded border">09:00 AM - Mathematics</div>
            <div className="p-3 bg-slate-50 rounded border">10:00 AM - Science Lab</div>
            <div className="p-3 bg-slate-50 rounded border">11:30 AM - English Lit</div>
            <div className="p-3 bg-slate-50 rounded border">01:30 PM - Robotics Lab</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 12. DEMO ADMIN DASHBOARD COMPONENT
// ==========================================
function DemoAdminDashboard({ enquiries, setEnquiries, news, setNews, events, setEvents }: any) {
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [activeTab, setActiveTab] = useState('enquiries');

  // New item states
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin123') {
      setAuthenticated(true);
    } else {
      alert("Invalid Admin Credentials (Use admin / admin123)");
    }
  };

  const addNewsItem = () => {
    if (!newNewsTitle) return;
    const item = {
      id: Date.now(),
      title: newNewsTitle,
      date: "Aug 26, 2026",
      category: "Announcement",
      summary: "Updated news entry from admin console.",
      details: "Official school notification added via demo management dashboard."
    };
    setNews([item, ...news]);
    setNewNewsTitle('');
  };

  const deleteEnquiry = (id: string) => {
    setEnquiries(enquiries.filter((e: any) => e.id !== id));
  };

  return (
    <div className="py-12 container mx-auto px-6">
      {!authenticated ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl max-w-sm mx-auto space-y-4">
          <div className="text-center">
            <Lock className="w-10 h-10 text-navy-950 mx-auto mb-2" />
            <h1 className="text-xl font-serif font-bold text-navy-950">Demo Admin Portal</h1>
            <p className="text-xs text-slate-400">Username: admin | Password: admin123</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-3">
            <input type="text" placeholder="Username" value={user} onChange={e => setUser(e.target.value)} className="w-full border p-2 rounded text-sm" />
            <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} className="w-full border p-2 rounded text-sm" />
            <button type="submit" className="w-full bg-navy-950 text-white font-bold py-2 rounded text-sm">
              Log In to Console
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-navy-950 text-white p-6 rounded-2xl flex justify-between items-center">
            <div>
              <span className="text-xs text-amber-400 font-bold uppercase">Management Console</span>
              <h2 className="text-2xl font-bold">CIS Jammu Administration</h2>
            </div>
            <button onClick={() => setAuthenticated(false)} className="bg-red-600 text-white px-3 py-1.5 rounded text-xs font-bold">
              Logout Admin
            </button>
          </div>

          <div className="flex space-x-2 border-b">
            <button onClick={() => setActiveTab('enquiries')} className={`px-4 py-2 text-xs font-bold ${activeTab === 'enquiries' ? 'border-b-2 border-navy-950 text-navy-950' : 'text-slate-500'}`}>
              Admission Enquiries ({enquiries.length})
            </button>
            <button onClick={() => setActiveTab('news')} className={`px-4 py-2 text-xs font-bold ${activeTab === 'news' ? 'border-b-2 border-navy-950 text-navy-950' : 'text-slate-500'}`}>
              Manage News
            </button>
          </div>

          {activeTab === 'enquiries' && (
            <div className="bg-white rounded-xl border overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Parent</th>
                    <th className="p-3">Child</th>
                    <th className="p-3">Grade</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.map((enq: any) => (
                    <tr key={enq.id} className="border-b">
                      <td className="p-3 font-bold">{enq.id}</td>
                      <td className="p-3">{enq.parentName}</td>
                      <td className="p-3">{enq.childName}</td>
                      <td className="p-3">{enq.grade}</td>
                      <td className="p-3">{enq.phone}</td>
                      <td className="p-3">{enq.date}</td>
                      <td className="p-3">
                        <button onClick={() => deleteEnquiry(enq.id)} className="text-red-600 font-bold hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="bg-white p-6 rounded-xl border space-y-4">
              <h3 className="font-bold text-sm text-navy-950">Add Quick News Post</h3>
              <div className="flex space-x-2">
                <input type="text" placeholder="Article Headline" value={newNewsTitle} onChange={e => setNewNewsTitle(e.target.value)} className="border p-2 rounded text-xs flex-1" />
                <button onClick={addNewsItem} className="bg-navy-950 text-white font-bold text-xs px-4 py-2 rounded">Publish</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}