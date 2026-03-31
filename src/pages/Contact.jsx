import React, { useEffect, useRef, useState } from 'react';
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

const contactInfo = [
  { icon: 'mdi:map-marker',    title: 'عنواننا',         value: 'حلب، سوريا — المنطقة الصناعية الحرة، الاستثمار الرابع',  color: 'var(--teal)'     },
  { icon: 'mdi:phone-in-talk', title: 'اتصل بنا',        value: '+963 21 000 0000',                                        color: 'var(--lime-dark)' },
  { icon: 'mdi:whatsapp',      title: 'واتساب',           value: '+963 9XX XXX XXX',                                        color: 'var(--sky)'      },
  { icon: 'mdi:email-outline', title: 'البريد الإلكتروني', value: 'info@hosawanos.com',                                      color: 'var(--teal)'     },
  { icon: 'mdi:clock-outline', title: 'ساعات العمل',      value: 'السبت – الخميس: 8 صباحاً – 8 مساءً',                    color: 'var(--lime-dark)' },
];

const faqs = [
  { q: 'كم يستغرق تنظيف المنزل عادةً؟',             a: 'يعتمد على حجم المنزل. المنزل العادي (3 غرف) يستغرق 2–4 ساعات. نُحدد الوقت بدقة بعد معرفة تفاصيلك.'  },
  { q: 'هل مواد التنظيف آمنة على الأطفال والحيوانات؟', a: 'نعم بالكامل. نستخدم منتجات معتمدة دولياً وصديقة للأطفال والحيوانات الأليفة وللبيئة.'               },
  { q: 'هل تقدمون خدمة في نفس اليوم؟',              a: 'نسعى دائماً للاستجابة السريعة. تواصل معنا وسنحاول تلبية طلبك في أقرب وقت ممكن.'                    },
  { q: 'هل يمكنني إلغاء الموعد أو تأجيله؟',         a: 'بالطبع. يمكنك التعديل أو الإلغاء قبل 24 ساعة دون أي رسوم.'                                          },
];

