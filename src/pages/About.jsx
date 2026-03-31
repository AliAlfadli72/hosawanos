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

const timeline = [
  { year: '2019', icon: 'mdi:flag-outline',    title: 'الانطلاقة',           desc: 'بدأنا أولى خطواتنا بفريق صغير وحلم كبير في قلب حلب'  },
  { year: '2020', icon: 'mdi:trending-up',     title: 'التوسع',              desc: 'وسّعنا نطاق خدماتنا لتشمل المؤسسات والشركات'          },
  { year: '2022', icon: 'mdi:award-outline',   title: 'الجودة والشراكات',    desc: 'حصلنا على شراكات مع موردين معتمدين للمواد الآمنة'      },
  { year: '2024', icon: 'mdi:rocket-launch',   title: 'الريادة الإقليمية',  desc: 'تجاوزنا حاجز 1,000 عميل راضٍ في حلب وريفها'           },
];

const teamMembers = [
  { name: 'م. أحمد الخالد',   role: 'المدير التنفيذي',       icon: 'mdi:account-tie'       },
  { name: 'م. سامر العلي',    role: 'مدير العمليات',          icon: 'mdi:cog'               },
  { name: 'نور الحسن',        role: 'مديرة خدمة العملاء',    icon: 'mdi:headset'           },
  { name: 'خالد الموسى',      role: 'مشرف الجودة',            icon: 'mdi:shield-check'      },
];

const values = [
  { icon: 'mdi:shield-half-full', title: 'الثقة والأمانة',     desc: 'نضع ثقة عملائنا فوق كل اعتبار', color: 'var(--teal)' },
  { icon: 'mdi:star-circle',      title: 'التميز والجودة',     desc: 'لا نتساهل في تقديم أقل من الأفضل', color: 'var(--lime-dark)' },
  { icon: 'mdi:leaf',              title: 'المسؤولية البيئية', desc: 'نلتزم بمواد آمنة وصديقة للبيئة', color: 'var(--sky)' },
  { icon: 'mdi:handshake',        title: 'الشراكة الحقيقية',  desc: 'نبني علاقات طويلة الأمد مع عملائنا', color: 'var(--teal)' },
];

