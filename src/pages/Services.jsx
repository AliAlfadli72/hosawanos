import { motion } from "framer-motion";
import { Check, ArrowLeft, Droplets, Shield, Truck, PhoneCall, CalendarCheck, Settings, Heart } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "خدمات التنظيف الشاملة",
      desc: "نحن لا ننظف فقط، نحن نعيد إحياء المساحات. تشمل خدماتنا التنظيف الدوري (أسبوعي/شهري)، التنظيف العميق بعد الترميم، والتعزيلة الشاملة للمطابخ والحمامات والواجهات.",
      features: ["تنظيف أثاث ومفروشات", "جلي وتلميع الأرضيات", "تنظيف النوافذ والواجهات"],
      img: "https://images.unsplash.com/photo-1528740561666-dc2479dc08ab?auto=format&fit=crop&q=80",
      icon: <Droplets className="w-6 h-6" />
    },
    {
      title: "التعقيم الاحترافي",
      desc: "أنظمة تعقيم متطورة تقضي على 99.9% من الفيروسات والجراثيم. نستخدم مواد آمنة ومعتمدة دولياً، مثالية للمنازل، المكاتب، والمنشآت الطبية.",
      features: ["مواد صديقة للبيئة", "تقنيات الرذاذ الجاف", "شهادة تعقيم معتمدة"],
      img: "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "الصيانة والترميم",
      desc: "حلول صيانة متكاملة للبيت السوري. من السباكة والكهرباء إلى الدهان والديكور، فريقنا الفني يضمن ديمومة مرافقك بأعلى جودة.",
      features: ["إصلاحات فورية", "تأسيس كهرباء وسباكة", "دهان وتشطيب احترافي"],
      img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80",
      icon: <Settings className="w-6 h-6" />
    },
    {
      title: "خدمات النقل واللوجستيك",
      desc: "انقل أثاثك بكل طمأنينة. نوفر خدمة فك، تغليف، نقل، وإعادة تركيب الأثاث بواسطة فريق مدرب يضمن سلامة كل قطعة.",
      features: ["تغليف ضد الكسر", "سيارات مجهزة", "فك وتركيب احترافي"],
      img: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&q=80",
      icon: <Truck className="w-6 h-6" />
    }
  ];

  return (
    <div className="font-sans text-right bg-white" dir="rtl">
      
      {/* 1. HERO - Focused on Clarity */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            دليل الخدمات <span className="text-primary text-outline">المتكاملة</span>
          </motion.h1>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
            من التعقيم العميق إلى الصيانة الدقيقة، نقدم كل ما يحتاجه منزلك تحت سقف واحد وبمعايير "حوسة ونص" العالمية.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12 translate-x-20" />
      </section>

      {/* 2. SERVICES DETAIL LIST */}
      <section className="py-24 container mx-auto px-6">
        <div className="space-y-32">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2 relative">
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3]">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
                {/* Decorative background element */}
                <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-full h-full border-2 border-primary/20 rounded-[3rem] -z-0`} />
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="inline-flex items-center gap-3 text-primary bg-primary/10 px-4 py-2 rounded-full font-bold">
                  {service.icon}
                  <span>خدمة معتمدة</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">{service.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed italic">
                  "{service.desc}"
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  {service.features.map((feat, j) => (
                    <div key={j} className="flex items-center gap-2 text-slate-800 font-medium">
                      <div className="bg-green-100 p-1 rounded-full text-green-600">
                        <Check className="w-4 h-4" />
                      </div>
                      {feat}
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex flex-wrap gap-4">
                  <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all flex items-center gap-2">
                    احجز موعد الآن <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button className="bg-slate-100 text-slate-700 px-8 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                    عرض الأسعار
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. MODERN PROCESS FLOW */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">رحلتك معنا</h2>
            <p className="text-slate-500">كيف نضمن لك جودة "حوسة ونص" في 4 خطوات</p>
          </div>

          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {[
                { title: "تواصل واستشارة", icon: <PhoneCall />, step: "01" },
                { title: "تحديد الخطة", icon: <CalendarCheck />, step: "02" },
                { title: "التنفيذ الإبداعي", icon: <Settings />, step: "03" },
                { title: "ضمان السعادة", icon: <Heart />, step: "04" },
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 text-center hover:border-primary transition-colors">
                  <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                    {item.icon}
                  </div>
                  <span className="text-primary font-black text-sm block mb-2">{item.step}</span>
                  <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FINAL FAQ/CTA */}
      <section className="py-24 container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">هل لديك احتياجات خاصة؟</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            نحن ندرك أن كل منزل له خصوصيته. إذا كنت تبحث عن برنامج خدمة مخصص لمنشأتك أو مكتبك، فريقنا جاهز لتصميم عرض سعر خاص بك.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all">
              طلب عرض سعر مخصص
            </button>
            <button className="border-2 border-primary text-primary px-10 py-5 rounded-2xl font-bold text-lg hover:bg-primary hover:text-white transition-all">
              دردشة مباشرة
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}