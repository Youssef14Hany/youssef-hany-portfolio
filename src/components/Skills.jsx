import React, { useState } from 'react';
import {
  Layout,
  Layers,
  Code2,
  Globe,
  Palette,
  Smartphone,
  Cpu,
  Server,
  Network,
  Terminal,
  Database,
  ShieldCheck,
  Share2,
  Wrench,
  GitBranch,
  Zap,
  Bug,
  Package,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  Component,
  Gauge,
  MonitorCheck,
  Eye,
  Check
} from 'lucide-react';
import { skillsCategories } from '../data/skills';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getSkillIcon = (iconName) => {
    const props = { size: 18, color: 'var(--primary-blue)' };
    const iconDict = {
      Layout: <Layout {...props} />,
      Layers: <Layers {...props} />,
      Code2: <Code2 {...props} />,
      Globe: <Globe {...props} />,
      Palette: <Palette {...props} />,
      Smartphone: <Smartphone {...props} />,
      Cpu: <Cpu {...props} />,
      Server: <Server {...props} />,
      Network: <Network {...props} />,
      Terminal: <Terminal {...props} />,
      Database: <Database {...props} />,
      ShieldCheck: <ShieldCheck {...props} />,
      Share2: <Share2 {...props} />,
      Wrench: <Wrench {...props} />,
      GitBranch: <GitBranch {...props} />,
      Zap: <Zap {...props} />,
      Bug: <Bug {...props} />,
      Package: <Package {...props} />,
      CheckCircle2: <CheckCircle2 {...props} />,
      Sparkles: <Sparkles {...props} />,
      Lightbulb: <Lightbulb {...props} />,
      Component: <Component {...props} />,
      Gauge: <Gauge {...props} />,
      MonitorCheck: <MonitorCheck {...props} />,
      Eye: <Eye {...props} />,
    };

    return iconDict[iconName] || <Code2 {...props} />;
  };

  const getCategoryIcon = (iconName) => {
    const props = { size: 20, color: 'var(--primary-blue)' };
    switch (iconName) {
      case 'Layout': return <Layout {...props} />;
      case 'Server': return <Server {...props} />;
      case 'Wrench': return <Wrench {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      default: return <Code2 {...props} />;
    }
  };

  const filteredCategories = selectedCategory === 'all'
    ? skillsCategories
    : skillsCategories.filter(cat => cat.id === selectedCategory);

  return (
    <section id="skills" className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Expertise & Capabilities</span>
          <h2 className="section-title">Technical Capabilities & Tooling</h2>
          <p className="section-subtitle">
            A structured breakdown of core competencies, technologies, and workflow practices. Everything listed here is used in my projects or training.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.625rem',
            marginBottom: '3.5rem',
          }}
        >
          <button
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '0.625rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              border: '1px solid',
              borderColor: selectedCategory === 'all' ? 'var(--primary-blue)' : 'var(--border-color)',
              backgroundColor: selectedCategory === 'all' ? 'var(--primary-blue)' : '#FFFFFF',
              color: selectedCategory === 'all' ? '#FFFFFF' : 'var(--text-secondary)',
              boxShadow: selectedCategory === 'all' ? '0 4px 12px rgba(37, 99, 235, 0.25)' : 'var(--shadow-xs)',
              transition: 'all var(--transition-fast)',
            }}
          >
            All Disciplines
          </button>

          {skillsCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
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
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Categories & Skills Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2rem',
          }}
        >
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="card-base"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--border-color)',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Category Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--light-blue)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {getCategoryIcon(category.icon)}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'var(--dark-navy)',
                      }}
                    >
                      {category.title}
                    </h3>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                      {category.skills.length} competencies
                    </span>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '1.75rem',
                    lineHeight: '1.6',
                  }}
                >
                  {category.description}
                </p>

                {/* Skill Tiles (No fake percentages, modern tiles with blue icons) */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 130px), 1fr))',
                    gap: '0.75rem',
                  }}
                >
                  {category.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '0.875rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        transition: 'all var(--transition-fast)',
                        cursor: 'default',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--primary-blue)';
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-color)';
                        e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid var(--border-color)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {getSkillIcon(skill.icon)}
                      </div>
                      <div>
                        <div
                          style={{
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: 'var(--dark-navy)',
                            lineHeight: 1.3,
                          }}
                        >
                          {skill.name}
                        </div>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            color: 'var(--primary-blue)',
                            fontWeight: 600,
                            display: 'inline-block',
                            marginTop: '0.2rem',
                          }}
                        >
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Subtle Note */}
              <div
                style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                }}
              >
                <Check size={14} color="var(--primary-blue)" />
                <span>Used across my projects and training</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
