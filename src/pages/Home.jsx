import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

/* Animated counter — Western numerals */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, vis] = useReveal(0.3);
  useEffect(() => {
    if (!vis) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 20);
    return () => clearInterval(timer);
  }, [vis, target]);
  return <span ref={ref}>{count.toLocaleString('en')}{suffix}</span>;
}

const services = [
  { icon: 'mdi:home-outline',    title: 'تنظيف المنازل',       desc: 'تنظيف شامل ومتخصص لكل ركن في منزلك بأحدث الأجهزة والمواد الآمنة.' },
  { icon: 'mdi:office-building', title: 'تنظيف المكاتب',       desc: 'بيئة عمل نظيفة ومنظمة تعزز الإنتاجية وتترك انطباعاً احترافياً.' },
  { icon: 'mdi:sofa-outline',    title: 'تنظيف المفروشات',     desc: 'إزالة البقع والأتربة وتعقيم السجاد والأثاث بتقنيات البخار الحديثة.' },
  { icon: 'mdi:water-pump',      title: 'تنظيف الواجهات',      desc: 'تلميع وتنظيف الزجاج والواجهات الخارجية لإعطاء مبناك مظهراً رائعاً.' },
  { icon: 'mdi:broom',           title: 'تنظيف ما بعد البناء', desc: 'إزالة آثار البناء والدهان والغبار لتسليمك مكاناً جاهزاً للسكن.' },
  { icon: 'mdi:spray-bottle',    title: 'التعقيم والتطهير',    desc: 'حماية شاملة ضد الجراثيم والبكتيريا بمواد معتمدة وصديقة للبيئة.' },
];

const testimonials = [
  { name: 'أم محمد الحلبي',   text: 'خدمة ممتازة وفريق محترف جداً. المنزل أصبح كأنه جديد!', stars: 5 },
  { name: 'م. خالد عمر',      text: 'سرعة في الخدمة واحترافية عالية. أنصح بهم بشدة لتنظيف المكاتب.', stars: 5 },
  { name: 'سيدة البيت — حلب', text: 'الفريق دقيق ومنظم، والنتائج فاقت توقعاتي. شكراً حوسة ونص!', stars: 5 },
];

const stats = [
  { value: 1200, suffix: '+', label: 'عميل راضٍ',   icon: 'mdi:account-group'     },
  { value: 5,    suffix: '+', label: 'سنوات خبرة',  icon: 'mdi:trophy-outline'    },
  { value: 98,   suffix: '%', label: 'نسبة الرضا',  icon: 'mdi:star-outline'      },
  { value: 50,   suffix: '+', label: 'موظف متخصص',  icon: 'mdi:account-hard-hat'  },
];

const whyItems = [
  { icon: 'mdi:account-cog',      title: 'فريق مؤهل ومدرّب',         desc: 'جميع موظفينا خضعوا لتدريب احترافي متخصص' },
  { icon: 'mdi:leaf-circle',      title: 'مواد آمنة وصديقة للبيئة',  desc: 'نستخدم منظفات معتمدة لا تضر أسرتك أو بيئتك' },
  { icon: 'mdi:clock-check',      title: 'دقة في المواعيد',           desc: 'نلتزم بوقتك ونصل دائماً في الوقت المحدد' },
  { icon: 'mdi:tag-outline',      title: 'أسعار تنافسية شفافة',      desc: 'عروض أسعار واضحة بدون أي تكاليف مخفية' },
];

const trustBadges = [
  { icon: 'mdi:shield-check', text: 'خدمة مضمونة'         },
  { icon: 'mdi:clock-fast',   text: 'استجابة سريعة'       },
  { icon: 'mdi:leaf',         text: 'مواد صديقة للبيئة'   },
];

