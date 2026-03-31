import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Home     = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const About    = lazy(() => import('./pages/About'));
const Contact  = lazy(() => import('./pages/Contact'));

function PageLoader() {
  return (
    <div
      style={{
        minHeight:      '60vh',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        flexDirection:  'column',
        gap:            '1rem',
      }}
    >
      <div
        style={{
          width:        52,
          height:       52,
          borderRadius: '50%',
          border:       '4px solid var(--teal-light)',
          borderTop:    '4px solid var(--teal)',
          animation:    'spin-slow 0.8s linear infinite',
        }}
      />
      <span style={{ color: 'var(--gray-500)', fontFamily: 'var(--font-main)', fontWeight: 600, fontSize: '0.9rem' }}>
        جاري التحميل...
      </span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about"    element={<About />} />
          <Route path="/contact"  element={<Contact />} />
          <Route path="*"         element={<Home />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}
