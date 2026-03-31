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

const servicesData = [
  { id: 1, icon: 'mdi:home-outline', title: 'تنظيف المنازل', short: 'تنظيف شامل ومتخصص لكل ركن في منزلك', desc: 'نقدم خدمة تنظيف منازل متكاملة تشمل الغرف، المطبخ، الحمامات، والمداخل. نستخدم أحدث الأجهزة والمواد الآمنة التي لا تضر عائلتك أو حيواناتك الأليفة.', features: ['تنظيف الأرضيات والسيراميك', 'تلميع الزجاج والنوافذ', 'تنظيف المطبخ والأجهزة', 'تعقيم الحمامات', 'تنظيف الغبار والرفوف'], price: 'يبدأ من 5,000 ل.س', badge: 'الأكثر طلباً' },
  { id: 2, icon: 'mdi:office-building-outline', title: 'تنظيف المكاتب', short: 'بيئة عمل نظيفة تعزز إنتاجية موظفيك', desc: 'خدمة تنظيف مكاتب شاملة مصممة للشركات والمؤسسات. نعمل وفق جداول مرنة تتناسب مع دوام عملك ولا تعطل سير العمل.', features: ['تنظيف الطوابير والممرات', 'تعقيم أسطح العمل', 'تنظيف المطابخ والاستراحات', 'إدارة القمامة', 'تنظيف دورات المياه'], price: 'يبدأ من 8,000 ل.س', badge: null },
  { id: 3, icon: 'mdi:sofa-outline', title: 'تنظيف المفروشات والسجاد', short: 'إزالة البقع والأتربة بتقنيات البخار', desc: 'نستخدم أحدث أجهزة البخار وتقنيات الضغط العالي لإزالة أعمق الأوساخ والبقع العنيدة من سجادك وكنبك ومفروشاتك.', features: ['تنظيف السجاد بالبخار', 'إزالة البقع العنيدة', 'تنظيف الكنب والأرائك', 'معالجة الروائح', 'تجفيف سريع'], price: 'يبدأ من 3,500 ل.س', badge: null },
  { id: 4, icon: 'mdi:window-maximize', title: 'تنظيف الواجهات والزجاج', short: 'تلميع الواجهات الخارجية لمبناك', desc: 'فريق متخصص في تنظيف الواجهات الزجاجية للمباني التجارية والسكنية. نستخدم معدات احترافية وتقنيات آمنة للعمل على الارتفاعات المختلفة.', features: ['تنظيف الأسطح الزجاجية', 'معالجة الاتساخات العنيدة', 'تنظيف المداخل', 'ضمان الجودة'], price: 'سعر حسب الطلب', badge: null },
  { id: 5, icon: 'mdi:broom', title: 'تنظيف ما بعد البناء', short: 'تسليمك مكاناً جاهزاً للسكن أو العمل', desc: 'خدمة متخصصة لإزالة آثار البناء والدهان وغبار الإسمنت والمواد اللاصقة. نعمل بسرعة واحترافية لتسليمك مكانك نظيفاً.', features: ['إزالة غبار الإسمنت', 'تنظيف آثار الدهان', 'إزالة بقايا الغراء', 'تنظيف عميق للأرضيات', 'ترتيب وتنظيم الفضاء'], price: 'سعر حسب المساحة', badge: 'جديد' },
  { id: 6, icon: 'mdi:spray-bottle', title: 'التعقيم والتطهير', short: 'حماية شاملة ضد الجراثيم والبكتيريا', desc: 'نوفر خدمة تعقيم شامل باستخدام مواد معتمدة تُقضي على 99.9% من البكتيريا والفيروسات. مناسب للمنازل، العيادات، المطاعم، والمدارس.', features: ['تعقيم بالمواد المعتمدة', 'مكافحة الحشرات والبكتيريا', 'إزالة العفن والرطوبة', 'معالجة الهواء الداخلي', 'شهادة ضمان التعقيم'], price: 'يبدأ من 6,000 ل.س', badge: 'موصى به' },
];

