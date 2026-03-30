import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Share2 } from "lucide-react";

export default function Contact() {
  const fadeIn = {
    initial: { opacity: 0, x: 20 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="font-sans text-right bg-slate-50" dir="rtl">
      
      {/* 1. HERO - Focused & Warm */}
      <section className="bg-slate-900 pt-32 pb-20 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            نحن هنا <span className="text-primary">لنسمعك</span>
          </motion.h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            سواء كان لديك استفسار بسيط أو ترغب في حجز خدمة متكاملة، فريق "حوسة ونص" جاهز للرد عليك فوراً.
          </p>
        </div>
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </section>

      {/* 2. CONTACT CONTENT */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* LEFT: INFO CARDS (4 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-6 group hover:border-primary transition-colors">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-xl mb-2">موقعنا في حلب</h3>
                <p className="text-slate-500 leading-relaxed">دوار الكرة الأرضية - باتجاه فيس الدولة، حلب، سوريا.</p>
              </div>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-6 group hover:border-primary transition-colors">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Phone className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-xl mb-2">اتصل بنا</h3>
                <p className="text-slate-500 dir-ltr text-right font-medium">+963 937 821 012</p>
                <p className="text-slate-400 text-sm">متاحون للرد السريع</p>
              </div>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-start gap-6 group hover:border-primary transition-colors">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Clock className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-xl mb-2">أوقات العمل</h3>
                <p className="text-slate-500">السبت - الخميس</p>
                <p className="text-slate-900 font-bold">09:00 صباحاً - 05:00 مساءً</p>
              </div>
            </motion.div>

            <div className="flex gap-4 pt-6">
               <button className="flex-1 bg-slate-200 text-slate-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-300 transition-all">
                  <Share2 className="w-5 h-5" /> تابعنا
               </button>
               <button className="flex-1 bg-slate-200 text-slate-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-300 transition-all">
                  <Mail className="w-5 h-5" /> راسلنا
               </button>
            </div>
          </div>

          {/* RIGHT: CONTACT FORM (7 Columns) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 bg-white p-10 md:p-16 rounded-[3rem] shadow-xl border border-slate-100 relative"
          >
            <h2 className="text-3xl font-black text-slate-900 mb-8">اطلب معاينة مجانية</h2>
            
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 mr-2">الاسم الكامل</label>
                  <input 
                    type="text"
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none"
                    placeholder="مثال: أحمد الحلبي"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 mr-2">رقم التواصل</label>
                  <input 
                    type="tel"
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none text-right"
                    placeholder="09xx xxx xxx"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 mr-2">نوع الخدمة المطلوبة</label>
                <select className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none appearance-none">
                  <option>تنظيف شامل</option>
                  <option>تعقيم احترافي</option>
                  <option>صيانة وترميم</option>
                  <option>نقل أثاث</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 mr-2">تفاصيل إضافية</label>
                <textarea 
                  rows="4"
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary transition-all outline-none"
                  placeholder="كيف يمكننا مساعدتك؟"
                />
              </div>

              <button className="w-full bg-primary text-white py-5 rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-3 shadow-lg shadow-primary/30 hover:scale-[1.02] transition-transform">
                إرسال الطلب الآن <Send className="w-6 h-6" />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* 3. WHATSAPP FLOATING CTA - Redesigned */}
      <section className="container mx-auto px-6 pb-24">
        <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-[3rem] p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-green-200">
          <div className="relative z-10">
            <MessageCircle className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-3xl md:text-5xl font-black mb-6">هل تفضل المحادثة المباشرة؟</h2>
            <p className="text-green-50 mb-10 text-lg max-w-xl mx-auto">
              تحدث مع فريق خدمة العملاء عبر واتساب للحصول على رد فوري وتحديد المواعيد.
            </p>
            <a 
              href="https://wa.me/963937821012"
              target="_blank"
              className="inline-flex items-center gap-3 bg-white text-green-600 px-12 py-5 rounded-2xl font-black text-xl hover:bg-green-50 transition-colors shadow-xl"
            >
              افتح واتساب الآن
            </a>
          </div>
          {/* Decorative SVG pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
             <svg width="100%" height="100%"><pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="white" /></pattern><rect width="100%" height="100%" fill="url(#dots)" /></svg>
          </div>
        </div>
      </section>

    </div>
  );
}