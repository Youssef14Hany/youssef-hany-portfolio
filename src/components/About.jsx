import React from 'react';
import { Cpu, Sparkles, BookOpen, MapPin, Code2, GraduationCap, Calendar, CheckCircle2 } from 'lucide-react';
import { personalData } from '../data/personal';
import { getAssetUrl } from '../utils/assets';

export default function About() {
  const iconMap = {
    Cpu: <Cpu size={24} color="var(--primary-blue)" />,
    Sparkles: <Sparkles size={24} color="var(--primary-blue)" />,
    BookOpen: <BookOpen size={24} color="var(--primary-blue)" />,
    MapPin: <MapPin size={20} color="var(--primary-blue)" />,
    Code2: <Code2 size={20} color="var(--primary-blue)" />,
    GraduationCap: <GraduationCap size={20} color="var(--primary-blue)" />,
    Calendar: <Calendar size={20} color="var(--primary-blue)" />,
  };

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">About Me</span>
          <h2 className="section-title">Driven by Curiosity, Engineered with Precision</h2>
          <p className="section-subtitle">
            Computer Science student and React Front-End Developer with practical project experience, professional DEPI training, and foundational customer operations excellence.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '3.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Visual Profile Card */}
          <div>
            <div
              className="card-base"
              style={{
                padding: '2.25rem',
                borderRadius: 'var(--radius-xl)',
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative Geometric Ambient Accent */}
              <div
                style={{
                  position: 'absolute',
                  top: '-30px',
                  right: '-30px',
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, var(--light-blue) 0%, transparent 70%)',
                  zIndex: 0,
                }}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Profile Avatar / Monogram Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    marginBottom: '1.75rem',
                  }}
                >
                  <div
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      backgroundColor: 'var(--primary-blue)',
                      border: '3px solid #FFFFFF',
                      boxShadow: '0 8px 24px rgba(37, 99, 235, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={getAssetUrl(personalData.about.avatar || '/youssef-hany.png')}
                      alt="Youssef Hany Mohamed Hosny"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center top',
                      }}
                      onError={(e) => {
                        // Fallback to stylized monogram if image cannot load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement.innerHTML = '<span style="color:#FFFFFF;font-weight:800;font-size:1.75rem;">YH</span>';
                      }}
                    />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--dark-navy)', lineHeight: 1.2 }}>
                      {personalData.name}
                    </h3>
                    <p style={{ color: 'var(--primary-blue)', fontWeight: 600, fontSize: '0.875rem', marginTop: '0.2rem' }}>
                      {personalData.title}
                    </p>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                      {personalData.location}
                    </span>
                  </div>
                </div>

                {/* Lead Statement */}
                <p
                  style={{
                    fontSize: '1.0625rem',
                    lineHeight: '1.7',
                    color: 'var(--text-main)',
                    fontWeight: 500,
                    marginBottom: '2rem',
                    paddingBottom: '1.75rem',
                    borderBottom: '1px solid var(--border-color)',
                  }}
                >
                  "{personalData.about.lead}"
                </p>

                {/* Key Attribute Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {personalData.about.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.875rem 1.125rem',
                        backgroundColor: '#FFFFFF',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)',
                        boxShadow: 'var(--shadow-xs)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            backgroundColor: 'var(--light-blue)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {iconMap[stat.icon]}
                        </div>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                          {stat.label}
                        </span>
                      </div>
                      <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Paragraphs & Core Pillars */}
          <div>
            <div style={{ marginBottom: '2.5rem' }}>
              <h3
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: 'var(--dark-navy)',
                  marginBottom: '1.25rem',
                  letterSpacing: '-0.02em',
                }}
              >
                Building Accessible, High-Quality Web Applications
              </h3>

              {personalData.about.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  style={{
                    fontSize: '1.0625rem',
                    lineHeight: '1.75',
                    color: 'var(--text-secondary)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Core Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {personalData.about.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="card-base"
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.25rem',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      minWidth: '48px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--light-blue)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: '0.125rem',
                    }}
                  >
                    {iconMap[pillar.icon]}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: '1.125rem',
                        fontWeight: 700,
                        color: 'var(--dark-navy)',
                        marginBottom: '0.375rem',
                      }}
                    >
                      {pillar.title}
                    </h4>
                    <p style={{ fontSize: '0.9375rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