export default function Services() {
  const [heroRef, heroVis] = useReveal(0.1);
  const [gridRef, gridVis] = useReveal(0.1);
  const [selected, setSelected] = useState(null);

  const openModal  = s => { setSelected(s); document.body.style.overflow = 'hidden'; };
  const closeModal = ()  => { setSelected(null); document.body.style.overflow = ''; };

  return (
    <main style={{ paddingTop: 80 }}>

      {/* HERO */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '55vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'linear-gradient(135deg, var(--teal) 0%, var(--sky) 60%, #0b7a6e 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='2' fill='%23ffffff'/%3E%3C/svg%3E\")" }} />
        <div style={{ position: 'absolute', inset: 0 }}>
          <img src="/images/services_cleaning.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }} />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: 'clamp(5rem,10vw,8rem) clamp(1rem,4vw,2.5rem)' }}>
          <div style={{ animation: heroVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.2)', border: '1px solid rgba(141,198,63,0.4)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              <Icon icon="mdi:broom" size={16} color="var(--lime)" />خدماتنا
            </div>
            <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2rem,5vw,3.5rem)', marginBottom: '1rem', lineHeight: 1.2 }}>
              خدمات تنظيف احترافية<br /><span style={{ color: 'var(--lime)' }}>لكل احتياجاتك</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(1rem,2.5vw,1.2rem)', maxWidth: 600, lineHeight: 1.8 }}>
              نقدم مجموعة شاملة من خدمات التنظيف والعناية للمنازل والشركات في حلب.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="section-padding" ref={gridRef}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {servicesData.map((s, i) => (
              <div
                key={s.id}
                style={{ background: 'var(--white)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--gray-100)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', transition: 'var(--transition)', animation: gridVis ? `fadeInUp 0.6s ${i * 0.08}s ease both` : 'none', opacity: gridVis ? undefined : 0, cursor: 'pointer', position: 'relative' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.borderColor = 'var(--teal-light)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--gray-100)'; }}
                onClick={() => openModal(s)}
              >
                {s.badge && (
                  <div style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', background: 'linear-gradient(135deg, var(--lime), var(--lime-dark))', color: 'white', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 700 }}>{s.badge}</div>
                )}
                <div style={{ height: 6, background: 'linear-gradient(90deg, var(--teal), var(--lime))' }} />
                <div style={{ padding: '2rem' }}>
                  <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <Icon icon={s.icon} size={32} color="var(--lime)" />
                  </div>
                  <h2 style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--gray-900)', marginBottom: '0.5rem' }}>{s.title}</h2>
                  <p style={{ color: 'var(--gray-500)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{s.short}</p>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
                    {s.features.slice(0, 3).map(f => (
                      <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-700)', fontSize: '0.875rem' }}>
                        <Icon icon="mdi:check-circle" size={18} color="var(--teal)" />{f}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.25rem', borderTop: '1px solid var(--gray-100)' }}>
                    <span style={{ color: 'var(--teal)', fontWeight: 700, fontSize: '0.95rem' }}>{s.price}</span>
                    <button
                      style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--teal)', fontWeight: 600, fontSize: '0.9rem', background: 'var(--teal-light)', border: 'none', padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', cursor: 'pointer', transition: 'var(--transition)', fontFamily: 'var(--font-main)' }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--teal)'; e.currentTarget.style.color = 'white'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--teal-light)'; e.currentTarget.style.color = 'var(--teal)'; }}
                    >
                      اعرف المزيد<Icon icon="mdi:arrow-left" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div style={{ marginTop: '4rem', background: 'linear-gradient(135deg, var(--teal-light), var(--lime-light))', borderRadius: 'var(--radius-xl)', padding: 'clamp(2rem,4vw,3rem)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', alignItems: 'center', border: '1px solid var(--gray-200)' }}>
            <div>
              <h3 style={{ fontWeight: 800, fontSize: 'clamp(1.3rem,3vw,1.8rem)', color: 'var(--gray-900)', marginBottom: '0.5rem' }}>لم تجد ما تبحث عنه؟</h3>
              <p style={{ color: 'var(--gray-500)', lineHeight: 1.7 }}>تواصل معنا وسنصمم لك حلاً مخصصاً يناسب احتياجاتك</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-primary btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon icon="mdi:phone-in-talk" size={20} />تواصل معنا
              </Link>
              <a href="tel:+963210000000" className="btn btn-outline btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon icon="mdi:whatsapp" size={20} />واتساب
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div onClick={closeModal} style={{ position: 'fixed', inset: 0, zIndex: 2000, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: 'var(--radius-xl)', maxWidth: 600, width: '100%', maxHeight: '90vh', overflowY: 'auto', animation: 'scaleIn 0.3s ease both', position: 'relative' }}>
            <div style={{ height: 8, background: 'linear-gradient(90deg, var(--teal), var(--lime))' }} />
            <div style={{ padding: 'clamp(1.5rem,4vw,2.5rem)' }}>
              <button onClick={closeModal} style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', background: 'var(--gray-100)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'var(--transition)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--gray-200)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--gray-100)'; }}
              >
                <Icon icon="mdi:close" size={20} color="var(--gray-700)" />
              </button>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem', marginBottom: '1.5rem' }}>
                <div style={{ width: 64, height: 64, borderRadius: 'var(--radius-md)', background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon icon={selected.icon} size={32} color="var(--lime)" />
                </div>
                <div>
                  <h2 style={{ fontWeight: 800, fontSize: '1.5rem', color: 'var(--gray-900)' }}>{selected.title}</h2>
                  <p style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.25rem' }}>{selected.price}</p>
                </div>
              </div>
              <p style={{ color: 'var(--gray-600)', lineHeight: 1.85, marginBottom: '1.75rem' }}>{selected.desc}</p>
              <h4 style={{ fontWeight: 700, color: 'var(--gray-900)', marginBottom: '1rem' }}>ما يشمله:</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
                {selected.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gray-700)' }}>
                    <Icon icon="mdi:check-circle" size={20} color="var(--lime)" />{f}
                  </li>
                ))}
              </ul>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary" onClick={closeModal} style={{ flex: 1, justifyContent: 'center', display: 'flex', alignItems: 'center' }}>اطلب هذه الخدمة</Link>
                <button onClick={closeModal} className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>رجوع</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}