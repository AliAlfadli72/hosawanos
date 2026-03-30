import { motion } from "framer-motion";
import { CheckCircle, Zap, Shield, Clock, Star, ArrowLeft } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="font-sans text-right" dir="rtl">
      
      {/* 1. HERO SECTION - High Impact */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6954?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover opacity-40"
            alt="Cleaning Service"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-slate-900 via-slate-900/60 to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div {...fadeIn} className="max-w-2xl">
            <span className="inline-block bg-primary/20 text-primary border border-primary/30 px-4 py-1 rounded-full text-sm font-medium mb-4">
              السرعة • المرونة • الإبداع
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.2] mb-6">
              خلّي <span className="text-primary">التنظيف</span> علينا.. <br /> 
              والراحة عليك.
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              من قلب حلب، نُعيد تعريف مفهوم العناية بالمنزل. حوسة ونص هي شريكك الموثوق لخلق بيئة صحية، منظمة، ومريحة.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-primary/20">
                اطلب خدمتك الآن
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg transition-all">
                تعرف علينا
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT SECTION - The "Hosa Wa Nos" Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-3xl font-bold text-slate-900 mb-6 italic">من نحن؟</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                أدركنا أن <strong className="text-primary text-xl">"الحوسة"</strong> هي عائق أمام إنتاجيتك وراحتك، فجئنا بالحل المتكامل الذي يجمع بين مهارة الأيدي الخبيرة وأحدث تقنيات التعقيم والصيانة.
              </p>
              <div className="bg-slate-50 p-6 rounded-3xl border-r-4 border-primary">
                <p className="text-xl font-medium text-slate-800">
                  لنمنحك <strong className="text-primary">"نص"</strong> السعادة المفقود في تفاصيل يومك.
                </p>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-blue-50 h-64 rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80" className="w-full h-full object-cover" /></div>
                <div className="bg-primary p-8 rounded-3xl text-white text-center">
                  <span className="text-4xl font-bold">+500</span>
                  <p className="text-sm opacity-80">عميل سعيد</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-slate-900 p-8 rounded-3xl text-white text-center">
                  <span className="text-4xl font-bold">100%</span>
                  <p className="text-sm opacity-80">ضمان جودة</p>
                </div>
                <div className="bg-blue-50 h-64 rounded-3xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&q=80" className="w-full h-full object-cover" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES GRID - Modern Cards */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">خدمات احترافية</h2>
          <p className="text-slate-500 mb-16 max-w-2xl mx-auto">نقدم حلولاً شاملة لكل ما يحتاجه البيت السوري من خدمات عناية، صيانة، وتطوير.</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "تنظيف دوري وشامل", desc: "أسبوعي، شهري، أو تنظيف عميق بعد الترميم والتعزيلة الشاملة.", icon: <Star className="w-8 h-8 text-primary" /> },
              { title: "التعقيم الاحترافي", desc: "أنظمة تعقيم متطورة تقضي على الفيروسات والجراثيم بمواد آمنة.", icon: <Shield className="w-8 h-8 text-primary" /> },
              { title: "صيانة وتطوير", desc: "فريق فني متخصص لصيانة مرافق المنزل لضمان ديمومتها.", icon: <Zap className="w-8 h-8 text-primary" /> },
            ].map((service, i) => (
              <motion.div 
                key={i} 
                {...fadeIn} 
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="bg-slate-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary/10 transition-colors mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                <div className="flex items-center justify-center text-primary font-bold gap-2 cursor-pointer">
                  <span>اكتشف المزيد</span>
                  <ArrowLeft className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PACKAGES - Modern Pricing */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="text-right">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">باقات حوسة ونص</h2>
              <p className="text-slate-500">اختر الخطة التي تناسب احتياجات منزلك ومنشأتك.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { name: "الباقة الأساسية", price: "150", color: "slate", features: ["تنظيف دوري", "تعقيم للمطابخ", "تغطية محافظة واحدة"] },
              { name: "الباقة المتوسطة", price: "250", color: "primary", popular: true, features: ["تنظيف عميق", "تعقيم شامل", "صيانة دورية", "تغطية كافة المحافظات"] },
              { name: "الباقة الشاملة", price: "400", color: "slate", features: ["كل ما سبق", "نقل أثاث", "تجديد ديكور بسيط", "أولوية في المواعيد"] },
            ].map((pkg, i) => (
              <div 
                key={i} 
                className={`relative p-10 rounded-[3rem] border-2 transition-all ${pkg.popular ? 'border-primary shadow-2xl scale-105 z-10 bg-white' : 'border-slate-100 bg-slate-50'}`}
              >
                {pkg.popular && <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">الأكثر طلباً</span>}
                <h3 className="text-xl font-bold mb-6">{pkg.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black">${pkg.price}</span>
                  <span className="text-slate-400">/شهرياً</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feat, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle className={`w-5 h-5 ${pkg.popular ? 'text-primary' : 'text-slate-400'}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 rounded-2xl font-bold transition-all ${pkg.popular ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}>
                  ابدأ الآن
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION - Final Push */}
      <section className="py-20 px-6 container mx-auto">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -ml-32 -mb-32" />
          
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 relative z-10">جاهز لتحويل منزلك إلى مساحة سعيدة؟</h2>
          <p className="text-slate-300 text-lg mb-12 max-w-xl mx-auto relative z-10">
            فريقنا جاهز ومدرب لتلبية أدق تفاصيل احتياجاتك بمرونة كاملة وخصوصية تامة.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button className="bg-primary text-white px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition shadow-2xl">تواصل معنا عبر واتساب</button>
            <button className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-100 transition">مشاهدة أعمالنا</button>
          </div>
        </div>
      </section>

    </div>
  );
}