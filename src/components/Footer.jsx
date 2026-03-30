import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* TOP SECTION: BRAND & NEWSLETTER */}
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
               <div className="bg-primary p-2 rounded-lg rotate-3">
                  <span className="text-white font-black text-xl">H</span>
               </div>
               <h2 className="text-2xl font-black tracking-tight italic">حوسة ونص</h2>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-md">
              نحن لا نقدم مجرد خدمات تنظيف، بل نصنع بيئة تليق براحتك. انطلقنا من حلب لنضع معايير جديدة في العناية بالمنزل والمنشآت.
            </p>
          </div>

          <div className="lg:col-span-7 bg-slate-800/50 p-8 rounded-[2rem] border border-slate-700/50">
            <h3 className="text-xl font-bold mb-4">هل لديك استفسار سريع؟</h3>
            <p className="text-slate-400 mb-6">اترك بريدك الإلكتروني وسيقوم فريقنا بالتواصل معك لتنسيق معاينة مجانية.</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="بريدك الإلكتروني" 
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 flex-grow focus:ring-2 focus:ring-primary outline-none transition-all"
              />
              <button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3 rounded-xl transition-all">
                اشترك الآن
              </button>
            </form>
          </div>
        </div>

        {/* MIDDLE SECTION: LINKS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16">
          
          <div>
            <h4 className="font-black text-lg mb-6 border-r-4 border-primary pr-3">روابط سريعة</h4>
            <ul className="space-y-4 text-slate-400">
              {["الرئيسية", "الخدمات", "عن حوسة ونص", "تواصل معنا"].map((link) => (
                <li key={link}>
                  <Link to="#" className="hover:text-primary hover:translate-x-[-5px] transition-all inline-block">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black text-lg mb-6 border-r-4 border-primary pr-3">أهم الخدمات</h4>
            <ul className="space-y-4 text-slate-400">
              {["التنظيف العميق", "التعقيم الطبي", "صيانة المرافق", "نقل الأثاث"].map((service) => (
                <li key={service}>
                  <Link to="#" className="hover:text-primary hover:translate-x-[-5px] transition-all inline-block">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="font-black text-lg mb-6 border-r-4 border-primary pr-3">معلومات التواصل</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-4 text-slate-400 group">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <span>حلب - دوار الكرة الأرضية - باتجاه فيس الدولة</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400 group">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="dir-ltr">+963 937 821 012</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400 group">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center group-hover:text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <span>info@hosawanos.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION: COPYRIGHT */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {currentYear} شركة حوسة ونص. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الخدمة</a>
          </div>
          <p className="font-medium text-slate-400">
            صنع بكل <span className="text-red-500">♥</span> في حلب
          </p>
        </div>

      </div>
    </footer>
  );
}