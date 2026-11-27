import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { GraduationCap, Briefcase, Award, Sparkles, Calendar, MapPin, CheckCircle, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { experienceData, timelineCategories } from '../data/experience';
import { getAssetUrl } from '../utils/assets';

export default function Experience() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [certModalImage, setCertModalImage] = useState(null);

  // Lock page scroll while the lightbox is open (it is rendered in <body> via a portal)
  useEffect(() => {
    if (!certModalImage) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [certModalImage]);

  const getCategoryIcon = (category) => {
    const props = { size: 18, color: '#FFFFFF' };
    switch (category) {
      case 'education': return <GraduationCap {...props} />;
      case 'experience': return <Briefcase {...props} />;
      case 'training': return <Sparkles {...props} />;
      case 'certifications': return <Award {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  const filteredItems = activeCategory === 'all'
    ? experienceData
    : experienceData.filter((item) => item.category === activeCategory);

  return (
    <section id="experience" className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Career & Milestones</span>
          <h2 className="section-title">Experience, Training & Education</h2>
          <p className="section-subtitle">
            A comprehensive journey spanning computer science academics at Modern Academy, rigorous government training in React (DEPI), and professional customer operations at Orange Egypt.
          </p>
        </div>

        {/* Tab Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.625rem',
            marginBottom: '3.5rem',
          }}
        >
          {timelineCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '0.625rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--primary-blue)' : 'var(--border-color)',
                  backgroundColor: isSelected ? 'var(--primary-blue)' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : 'var(--text-secondary)',
                  boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.25)' : 'var(--shadow-xs)',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Vertical Timeline */}
        <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative' }}>
          {/* Vertical Center Line */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              bottom: '10px',
              left: '24px',
              width: '2px',
              backgroundColor: 'var(--border-color)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {filteredItems.map((item) => (
              <div
                key={item.id}
                style={{
                  position: 'relative',
                  paddingLeft: '64px',
                }}
              >
                {/* Timeline Node Icon Circle */}
                <div
                  style={{
                    position: 'absolute',
                    top: '0px',
                    left: '4px',
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary-blue)',
                    border: '4px solid var(--bg-primary)',
                    boxShadow: '0 0 0 2px var(--primary-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}
                >
                  {getCategoryIcon(item.category)}
                </div>

                {/* Card Content */}
                <div
                  className="card-base"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--border-color)',
                    padding: '2rem',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  {/* Header Row: Category Badge, Period, & Optional Tag */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      marginBottom: '0.875rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--primary-blue)',
                          backgroundColor: 'var(--light-blue)',
                          padding: '0.2rem 0.625rem',
                          borderRadius: 'var(--radius-full)',
                        }}
                      >
                        {item.categoryLabel}
                      </span>
                      {item.badge && (
                        <span
                          style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: 'var(--text-muted)',
                            backgroundColor: 'var(--bg-primary)',
                            padding: '0.2rem 0.5rem',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-color)',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8125rem',
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      <Calendar size={14} color="var(--primary-blue)" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {item.title}
                  </h3>

                  {/* Organization & Location */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '1rem',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: 'var(--text-main)',
                    }}
                  >
                    <span>{item.organization}</span>
                    {item.location && (
                      <>
                        <span style={{ color: 'var(--border-color)' }}>•</span>
                        <span
                          style={{
                            fontSize: '0.8125rem',
                            color: 'var(--text-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                          }}
                        >
                          <MapPin size={13} color="var(--primary-blue)" />
                          {item.location}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Certificate Verification Badge */}
                  {item.certificateId && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.625rem',
                        backgroundColor: '#ECFDF5',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                        padding: '0.4rem 0.8rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1rem',
                        fontSize: '0.8125rem',
                        color: '#065F46',
                      }}
                    >
                      <ShieldCheck size={16} color="#10B981" />
                      <span>
                        Credential ID: <strong>{item.certificateId}</strong>
                      </span>
                      {item.certificateImage && (
                        <button
                          onClick={() => setCertModalImage(item.certificateImage)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--primary-blue)',
                            fontWeight: 700,
                            cursor: 'pointer',
                            textDecoration: 'underline',
                            marginLeft: '0.25rem',
                            fontSize: '0.8125rem',
                          }}
                        >
                          View Certificate
                        </button>
                      )}
                    </div>
                  )}

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.9375rem',
                      lineHeight: '1.65',
                      color: 'var(--text-secondary)',
                      marginBottom: item.highlights ? '1rem' : '0',
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Bullet Highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        paddingTop: '0.875rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {item.highlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            color: 'var(--text-main)',
                            lineHeight: 1.5,
                          }}
                        >
                          <CheckCircle
                            size={15}
                            color="var(--primary-blue)"
                            style={{ marginTop: '0.2rem', minWidth: '15px' }}
                          />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certificate Lightbox Modal */}
        {certModalImage && createPortal(
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              backgroundColor: 'rgba(16, 24, 40, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
            onClick={() => setCertModalImage(null)}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                maxWidth: '840px',
                width: '100%',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  padding: '1rem 1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border-color)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--dark-navy)' }}>
                  GDG on Campus – Verified Certificate of Completion
                </div>
                <button
                  onClick={() => setCertModalImage(null)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--dark-navy)',
                  }}
                >
                  <X size={20} />
                </button>
              </div>
              <div style={{ padding: '1rem', backgroundColor: '#F8FAFC', textAlign: 'center' }}>
                <img
                  src={getAssetUrl(certModalImage)}
                  alt="Verified Certificate"
                  style={{ width: '100%', maxHeight: '600px', objectFit: 'contain', borderRadius: '8px' }}
                />
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}
