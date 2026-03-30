import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "الرئيسية", path: "/" },
    { name: "خدماتنا", path: "/services" },
    { name: "من نحن", path: "/about" },
    { name: "اتصل بنا", path: "/contact" }
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled 
        ? "bg-white/90 backdrop-blur-md py-3 shadow-lg shadow-slate-200/50" 
        : "bg-transparent py-5"
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* 1. LOGO SECTION */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl rotate-3 group-hover:rotate-0 transition-transform">
             <span className="text-white font-black text-xl">H</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className={`text-xl font-black tracking-tighter transition-colors ${scrolled ? "text-slate-900" : "text-slate-900 md:text-white"}`}>
              حوسة ونـص
            </span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Hosa Wa Nos</span>
          </div>
        </Link>

        {/* 2. DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.path} className="relative">
                <Link
                  to={link.path}
                  className={`text-sm font-bold transition-all hover:text-primary ${
                    location.pathname === link.path
                      ? "text-primary"
                      : scrolled ? "text-slate-600" : "text-slate-700 md:text-slate-200"
                  }`}
                >
                  {link.name}
                </Link>
                {/* Active Indicator Dot */}
                {location.pathname === link.path && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="h-6 w-[1px] bg-slate-300/50 mx-2" />

          {/* CTA - WhatsApp Button */}
          <a
            href="https://wa.me/963937821012"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            اطلب الآن
          </a>
        </div>

        {/* 3. MOBILE TOGGLE */}
        <button
          className={`md:hidden p-2 rounded-xl transition-colors ${scrolled ? "bg-slate-100 text-slate-900" : "bg-white/20 text-slate-900"}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 4. MOBILE DRAWER */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-2xl"
          >
            <div className="p-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`block p-4 rounded-2xl font-bold text-lg transition-colors ${
                    location.pathname === link.path
                      ? "bg-primary/10 text-primary"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <a
                href="https://wa.me/963937821012"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 bg-primary text-white w-full py-5 rounded-[1.5rem] font-black text-xl shadow-xl shadow-primary/20"
              >
                <MessageCircle className="w-6 h-6" />
                تواصل معنا واتساب
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}