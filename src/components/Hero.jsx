import React from 'react';
import { ArrowDown, MessageSquare, Github, Linkedin, Mail, MapPin, Terminal, Sparkles, CheckCircle2, Code2, GraduationCap, Download } from 'lucide-react';
import { personalData } from '../data/personal';

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--nav-height) + 2rem)',
        paddingBottom: '4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative ambient gradient blooms */}
      <div
        style={{
          position: 'absolute',
          top: '12%',
          right: '5%',
          width: '580px',
          height: '580px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, rgba(59, 130, 246, 0.05) 50%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '8%',
          left: '2%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(234, 242, 255, 0.85) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '3.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Text & CTAs */}
          <div style={{ maxWidth: '640px' }}>
            {/* Small Label & Availability Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-color)',
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                boxShadow: 'var(--shadow-xs)',
                marginBottom: '1.5rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--primary-blue)',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    boxShadow: '0 0 8px #10B981',
                  }}
                />
                HELLO, I'M
              </span>
              <span style={{ color: 'var(--border-color)' }}>|</span>
              <span
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                }}
              >
                <MapPin size={13} color="var(--primary-blue)" />
                {personalData.location}
              </span>
            </div>

            {/* Main Heading */}
            <h1
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                fontWeight: 800,
                color: 'var(--dark-navy)',
                lineHeight: 1.1,
                letterSpacing: '-0.035em',
                marginBottom: '0.75rem',
              }}
            >
              {personalData.name}
              <span
                style={{
                  display: 'block',
                  color: 'var(--primary-blue)',
                  marginTop: '0.35rem',
                  fontSize: 'clamp(1.5rem, 3.2vw, 2.5rem)',
                  fontWeight: 700,
                }}
              >
                {personalData.title}
              </span>
            </h1>

            {/* Tagline & Summary */}
            <p
              style={{
                fontSize: '1.0625rem',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                marginBottom: '2rem',
                maxWidth: '560px',
              }}
            >
              {personalData.summary}
            </p>

            {/* Key Value Badges */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '2rem',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  color: 'var(--primary-blue)',
                  backgroundColor: 'var(--light-blue)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                <Code2 size={14} />
                React.js & JavaScript (ES6+)
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  color: 'var(--dark-navy)',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-color)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                <GraduationCap size={14} color="var(--primary-blue)" />
                Modern Academy CS '28
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  color: '#059669',
                  backgroundColor: '#ECFDF5',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                }}
              >
                <Sparkles size={14} />
                DEPI React Graduate
              </span>
            </div>

            {/* CTA Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '2.5rem',
              }}
            >
              <button
                onClick={() => handleScroll('#projects')}
                className="btn btn-primary btn-lg"
              >
                <span>Explore My Work</span>
                <ArrowDown size={18} />
              </button>

              <button
                onClick={() => handleScroll('#contact')}
                className="btn btn-secondary btn-lg"
              >
                <MessageSquare size={18} color="var(--primary-blue)" />
                <span>Let's Talk</span>
              </button>

              <a
                href="/resume.pdf"
                download="Youssef-Hany-Resume.pdf"
                className="btn btn-secondary btn-lg"
                aria-label="Download Youssef Hany resume as PDF"
              >
                <Download size={18} color="var(--primary-blue)" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links & Trust Badges */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-color)',
              }}
            >
              <span
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-muted)',
                }}
              >
                Connect:
              </span>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <a
                  href={personalData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Youssef Hany GitHub Profile"
                  title="GitHub Profile"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                    boxShadow: 'var(--shadow-xs)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--primary-blue)';
                    e.currentTarget.style.borderColor = 'var(--primary-blue)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Github size={18} />
                </a>

                <a
                  href={personalData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="Youssef Hany LinkedIn Profile"
                  title="LinkedIn Profile"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                    boxShadow: 'var(--shadow-xs)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--primary-blue)';
                    e.currentTarget.style.borderColor = 'var(--primary-blue)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href={`mailto:${personalData.socialLinks.email}`}
                  className="social-btn"
                  aria-label="Send direct email to Youssef Hany"
                  title="Direct Email"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-main)',
                    boxShadow: 'var(--shadow-xs)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--primary-blue)';
                    e.currentTarget.style.borderColor = 'var(--primary-blue)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <Mail size={18} />
                </a>
              </div>

              <span style={{ color: 'var(--border-color)', margin: '0 0.25rem' }}>•</span>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontSize: '0.8125rem',
                  color: 'var(--text-secondary)',
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={15} color="#10B981" />
                <span>Open for Opportunities</span>
              </div>
            </div>
          </div>

          {/* Right Column: Creative Abstract Visual (Layered Code & Credentials Canvas) */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '460px',
            }}
          >
            {/* Ambient Background Circles */}
            <div
              style={{
                position: 'absolute',
                width: '390px',
                height: '390px',
                borderRadius: '50%',
                border: '1.5px dashed rgba(37, 99, 235, 0.25)',
                animation: 'rotate360 40s linear infinite',
              }}
            />
            <div
              style={{
                position: 'absolute',
                width: '470px',
                height: '470px',
                borderRadius: '50%',
                border: '1px solid rgba(229, 234, 243, 0.8)',
                pointerEvents: 'none',
              }}
            />

            {/* Central Code Showcase Card */}
            <div
              className="card-base floating-element"
              style={{
                width: '100%',
                maxWidth: '440px',
                padding: '1.75rem',
                borderRadius: 'var(--radius-xl)',
                position: 'relative',
                zIndex: 2,
                boxShadow: 'var(--shadow-lg)',
                backgroundColor: '#FFFFFF',
              }}
            >
              {/* Window Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '1.25rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <Terminal size={13} color="var(--primary-blue)" />
                  youssef-hany.config.js
                </div>
              </div>

              {/* Code Snippet with Real Data */}
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  lineHeight: '1.7',
                  color: 'var(--dark-navy)',
                  backgroundColor: 'var(--bg-primary)',
                  padding: '1.125rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ color: 'var(--text-muted)' }}>// Front-End Developer Profile</div>
                <div>
                  <span style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>export const</span>{' '}
                  <span style={{ color: '#0284C7' }}>developer</span> = &#123;
                </div>
                <div style={{ paddingLeft: '1.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>name:</span>{' '}
                  <span style={{ color: '#059669' }}>"{personalData.fullName}"</span>,
                </div>
                <div style={{ paddingLeft: '1.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>role:</span>{' '}
                  <span style={{ color: '#059669' }}>"React Front-End Developer"</span>,
                </div>
                <div style={{ paddingLeft: '1.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>education:</span>{' '}
                  <span style={{ color: '#059669' }}>"Modern Academy (CS 2028)"</span>,
                </div>
                <div style={{ paddingLeft: '1.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>training:</span> [
                  <span style={{ color: 'var(--primary-blue)' }}>"DEPI"</span>,{' '}
                  <span style={{ color: 'var(--primary-blue)' }}>"RAY"</span>,{' '}
                  <span style={{ color: 'var(--primary-blue)' }}>"GDG"</span>],
                </div>
                <div style={{ paddingLeft: '1.25rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>availableForHire:</span>{' '}
                  <span style={{ color: '#7C3AED', fontWeight: 600 }}>true</span>
                </div>
                <div>&#125;;</div>
              </div>

              {/* Card Footer Micro-Stat */}
              <div
                style={{
                  marginTop: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '0.875rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--light-blue)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary-blue)',
                    }}
                  >
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                      Modern React & UI/UX
                    </div>
                    <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                      Accessible & Component-Driven
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: '#059669',
                    backgroundColor: '#ECFDF5',
                    padding: '0.25rem 0.625rem',
                    borderRadius: 'var(--radius-full)',
                  }}
                >
                  Ready to Contribute
                </span>
              </div>
            </div>

            {/* Floating Satellite Badge 1: Top Right */}
            <div
              className="card-base floating-element-reverse"
              style={{
                position: 'absolute',
                top: '-15px',
                right: '-10px',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                boxShadow: 'var(--shadow-md)',
                zIndex: 3,
                display: 'flex',
                alignItems: 'center',
                gap: '0.625rem',
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-blue)',
                }}
              />
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                DEPI React Track
              </span>
            </div>

            {/* Floating Satellite Badge 2: Bottom Left */}
            <div
              className="card-base floating-element"
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-15px',
                padding: '0.75rem 1.125rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#FFFFFF',
                boxShadow: 'var(--shadow-md)',
                zIndex: 3,
                display: 'flex',
                alignItems: 'center',
                gap: '0.625rem',
              }}
            >
              <MapPin size={16} color="var(--primary-blue)" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Based in
                </span>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                  Cairo, Egypt
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes rotate360 {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
