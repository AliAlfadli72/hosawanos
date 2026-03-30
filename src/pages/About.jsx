import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, Users, Sparkles, Heart } from "lucide-react";

export default function About() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="font-sans text-right bg-white" dir="rtl">
      
      {/* 1. HERO - Minimal & Elegant */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover"
            alt="Clean Interior"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            قصتنا وهويتنا
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            أكثر من مجرد شركة <span className="text-primary">تنظيف</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            نحن شريكك الموثوق في خلق بيئة صحية، منظمة، ومريحة تليق بك وبعائلتك.
          </motion.p>
        </div>
      </section>

      {/* 2. THE STORY - Content from Document */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 border-r-4 border-primary pr-4">
              البداية من قلب حلب
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                انطلقت <span className="font-bold text-slate-900">"حوسة ونص"</span> من قلب مدينة حلب لتعيد تعريف مفهوم العناية بالمنزل والمنشآت. 
              </p>
              <p>
                لم نكن يوماً مجرد شركة تنظيف، بل بدأنا كفكرة تهدف إلى إزالة عائق "الحوسة" الذي يقف أمام إنتاجيتك وراحتك. لقد جمعنا بين خبرة الأيدي الماهرة وأحدث تقنيات التعقيم لنمنحك السعادة المفقودة في تفاصيل يومك.
              </p>
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="relative">
             <div className="rounded-[3rem] overflow-hidden shadow-2xl transform -rotate-2">
                <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80" alt="Team Work" />
             </div>
             <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <Heart className="w-8 h-8 mb-2" />
                <p className="font-bold">نعمل بحب</p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* 3. VISION & MISSION - Balanced Layout */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
          <motion.div 
            {...fadeIn}
            className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-primary transform transition-transform group-hover:scale-y-110" />
            <Eye className="w-12 h-12 text-primary mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">رؤيتنا</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              أن نصبح الاسم الأول والحل الشامل لكل ما يحتاجه البيت السوري من خدمات عناية، صيانة، وتطوير، مع التوسع لتغطية كافة المحافظات السورية بمعايير جودة عالمية.
            </p>
          </motion.div>

          <motion.div 
            {...fadeIn}
            className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 relative group overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-slate-900 transform transition-transform group-hover:scale-y-110" />
            <Target className="w-12 h-12 text-slate-900 mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">رسالتنا</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              تقديم خدمات منزلية ولوجستية مبتكرة تلبي احتياجات العملاء بدقة، من خلال فريق عمل مدرب وبرامج خدمية مرنة تراعي خصوصية كل منزل ومنشأة.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. VALUES - The "Marketing Promise" */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-16">الوعيد التسويقي لقيمنا</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: "السرعة", desc: "نحترم وقتك، وننجز مهامنا في أسرع وقت ممكن دون المساس بالجودة.", icon: <Sparkles className="w-10 h-10" /> },
              { title: "المرونة", desc: "خططنا مصممة لتناسب جدولك واحتياجاتك الخاصة بدقة متناهية.", icon: <Users className="w-10 h-10" /> },
              { title: "الإبداع", desc: "نبتكر حلولاً ذكية للتنظيف والصيانة تجعل منزلك يبدو دائماً كأنه جديد.", icon: <ShieldCheck className="w-10 h-10" /> },
            ].map((value, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                <p className="text-slate-500 leading-relaxed max-w-xs">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM - Realistic & Professional */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16">فريقنا هو سر نجاحنا</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-[2.5rem] aspect-square mb-6">
                  <img 
                    src={`https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&sig=${item}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                    alt="Team Member"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                </div>
                <h4 className="text-xl font-bold">أخصائي تعقيم معتمد</h4>
                <p className="text-primary">خبير في الأنظمة الصحية</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8">
            دعنا نعتني بـ "حوستك" لتستمتع بـ "نص" السعادة!
          </h2>
          <button className="bg-white text-primary px-12 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:scale-105 transition-transform">
            ابدأ رحلة الراحة اليوم
          </button>
        </div>
      </section>
    </div>
  );
}