export default function About() {
  const [heroRef, heroVis]     = useReveal(0.1);
  const [storyRef, storyVis]   = useReveal(0.15);
  const [timeRef, timeVis]     = useReveal(0.1);
  const [teamRef, teamVis]     = useReveal(0.1);
  const [valuesRef, valuesVis] = useReveal(0.1);

  return (
    <main style={{ paddingTop: 80 }}>

      {/* HERO */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '60vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--gray-900)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img src="/images/about_aleppo.png" alt="حلب" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(13,155,138,0.7) 0%, rgba(0,0,0,0.5) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: 'clamp(5rem,10vw,8rem) clamp(1rem,4vw,2.5rem)' }}>
          <div style={{ animation: heroVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.2)', border: '1px solid rgba(141,198,63,0.4)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              <Icon icon="mdi:information" size={16} color="var(--lime)" />من نحن
            </div>
            <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,3.8rem)', marginBottom: '1.25rem', lineHeight: 1.2 }}>
              قصتنا من قلب<br /><span style={{ color: 'var(--lime)' }}>حلب العريقة</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(1rem,2.5vw,1.2rem)', maxWidth: 640, lineHeight: 1.9 }}>
              ولدنا من شغف حقيقي بخلق بيئات نظيفة ومريحة، ونمونا على قيم الثقة والاحترافية في كل تفصيلة من عملنا.
            </p>
          </div>
        </div>
        {/* Logo watermark */}
        <div style={{ position: 'absolute', left: '5%', top: '50%', transform: 'translateY(-50%)', opacity: 0.07, zIndex: 1 }}>
          <img src="/images/logo.png" alt="" style={{ height: 220, width: 'auto', filter: 'brightness(10)' }} />
        </div>
      </section>

      {/* STORY */}
      <section className="section-padding" ref={storyRef}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div style={{ animation: storyVis ? 'fadeInUp 0.8s ease both' : 'none', opacity: storyVis ? undefined : 0 }}>
              <div className="section-label">قصتنا</div>
              <h2 className="text-section-title" style={{ margin: '1rem 0' }}>من فكرة إلى<br /><span className="gradient-text">مرجع موثوق</span></h2>
              <div className="divider" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.5rem' }}>
                <p style={{ color: 'var(--gray-600)', lineHeight: 1.9, fontSize: '1rem' }}>
                  بدأت حوسة ونص عام 2019 بفريق صغير وحلم كبير: تقديم خدمة تنظيف احترافية تُسعد كل من يتعامل معنا. في حلب، المدينة التي تعلمنا فيها معنى الصمود والإبداع، قررنا أن نثبت أن الجودة ممكنة رغم كل شيء.
                </p>
                <p style={{ color: 'var(--gray-600)', lineHeight: 1.9, fontSize: '1rem' }}>
                  اليوم، بفضل ثقة أكثر من 1,200 عميل، أصبحنا الاختيار الأول لمن يبحث عن خدمة تنظيف موثوقة ومتكاملة في حلب وريفها.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                {[{ n: '1,200+', l: 'عميل راضٍ' }, { n: '5+', l: 'سنوات خبرة' }, { n: '50+', l: 'موظف' }].map(s => (
                  <div key={s.l} style={{ background: 'var(--teal-light)', padding: '1rem 1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--gray-200)' }}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--teal)' }}>{s.n}</div>
                    <div style={{ color: 'var(--gray-500)', fontSize: '0.85rem', fontWeight: 600 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative', animation: storyVis ? 'scaleIn 0.8s 0.2s ease both' : 'none', opacity: storyVis ? undefined : 0 }}>
              <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)', aspectRatio: '4/5' }}>
                <img src="/images/about_aleppo.png" alt="حلب" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', background: 'white', borderRadius: 'var(--radius-md)', padding: '1rem 1.5rem', boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Icon icon="mdi:map-marker" size={28} color="var(--teal)" />
                <div>
                  <div style={{ fontWeight: 800, color: 'var(--gray-900)', fontSize: '0.95rem' }}>حلب، سوريا</div>
                  <div style={{ color: 'var(--gray-500)', fontSize: '0.8rem' }}>مركز العمليات الرئيسي</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding bg-off-white" ref={timeRef}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="section-label section-label-lime" style={{ margin: '0 auto 1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:timeline" size={16} color="var(--lime-dark)" />مسيرتنا
            </div>
            <h2 className="text-section-title">رحلة النجاح</h2>
            <div className="divider divider-center" />
          </div>
          <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
            <div style={{ position: 'absolute', right: '50%', top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, var(--teal), var(--lime))', transform: 'translateX(50%)' }} />
            {timeline.map((item, i) => (
              <div
                key={item.year}
                style={{ display: 'grid', gridTemplateColumns: '1fr 60px 1fr', alignItems: 'flex-start', gap: '1.5rem', marginBottom: '3rem', animation: timeVis ? `fadeInUp 0.6s ${i * 0.15}s ease both` : 'none', opacity: timeVis ? undefined : 0 }}
              >
                {i % 2 === 0 ? (
                  <>
                    <div style={{ textAlign: 'left', paddingLeft: '1.5rem' }}>
                      <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--gray-100)' }}>
                        <h3 style={{ fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.4rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), var(--lime))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', zIndex: 1 }}>
                        <Icon icon={item.icon} size={24} color="white" />
                      </div>
                      <div style={{ fontWeight: 800, color: 'var(--teal)', marginTop: '0.5rem', fontSize: '1.1rem' }}>{item.year}</div>
                    </div>
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, var(--lime), var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)', zIndex: 1 }}>
                        <Icon icon={item.icon} size={24} color="white" />
                      </div>
                      <div style={{ fontWeight: 800, color: 'var(--teal)', marginTop: '0.5rem', fontSize: '1.1rem' }}>{item.year}</div>
                    </div>
                    <div style={{ textAlign: 'right', paddingRight: '1.5rem' }}>
                      <div style={{ background: 'white', padding: '1.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--gray-100)' }}>
                        <h3 style={{ fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.4rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem', lineHeight: 1.7 }}>{item.desc}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-padding" ref={teamRef}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div className="section-label" style={{ margin: '0 auto 1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:account-group" size={16} color="var(--teal)" />فريقنا
            </div>
            <h2 className="text-section-title">العقول التي تقود النجاح</h2>
            <div className="divider divider-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {teamMembers.map((m, i) => (
              <div
                key={m.name}
                style={{ textAlign: 'center', padding: '2.5rem 1.5rem', background: 'var(--white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)', animation: teamVis ? `fadeInUp 0.6s ${i * 0.1}s ease both` : 'none', opacity: teamVis ? undefined : 0 }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
              >
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), var(--lime))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', boxShadow: '0 4px 20px rgba(13,155,138,0.3)' }}>
                  <Icon icon={m.icon} size={38} color="white" />
                </div>
                <h3 style={{ fontWeight: 800, color: 'var(--gray-900)', fontSize: '1.1rem', marginBottom: '0.35rem' }}>{m.name}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-padding" ref={valuesRef} style={{ background: 'linear-gradient(135deg, var(--gray-900) 0%, #1a2a2a 100%)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.15)', border: '1px solid rgba(141,198,63,0.3)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1rem' }}>
              <Icon icon="mdi:heart-outline" size={16} color="var(--lime)" />قيمنا
            </div>
            <h2 className="text-section-title text-white">ما الذي يُميزنا؟</h2>
            <div className="divider divider-center" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {values.map((v, i) => (
              <div key={v.title} style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', borderRadius: 'var(--radius-lg)', padding: '2rem', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', transition: 'var(--transition)', animation: valuesVis ? `fadeInUp 0.6s ${i * 0.1}s ease both` : 'none', opacity: valuesVis ? undefined : 0 }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-6px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', background: 'rgba(13,155,138,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                  <Icon icon={v.icon} size={32} color="var(--lime)" />
                </div>
                <h3 style={{ fontWeight: 800, color: 'white', marginBottom: '0.6rem' }}>{v.title}</h3>
                <p style={{ color: 'var(--gray-300)', fontSize: '0.9rem', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/contact" className="btn btn-lime btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:phone-in-talk" size={20} />تواصل معنا الآن
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}