export default function Home() {
  const [heroRef,     heroVis]     = useReveal(0.1);
  const [servicesRef, servicesVis] = useReveal(0.15);
  const [statsRef,    statsVis]    = useReveal(0.2);
  const [whyRef,      whyVis]      = useReveal(0.15);
  const [testimRef,   testimVis]   = useReveal(0.15);
  const [ctaRef,      ctaVis]      = useReveal(0.2);
  const [activeTest,  setActiveTest] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveTest(v => (v + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <main style={{ paddingTop: 80 }}>

      {/* ═══ HERO ═══ */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--white)' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: "url('/images/hero_apartment.png')", backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.35)', zIndex: 0 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(13,155,138,0.75) 0%, rgba(91,184,212,0.5) 50%, rgba(0,0,0,0.3) 100%)', zIndex: 1 }} />

        <div className="container" ref={heroRef} style={{ position: 'relative', zIndex: 2, padding: 'clamp(4rem,10vw,8rem) clamp(1rem,4vw,2.5rem)', maxWidth: 900 }}>
          {/* Badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.18)', border: '1px solid rgba(141,198,63,0.4)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1.5rem', animation: heroVis ? 'fadeInUp 0.6s ease both' : 'none' }}>
            <Icon icon="mdi:star" size={16} color="var(--lime)" />خدمات تنظيف احترافية من حلب
          </div>

          {/* Slogan */}
          <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2.2rem, 5.5vw, 4rem)', lineHeight: 1.15, marginBottom: '1.25rem', animation: heroVis ? 'fadeInUp 0.7s 0.1s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            خَلّي التنظيف علينا..
            <br />
            <span style={{ background: 'linear-gradient(135deg, var(--lime), #b8e05a)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>والراحة عليك.</span>
          </h1>

          {/* Tagline */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem', animation: heroVis ? 'fadeInUp 0.7s 0.2s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            {['السرعة', 'المرونة', 'الإبداع'].map((tag, i) => (
              <React.Fragment key={tag}>
                <span style={{ color: 'var(--lime)', fontWeight: 700, fontSize: 'clamp(0.9rem, 2.5vw, 1.15rem)' }}>{tag}</span>
                {i < 2 && <span style={{ color: 'rgba(255,255,255,0.4)', fontWeight: 300 }}>•</span>}
              </React.Fragment>
            ))}
          </div>

          {/* Intro */}
          <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', lineHeight: 1.9, maxWidth: 640, marginBottom: '2.5rem', animation: heroVis ? 'fadeInUp 0.7s 0.3s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            من قلب حلب، نُعيد تعريف مفهوم العناية بالمنزل. حوسة ونص هي شريكك الموثوق لخلق بيئة صحية، منظمة، ومريحة.
          </p>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: heroVis ? 'fadeInUp 0.7s 0.4s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            <Link to="/contact" className="btn btn-lime btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:phone-in-talk" size={20} />اطلب خدمتك الآن
            </Link>
            <Link to="/about" className="btn btn-outline-white btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              تعرف علينا<Icon icon="mdi:arrow-left" size={20} />
            </Link>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '3rem', animation: heroVis ? 'fadeInUp 0.7s 0.55s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            {trustBadges.map(b => (
              <div key={b.text} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                <Icon icon={b.icon} size={18} color="var(--lime)" />{b.text}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', animation: 'float 2.5s ease-in-out infinite' }}>
          <span>اكتشف المزيد</span>
          <Icon icon="mdi:chevron-down" size={22} color="rgba(255,255,255,0.6)" />
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section style={{ background: 'var(--white)', padding: '3rem 0', borderBottom: '1px solid var(--gray-100)' }} ref={statsRef}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                style={{ background: 'var(--white)', border: '1px solid var(--gray-100)', borderRadius: 'var(--radius-lg)', padding: '1.75rem 1.5rem', textAlign: 'center', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)', borderTop: '4px solid var(--teal)', animation: statsVis ? `fadeInUp 0.6s ${i * 0.1}s ease both` : 'none' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <Icon icon={s.icon} size={28} color="var(--lime)" />
                </div>
                <div style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--teal)', lineHeight: 1 }}>
                  <Counter target={s.value} suffix={s.suffix} />
                </div>
                <div style={{ color: 'var(--gray-500)', fontWeight: 600, marginTop: '0.4rem', fontSize: '0.95rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SERVICES ═══ */}
      <section className="section-padding bg-off-white" ref={servicesRef}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="section-label section-label-lime" style={{ margin: '0 auto 1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:broom" size={16} color="var(--lime-dark)" />خدماتنا
            </div>
            <h2 className="text-section-title" style={{ color: 'var(--gray-900)', marginBottom: '1rem' }}>ما الذي نقدمه لك؟</h2>
            <div className="divider divider-center" />
            <p className="text-body-lg text-gray" style={{ maxWidth: 540, margin: '0 auto' }}>حلول تنظيف شاملة تناسب كل احتياجاتك المنزلية والتجارية بأعلى معايير الجودة</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {services.map((s, i) => (
              <div key={s.title} className="card" style={{ padding: '2rem', animation: servicesVis ? `fadeInUp 0.6s ${i * 0.1}s ease both` : 'none', opacity: servicesVis ? undefined : 0 }}>
                <div className="icon-badge" style={{ marginBottom: '1.25rem' }}>
                  <Icon icon={s.icon} size={32} color="var(--lime)" />
                </div>
                <h3 className="text-card-title" style={{ marginBottom: '0.6rem', color: 'var(--gray-900)' }}>{s.title}</h3>
                <p className="text-body text-gray">{s.desc}</p>
                <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--gray-100)' }}>
                  <Link to="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--teal)', fontWeight: 600, fontSize: '0.9rem' }}>
                    اعرف المزيد<Icon icon="mdi:arrow-left" size={16} color="var(--teal)" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/services" className="btn btn-primary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              تصفح جميع خدماتنا<Icon icon="mdi:arrow-left" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section className="section-padding" ref={whyRef}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            {/* Image */}
            <div style={{ position: 'relative', animation: whyVis ? 'scaleIn 0.8s ease both' : 'none', opacity: whyVis ? undefined : 0 }}>
              <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', aspectRatio: '4/5' }}>
                <img src="/images/services_cleaning.png" alt="فريق التنظيف" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', background: 'white', borderRadius: 'var(--radius-md)', padding: '1rem 1.25rem', boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 44, height: 44, background: 'linear-gradient(135deg, var(--teal), var(--lime))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon icon="mdi:shield-check" size={24} color="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: 'var(--gray-900)', fontSize: '1.1rem' }}>100%</div>
                    <div style={{ color: 'var(--gray-500)', fontSize: '0.8rem' }}>ضمان الجودة</div>
                  </div>
                </div>
              </div>
              <div style={{ position: 'absolute', top: '-2rem', left: '-2rem', width: 160, height: 160, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal-light), var(--lime-light))', zIndex: -1 }} />
            </div>

            {/* Text */}
            <div style={{ animation: whyVis ? 'fadeInUp 0.8s 0.2s ease both' : 'none', opacity: whyVis ? undefined : 0 }}>
              <div className="section-label">لماذا نحن؟</div>
              <h2 className="text-section-title" style={{ margin: '1rem 0' }}>
                ليس مجرد تنظيف —<br />
                <span className="gradient-text">تجربة استثنائية</span>
              </h2>
              <div className="divider" />
              <p className="text-body-lg text-gray" style={{ marginBottom: '2rem' }}>
                نحن نؤمن بأن منزلك يستحق أفضل رعاية. فريقنا المدرّب يستخدم أحدث المعدات ومواد آمنة لعائلتك وللبيئة.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {whyItems.map(item => (
                  <div key={item.title} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 'var(--radius-md)', background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon icon={item.icon} size={26} color="var(--lime)" />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.2rem' }}>{item.title}</div>
                      <div style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '2.5rem' }}>
                <Link to="/contact" className="btn btn-primary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  احجز موعدك مجاناً
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section-padding" ref={testimRef} style={{ background: 'linear-gradient(135deg, var(--teal) 0%, #0b7a6e 50%, var(--sky) 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.06, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='40' cy='40' r='3' fill='%23ffffff'/%3E%3C/svg%3E\")" }} />
        <div className="container" style={{ position: 'relative' }}>
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.2)', border: '1px solid rgba(141,198,63,0.4)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1rem' }}>
              <Icon icon="mdi:chat-quote" size={16} color="var(--lime)" />آراء عملائنا
            </div>
            <h2 className="text-section-title text-white" style={{ marginBottom: '0.5rem' }}>ماذا يقول عنا عملاؤنا؟</h2>
            <div className="divider divider-center" />
          </div>

          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{ display: i === activeTest ? 'block' : 'none', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: 'var(--radius-xl)', padding: 'clamp(2rem,4vw,3rem)', border: '1px solid rgba(255,255,255,0.2)', textAlign: 'center', animation: 'scaleIn 0.5s ease both' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Icon icon="mdi:format-quote-open" size={48} color="var(--lime)" />
                </div>
                <p style={{ color: 'white', fontSize: 'clamp(1rem,2.5vw,1.25rem)', lineHeight: 1.8, marginBottom: '1.5rem' }}>{t.text}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '0.75rem' }}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Icon key={j} icon="mdi:star" size={20} color="var(--lime)" />
                  ))}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600 }}>— {t.name}</div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setActiveTest(i)} style={{ width: i === activeTest ? 28 : 10, height: 10, borderRadius: 'var(--radius-full)', background: i === activeTest ? 'var(--lime)' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'var(--transition)' }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BOTTOM CTA ═══ */}
      <section className="section-padding" ref={ctaRef}>
        <div className="container">
          <div style={{ background: 'var(--gray-900)', borderRadius: 'var(--radius-xl)', padding: 'clamp(2.5rem,5vw,4rem)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center', position: 'relative', overflow: 'hidden', animation: ctaVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: ctaVis ? undefined : 0 }}>
            <div style={{ position: 'absolute', top: '-4rem', left: '-4rem', width: 200, height: 200, borderRadius: '50%', background: 'rgba(13,155,138,0.15)' }} />
            <div style={{ position: 'absolute', bottom: '-3rem', right: '-3rem', width: 160, height: 160, borderRadius: '50%', background: 'rgba(141,198,63,0.1)' }} />
            <div>
              <h2 style={{ color: 'white', fontWeight: 800, fontSize: 'clamp(1.5rem,3vw,2.2rem)', marginBottom: '0.75rem' }}>
                جاهز للبدء؟<br /><span style={{ color: 'var(--lime)' }}>تواصل معنا اليوم!</span>
              </h2>
              <p style={{ color: 'var(--gray-300)', lineHeight: 1.8 }}>احصل على استشارة مجانية وعرض سعر بدون أي التزام.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
              <Link to="/contact" className="btn btn-primary btn-lg" style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon icon="mdi:phone-in-talk" size={20} />اطلب عرض السعر
              </Link>
              <a href="tel:+963210000000" className="btn btn-outline-white btn-lg" style={{ justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon icon="mdi:whatsapp" size={20} />واتساب مباشر
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}