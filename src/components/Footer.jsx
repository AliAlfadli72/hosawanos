import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

const footerLinks = {
  'روابط سريعة': [
    { to: '/',         label: 'الرئيسية'   },
    { to: '/services', label: 'خدماتنا'   },
    { to: '/about',    label: 'من نحن'     },
    { to: '/contact',  label: 'تواصل معنا' },
  ],
  'خدماتنا': [
    { label: 'تنظيف المنازل'       },
    { label: 'تنظيف المكاتب'       },
    { label: 'تنظيف السجاد'        },
    { label: 'تنظيف الواجهات'      },
    { label: 'خدمات ما بعد البناء' },
  ],
};

const socials = [
  { icon: 'mdi:facebook',  href: '#', color: '#1877f2' },
  { icon: 'mdi:instagram', href: '#', color: '#e1306c' },
  { icon: 'mdi:whatsapp',  href: '#', color: '#25d366' },
  { icon: 'mdi:twitter',   href: '#', color: '#1da1f2' },
];

const contactItems = [
  { icon: 'mdi:map-marker',    text: 'حلب، سوريا — المنطقة الصناعية الحرة' },
  { icon: 'mdi:phone-in-talk', text: '+963 21 000 0000' },
  { icon: 'mdi:email-outline', text: 'info@hosawanos.com' },
  { icon: 'mdi:clock-outline', text: 'السبت – الخميس: 8ص – 8م' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--gray-900)', color: 'var(--gray-300)', fontFamily: 'var(--font-main)' }}>
      {/* Top CTA band */}
      <div style={{ background: 'linear-gradient(135deg, var(--teal), #0b7a6e)', padding: '2.5rem clamp(1rem,4vw,2.5rem)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <h3 style={{ color: 'white', fontWeight: 800, fontSize: '1.4rem', marginBottom: '0.25rem' }}>هل أنت مستعد للخطوة التالية؟</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1rem' }}>تواصل معنا اليوم واحصل على عرض سعر مجاني</p>
          </div>
          <Link to="/contact" className="btn btn-lime btn-lg" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <Icon icon="mdi:phone-in-talk" size={20} />
            تواصل معنا الآن
          </Link>
        </div>
      </div>

      {/* Main body */}
      <div style={{ padding: '4rem clamp(1rem,4vw,2.5rem) 2rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img src="/images/logo.png" alt="حوسة ونص" style={{ height: 52, width: 'auto', objectFit: 'contain' }} onError={e => { e.target.style.display = 'none'; }} />
            </div>
            <p style={{ lineHeight: 1.8, fontSize: '0.95rem', color: 'var(--gray-300)', marginBottom: '1.5rem' }}>
              من قلب حلب، نُعيد تعريف مفهوم العناية بالمنزل. شريكك الموثوق لبيئة صحية ومنظمة.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {socials.map(s => (
                <a
                  key={s.icon} href={s.href}
                  style={{ width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.08)', color: 'white', transition: 'var(--transition)', border: '1px solid rgba(255,255,255,0.1)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = s.color; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  aria-label={s.icon}
                >
                  <Icon icon={s.icon} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '2px solid var(--teal)' }}>{title}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map(link => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        style={{ color: 'var(--gray-300)', fontSize: '0.95rem', transition: 'var(--transition)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                        onMouseEnter={e => { e.currentTarget.style.color = 'var(--lime)'; e.currentTarget.style.paddingRight = '4px'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = 'var(--gray-300)'; e.currentTarget.style.paddingRight = '0'; }}
                      >
                        <Icon icon="mdi:chevron-left" size={16} color="var(--teal)" />
                        {link.label}
                      </Link>
                    ) : (
                      <span style={{ color: 'var(--gray-300)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Icon icon="mdi:chevron-left" size={16} color="var(--teal)" />
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '2px solid var(--teal)' }}>معلومات التواصل</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactItems.map(item => (
                <li key={item.icon} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: 'linear-gradient(135deg, var(--teal), #097a6d)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <Icon icon={item.icon} size={18} color="white" />
                  </div>
                  <span style={{ color: 'var(--gray-300)', fontSize: '0.9rem', lineHeight: 1.6 }}>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '1.25rem clamp(1rem,4vw,2.5rem)', textAlign: 'center', fontSize: '0.85rem', color: 'var(--gray-500)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span>© {new Date().getFullYear()} حوسة ونص. جميع الحقوق محفوظة.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            صُنع بـ <Icon icon="mdi:heart" size={16} color="var(--teal)" /> في حلب
          </span>
        </div>
      </div>
    </footer>
  );
}