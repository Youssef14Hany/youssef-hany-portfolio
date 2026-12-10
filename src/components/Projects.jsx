import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Github, Sparkles, Images, X, ChevronLeft, ChevronRight, CheckCircle2, Info, Eye, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import { getAssetUrl } from '../utils/assets';

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Lock page scroll while the lightbox is open (it is rendered in <body> via a portal)
  useEffect(() => {
    if (!activeModalProject) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [activeModalProject]);

  const openGallery = (project, initialIndex = 0) => {
    setActiveModalProject(project);
    setActiveImageIndex(initialIndex);
  };

  const closeModal = () => {
    setActiveModalProject(null);
    setActiveImageIndex(0);
  };

  // Keyboard navigation for gallery modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!activeModalProject) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') {
        const max = activeModalProject.screenshots?.length || 1;
        setActiveImageIndex((prev) => (prev + 1) % max);
      }
      if (e.key === 'ArrowLeft') {
        const max = activeModalProject.screenshots?.length || 1;
        setActiveImageIndex((prev) => (prev - 1 + max) % max);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalProject]);

  return (
    <section id="projects" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Verified Portfolio Work</span>
          <h2 className="section-title">Featured Projects & Applications</h2>
          <p className="section-subtitle">
            Real web applications built with React.js, JavaScript, and modern web architecture. Inspect actual screenshots, feature sets, and source repositories.
          </p>
        </div>

        {/* Projects List (Alternating Layouts) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 1;
            const hasMultipleImages = project.screenshots && project.screenshots.length > 1;

            return (
              <div
                key={project.id}
                className="card-base project-card"
                style={{
                  borderRadius: 'var(--radius-xl)',
                  padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
                  gap: '2.5rem',
                  alignItems: 'center',
                }}
              >
                {/* Project Details Column */}
                <div
                  className="project-text"
                  style={{
                    '--o': isEven ? 2 : 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  {/* Category & Badges */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.625rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78125rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: 'var(--primary-blue)',
                        backgroundColor: 'var(--light-blue)',
                        padding: '0.25rem 0.75rem',
                        borderRadius: 'var(--radius-full)',
                      }}
                    >
                      {project.badge || project.subtitle}
                    </span>

                    {project.featured && (
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: '#059669',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          backgroundColor: '#ECFDF5',
                          padding: '0.2rem 0.625rem',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                        }}
                      >
                        <Sparkles size={13} />
                        Featured Project
                      </span>
                    )}

                    {hasMultipleImages && (
                      <button
                        onClick={() => openGallery(project, 0)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: 'var(--text-secondary)',
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--border-color)',
                          padding: '0.2rem 0.625rem',
                          borderRadius: 'var(--radius-full)',
                          cursor: 'pointer',
                        }}
                      >
                        <Images size={13} color="var(--primary-blue)" />
                        <span>{project.screenshots.length} Screenshots</span>
                      </button>
                    )}
                  </div>

                  {/* Title & Native Title */}
                  <h3
                    style={{
                      fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                      fontWeight: 800,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.35rem',
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {project.title}
                    {project.nativeName && (
                      <span
                        style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: 'var(--primary-blue)',
                          marginRight: '0.75rem',
                          direction: 'rtl',
                        }}
                      >
                        {' '}— {project.nativeName}
                      </span>
                    )}
                  </h3>

                  <div
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      color: 'var(--primary-blue)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {project.subtitle}
                  </div>

                  {/* Team / Independent Note */}
                  {project.teamNote && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        fontSize: '0.8125rem',
                        color: 'var(--text-secondary)',
                        backgroundColor: 'var(--bg-primary)',
                        padding: '0.4rem 0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border-color)',
                        marginBottom: '1.125rem',
                      }}
                    >
                      <Info size={14} color="var(--primary-blue)" />
                      <span>{project.teamNote}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '1rem',
                      lineHeight: '1.7',
                      color: 'var(--text-secondary)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Feature Highlights */}
                  {project.features && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                        marginBottom: '1.75rem',
                      }}
                    >
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.5rem',
                            fontSize: '0.875rem',
                            color: 'var(--text-main)',
                          }}
                        >
                          <CheckCircle2
                            size={15}
                            color="var(--primary-blue)"
                            style={{ marginTop: '0.2rem', minWidth: '15px' }}
                          />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack Tags */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.45rem',
                      marginBottom: '2rem',
                    }}
                  >
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: 'var(--dark-navy)',
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--border-color)',
                          padding: '0.3rem 0.7rem',
                          borderRadius: 'var(--radius-sm)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.875rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    {project.hasInternalLivePreview ? (
                      <a
                        href={getAssetUrl(project.liveUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                      >
                        <span>{project.liveLabel || 'Open Live App'}</span>
                        <ExternalLink size={16} />
                      </a>
                    ) : (
                      project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                        >
                          <span>Live Preview / Repo</span>
                          <ExternalLink size={16} />
                        </a>
                      )
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </a>
                    )}

                    {hasMultipleImages && (
                      <button
                        onClick={() => openGallery(project, 0)}
                        className="btn btn-light"
                        style={{ cursor: 'pointer' }}
                      >
                        <Eye size={16} />
                        <span>View Screenshots</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Screenshot Visual Preview Column */}
                <div
                  className="project-visual"
                  style={{
                    '--o': isEven ? 1 : 2,
                    position: 'relative',
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-color)',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-md)',
                      position: 'relative',
                      cursor: 'pointer',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }}
                    onClick={() => openGallery(project, 0)}
                    title="Click to view full screenshot gallery"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                    }}
                  >
                    {/* Chrome Bar */}
                    <div
                      style={{
                        padding: '0.625rem 1rem',
                        backgroundColor: '#FFFFFF',
                        borderBottom: '1px solid var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
                        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                        <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#10B981' }} />
                      </div>
                      <div
                        className="project-url"
                        style={{
                          fontSize: '0.71875rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-muted)',
                          backgroundColor: 'var(--bg-primary)',
                          padding: '0.15rem 0.625rem',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        {project.id}.youssef-hany.dev
                      </div>
                      <span
                        className="project-expand-hint"
                        style={{
                          fontSize: '0.6875rem',
                          color: 'var(--primary-blue)',
                          fontWeight: 700,
                        }}
                      >
                        Click to expand
                      </span>
                    </div>

                    {/* Image / Custom Visual Preview */}
                    {project.customMockup ? (
                      /* Procedural High-Fidelity Preview for University Schedule */
                      <div
                        style={{
                          padding: '1.75rem',
                          background: 'linear-gradient(135deg, #FFFDF8 0%, #F5EFE6 100%)',
                          color: '#2A2118',
                          direction: 'rtl',
                          minHeight: '280px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                              بوصلة <span style={{ color: '#C2410C' }}>الجداول</span>
                            </div>
                            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', background: '#EFE6D4', borderRadius: '999px', border: '1px solid #E2D8C6' }}>
                              الترم الأول 26/27
                            </span>
                          </div>
                          <p style={{ fontSize: '0.8125rem', color: '#8A7D6B', marginBottom: '1.25rem' }}>
                            {project.customMockup.term}
                          </p>

                          {/* Year Chips */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                            {project.customMockup.years.map((y, idx) => (
                              <span
                                key={idx}
                                style={{
                                  fontSize: '0.75rem',
                                  padding: '0.35rem 0.75rem',
                                  borderRadius: '8px',
                                  backgroundColor: idx === 2 ? '#2A2118' : '#FFFFFF',
                                  color: idx === 2 ? '#FFFDF8' : '#2A2118',
                                  border: '1px solid #E2D8C6',
                                  fontWeight: 700,
                                }}
                              >
                                {y}
                              </span>
                            ))}
                          </div>

                          {/* Sample Subject Badges */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                            {project.customMockup.sampleSubjects.map((sub, idx) => (
                              <span
                                key={idx}
                                style={{
                                  fontSize: '0.71875rem',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '6px',
                                  backgroundColor: '#FFFFFF',
                                  border: '1px solid #E2D8C6',
                                  color: '#0F766E',
                                  fontWeight: 600,
                                }}
                              >
                                {sub}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div
                          style={{
                            marginTop: '1.5rem',
                            paddingTop: '0.75rem',
                            borderTop: '1px solid #E2D8C6',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '0.71875rem',
                            color: '#8A7D6B',
                            direction: 'ltr',
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>{project.customMockup.author}</span>
                          <span style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>Open Live Schedule →</span>
                        </div>
                      </div>
                    ) : (
                      /* Real Project Screenshot with aspect ratio */
                      <div
                        style={{
                          width: '100%',
                          height: '320px',
                          overflow: 'hidden',
                          backgroundColor: '#0F172A',
                          display: 'flex',
                          alignItems: 'flex-start',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        <img
                          src={getAssetUrl(project.mainImage)}
                          alt={`${project.title} Screenshot Preview`}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'top center',
                            transition: 'transform 0.4s ease',
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />

                        {/* Hover Overlay Hint */}
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'rgba(16, 24, 40, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: 0,
                            transition: 'opacity 0.2s ease',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0')}
                        >
                          <span
                            style={{
                              backgroundColor: '#FFFFFF',
                              color: 'var(--dark-navy)',
                              padding: '0.5rem 1rem',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.8125rem',
                              fontWeight: 700,
                              boxShadow: 'var(--shadow-md)',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                            }}
                          >
                            <Eye size={15} color="var(--primary-blue)" />
                            View Full Screenshot
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Screenshot Gallery Lightbox */}
        {activeModalProject && createPortal(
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
            onClick={closeModal}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-xl)',
                maxWidth: '960px',
                width: '100%',
                maxHeight: '92vh',
                overflowY: 'auto',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
                display: 'flex',
                flexDirection: 'column',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div
                style={{
                  padding: '1.25rem 1.75rem',
                  borderBottom: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark-navy)' }}>
                    {activeModalProject.title} — Screenshots Gallery
                  </h4>
                  <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                    {activeModalProject.teamNote || activeModalProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={closeModal}
                  aria-label="Close modal"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--text-main)',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal Body: Active Screenshot */}
              <div style={{ padding: '1.5rem', backgroundColor: '#F8FAFC' }}>
                {activeModalProject.screenshots && activeModalProject.screenshots.length > 0 ? (
                  <div>
                    <div
                      style={{
                        position: 'relative',
                        borderRadius: 'var(--radius-md)',
                        overflow: 'hidden',
                        border: '1px solid var(--border-color)',
                        backgroundColor: '#0F172A',
                        maxHeight: '520px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src={getAssetUrl(activeModalProject.screenshots[activeImageIndex].url)}
                        alt={activeModalProject.screenshots[activeImageIndex].title}
                        style={{
                          width: '100%',
                          maxHeight: '520px',
                          objectFit: 'contain',
                        }}
                      />

                      {/* Navigation arrows if multiple images */}
                      {activeModalProject.screenshots.length > 1 && (
                        <>
                          <button
                            onClick={() =>
                              setActiveImageIndex(
                                (prev) => (prev - 1 + activeModalProject.screenshots.length) % activeModalProject.screenshots.length
                              )
                            }
                            aria-label="Previous screenshot"
                            style={{
                              position: 'absolute',
                              left: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255,255,255,0.9)',
                              border: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              boxShadow: 'var(--shadow-md)',
                              color: 'var(--dark-navy)',
                            }}
                          >
                            <ChevronLeft size={20} />
                          </button>
                          <button
                            onClick={() =>
                              setActiveImageIndex(
                                (prev) => (prev + 1) % activeModalProject.screenshots.length
                              )
                            }
                            aria-label="Next screenshot"
                            style={{
                              position: 'absolute',
                              right: '12px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255,255,255,0.9)',
                              border: 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                              boxShadow: 'var(--shadow-md)',
                              color: 'var(--dark-navy)',
                            }}
                          >
                            <ChevronRight size={20} />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Caption */}
                    <div style={{ marginTop: '1rem', padding: '0 0.5rem' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--dark-navy)' }}>
                        {activeModalProject.screenshots[activeImageIndex].title}
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {activeModalProject.screenshots[activeImageIndex].caption}
                      </p>
                    </div>

                    {/* Thumbnails Row */}
                    {activeModalProject.screenshots.length > 1 && (
                      <div
                        style={{
                          display: 'flex',
                          gap: '0.75rem',
                          marginTop: '1rem',
                          paddingTop: '0.75rem',
                          borderTop: '1px solid var(--border-color)',
                        }}
                      >
                        {activeModalProject.screenshots.map((s, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveImageIndex(idx)}
                            style={{
                              width: '80px',
                              height: '52px',
                              borderRadius: '6px',
                              overflow: 'hidden',
                              border: '2px solid',
                              borderColor: activeImageIndex === idx ? 'var(--primary-blue)' : 'var(--border-color)',
                              padding: 0,
                              cursor: 'pointer',
                              opacity: activeImageIndex === idx ? 1 : 0.65,
                              transition: 'all 0.2s ease',
                            }}
                          >
                            <img
                              src={getAssetUrl(s.url)}
                              alt={s.title}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>Preview not available for this project.</p>
                )}
              </div>

              {/* Modal Footer with Links */}
              <div
                style={{
                  padding: '1.25rem 1.75rem',
                  borderTop: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {activeModalProject.technologies?.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: 'var(--bg-primary)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
                        border: '1px solid var(--border-color)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {activeModalProject.liveUrl && (
                    <a
                      href={activeModalProject.hasInternalLivePreview ? getAssetUrl(activeModalProject.liveUrl) : activeModalProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <span>{activeModalProject.liveLabel || 'Open Project Link'}</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                  {activeModalProject.githubUrl && (
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={14} />
                      <span>Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}