export default function Contact() {
  const [heroRef, heroVis]   = useReveal(0.1);
  const [formRef, formVis]   = useReveal(0.1);
  const [faqRef, faqVis]     = useReveal(0.1);
  const [openFaq, setOpenFaq]   = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())      errs.name    = 'الاسم مطلوب';
    if (!form.phone.trim())     errs.phone   = 'رقم الهاتف مطلوب';
    if (!form.service)          errs.service = 'اختر نوع الخدمة';
    if (!form.message.trim())   errs.message = 'الرسالة مطلوبة';
    return errs;
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const inputStyle = (field) => ({
    width: '100%', padding: '0.875rem 1rem', borderRadius: 'var(--radius-md)',
    border: `1.5px solid ${errors[field] ? 'var(--error)' : 'var(--gray-200)'}`,
    fontFamily: 'var(--font-main)', fontSize: '1rem', color: 'var(--gray-800)',
    background: 'var(--white)', outline: 'none', transition: 'var(--transition)',
    boxSizing: 'border-box',
  });

  return (
    <main style={{ paddingTop: 80 }}>

      {/* HERO */}
      <section ref={heroRef} style={{ position: 'relative', minHeight: '52vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'linear-gradient(135deg, #0b2f2b 0%, var(--teal) 50%, var(--sky) 100%)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img src="/images/contact_office.png" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2 }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(0,0,0,0.5) 0%, transparent 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: 'clamp(5rem,10vw,8rem) clamp(1rem,4vw,2.5rem)' }}>
          <div style={{ animation: heroVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: heroVis ? undefined : 0 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(141,198,63,0.2)', border: '1px solid rgba(141,198,63,0.4)', color: 'var(--lime)', padding: '0.4rem 1.2rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 700, marginBottom: '1.25rem' }}>
              <Icon icon="mdi:phone-in-talk" size={16} color="var(--lime)" />تواصل معنا
            </div>
            <h1 style={{ color: 'white', fontWeight: 900, fontSize: 'clamp(2.2rem,5vw,3.8rem)', marginBottom: '1rem', lineHeight: 1.2 }}>
              كيف نقدر<br /><span style={{ color: 'var(--lime)' }}>نساعدك؟</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(1rem,2.5vw,1.2rem)', maxWidth: 580, lineHeight: 1.9 }}>
              فريقنا جاهز للرد على استفساراتك وتقديم أفضل الحلول لاحتياجاتك.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="section-padding" ref={formRef}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'flex-start' }}>

            {/* FORM */}
            <div style={{ animation: formVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: formVis ? undefined : 0 }}>
              <h2 style={{ fontWeight: 800, fontSize: '1.6rem', color: 'var(--gray-900)', marginBottom: '0.5rem' }}>
                <span className="gradient-text">أرسل لنا رسالة</span>
              </h2>
              <p style={{ color: 'var(--gray-500)', marginBottom: '2rem', fontSize: '0.95rem' }}>سنرد عليك خلال ساعات العمل</p>

              {submitted ? (
                <div style={{ background: 'var(--teal-light)', border: '1px solid var(--teal)', borderRadius: 'var(--radius-lg)', padding: '2.5rem', textAlign: 'center' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), var(--lime))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                    <Icon icon="mdi:check-bold" size={38} color="white" />
                  </div>
                  <h3 style={{ fontWeight: 800, color: 'var(--gray-900)', marginBottom: '0.5rem' }}>تم الإرسال بنجاح!</h3>
                  <p style={{ color: 'var(--gray-600)', lineHeight: 1.7 }}>شكراً {form.name}، سنتواصل معك قريباً.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', service: '', message: '' }); }} className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%' }}>
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>الاسم الكامل *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="محمد العلي" style={inputStyle('name')}
                      onFocus={e => { e.target.style.borderColor = 'var(--teal)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,155,138,0.1)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.name ? 'var(--error)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
                    />
                    {errors.name && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.name}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>رقم الهاتف *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+963 9XX XXX XXX" style={inputStyle('phone')} dir="ltr"
                      onFocus={e => { e.target.style.borderColor = 'var(--teal)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,155,138,0.1)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.phone ? 'var(--error)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
                    />
                    {errors.phone && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.phone}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>نوع الخدمة *</label>
                    <select name="service" value={form.service} onChange={handleChange} style={{ ...inputStyle('service'), appearance: 'none', cursor: 'pointer' }}
                      onFocus={e => { e.target.style.borderColor = 'var(--teal)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,155,138,0.1)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.service ? 'var(--error)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
                    >
                      <option value="">-- اختر الخدمة --</option>
                      <option value="homes">تنظيف المنازل</option>
                      <option value="offices">تنظيف المكاتب</option>
                      <option value="carpets">تنظيف المفروشات والسجاد</option>
                      <option value="facades">تنظيف الواجهات</option>
                      <option value="post-construction">تنظيف ما بعد البناء</option>
                      <option value="sterilization">التعقيم والتطهير</option>
                      <option value="other">أخرى</option>
                    </select>
                    {errors.service && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.service}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem', fontSize: '0.9rem' }}>رسالتك *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="صف لنا احتياجاتك بإيجاز..." style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 120 }}
                      onFocus={e => { e.target.style.borderColor = 'var(--teal)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,155,138,0.1)'; }}
                      onBlur={e => { e.target.style.borderColor = errors.message ? 'var(--error)' : 'var(--gray-200)'; e.target.style.boxShadow = 'none'; }}
                    />
                    {errors.message && <span style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.3rem', display: 'block' }}>{errors.message}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <Icon icon="mdi:send" size={20} />إرسال الرسالة
                  </button>
                </form>
              )}
            </div>

            {/* INFO */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', animation: formVis ? 'fadeInUp 0.7s 0.2s ease both' : 'none', opacity: formVis ? undefined : 0 }}>
              <h2 style={{ fontWeight: 800, fontSize: '1.6rem', color: 'var(--gray-900)', marginBottom: '0.25rem' }}>معلومات التواصل</h2>
              {contactInfo.map(item => (
                <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', background: 'var(--gray-50)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--gray-100)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--teal-light)'; e.currentTarget.style.borderColor = 'var(--teal)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--gray-50)'; e.currentTarget.style.borderColor = 'var(--gray-100)'; }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-sm)', background: 'linear-gradient(135deg, var(--teal), #097a6d)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon icon={item.icon} size={22} color="white" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '0.95rem', marginBottom: '0.2rem' }}>{item.title}</div>
                    <div style={{ color: 'var(--gray-600)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.value}</div>
                  </div>
                </div>
              ))}

              {/* WhatsApp CTA */}
              <a href="https://wa.me/9639XXXXXXXX" target="_blank" rel="noopener noreferrer"
                style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', background: '#25d366', color: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 700, fontSize: '1rem', textDecoration: 'none', transition: 'var(--transition)', boxShadow: '0 4px 16px rgba(37,211,102,0.3)' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#1fba56'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#25d366'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <Icon icon="mdi:whatsapp" size={24} color="white" />تحدث معنا على واتساب
              </a>

              {/* Map placeholder */}
              <div style={{ marginTop: '0.5rem', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--gray-200)', height: 200, background: 'var(--teal-light)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', color: 'var(--teal)' }}>
                <Icon icon="mdi:map" size={48} color="var(--teal)" />
                <span style={{ fontWeight: 700 }}>حلب — المنطقة الصناعية</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-off-white" ref={faqRef}>
        <div className="container" style={{ maxWidth: 800 }}>
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="section-label section-label-lime" style={{ margin: '0 auto 1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Icon icon="mdi:frequently-asked-questions" size={16} color="var(--lime-dark)" />أسئلة شائعة
            </div>
            <h2 className="text-section-title">أسئلة قد تدور في ذهنك</h2>
            <div className="divider divider-center" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', animation: faqVis ? 'fadeInUp 0.7s ease both' : 'none', opacity: faqVis ? undefined : 0 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ background: 'var(--white)', borderRadius: 'var(--radius-lg)', border: `1px solid ${openFaq === i ? 'var(--teal)' : 'var(--gray-200)'}`, overflow: 'hidden', transition: 'var(--transition)', boxShadow: openFaq === i ? 'var(--shadow-sm)' : 'none' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', fontFamily: 'var(--font-main)', gap: '1rem' }}>
                  <span style={{ fontWeight: 700, color: openFaq === i ? 'var(--teal)' : 'var(--gray-900)', fontSize: '1rem', textAlign: 'right' }}>{faq.q}</span>
                  <div style={{ flexShrink: 0, transition: 'transform 0.3s', transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    <Icon icon="mdi:chevron-down" size={22} color={openFaq === i ? 'var(--teal)' : 'var(--gray-400)'} />
                  </div>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 1.5rem 1.25rem', color: 'var(--gray-600)', lineHeight: 1.8, borderTop: '1px solid var(--gray-100)', paddingTop: '1rem' }}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}