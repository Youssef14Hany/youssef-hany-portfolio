import React, { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { personalData } from '../data/personal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null); // null | 'success' | 'error'
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required.';
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message content is required.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmissionState('success');
    }, 500);
  };

  const handleMailtoLaunch = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const body = encodeURIComponent(
      `Hello Youssef,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`
    );
    window.location.href = `mailto:${personalData.socialLinks.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyMessage = () => {
    const text = `To: ${personalData.socialLinks.email}\nSubject: ${formData.subject}\nFrom: ${formData.name} (${formData.email})\n\n${formData.message}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleResetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmissionState(null);
    setErrors({});
  };

  return (
    <section id="contact" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Let's Build Something Great Together.</h2>
          <p className="section-subtitle">
            Interested in hiring me as a Front-End Developer or discussing technical collaboration? Reach out directly through the channels below.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '3.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Direct Info & Social Channels */}
          <div>
            <div style={{ marginBottom: '2rem' }}>
              <h3
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: 'var(--dark-navy)',
                  marginBottom: '0.75rem',
                }}
              >
                Contact Channels
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                I am actively seeking Junior React Developer, Front-End Developer, and Web Developer roles. Connect directly via email or LinkedIn.
              </p>
            </div>

            {/* Contact Channels List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              {/* Email */}
              <a
                href={`mailto:${personalData.socialLinks.email}`}
                className="card-base"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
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
                    color: 'var(--primary-blue)',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    Email
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                    {personalData.socialLinks.email}
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalData.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="card-base"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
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
                    color: 'var(--primary-blue)',
                  }}
                >
                  <Github size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    GitHub
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                    github.com/Youssef14Hany
                  </div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalData.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card-base"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  textDecoration: 'none',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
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
                    color: 'var(--primary-blue)',
                  }}
                >
                  <Linkedin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    LinkedIn
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                    linkedin.com/in/youssef-1hany
                  </div>
                </div>
              </a>

              {/* Location Card */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-color)',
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
                    color: 'var(--primary-blue)',
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    Location
                  </div>
                  <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--dark-navy)' }}>
                    {personalData.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div
            className="card-base"
            style={{
              padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              borderRadius: 'var(--radius-xl)',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {submissionState === 'success' ? (
              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    backgroundColor: '#ECFDF5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem auto',
                    color: '#10B981',
                  }}
                >
                  <CheckCircle2 size={36} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--dark-navy)', marginBottom: '0.75rem' }}>
                  Message Drafted Successfully!
                </h3>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    marginBottom: '1.75rem',
                    maxWidth: '440px',
                    margin: '0 auto 1.75rem auto',
                  }}
                >
                  Your message has been validated and prepared for Youssef Hany ({personalData.socialLinks.email}). You can open your mail app to send directly, or copy the formatted text.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    maxWidth: '380px',
                    margin: '0 auto',
                  }}
                >
                  <button
                    onClick={handleMailtoLaunch}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <Mail size={16} />
                    <span>Open in Email App</span>
                  </button>

                  <button
                    onClick={handleCopyMessage}
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    {copied ? <Check size={16} color="#10B981" /> : <Copy size={16} />}
                    <span>{copied ? 'Copied to Clipboard!' : 'Copy Formatted Message'}</span>
                  </button>

                  <button
                    onClick={handleResetForm}
                    style={{
                      marginTop: '0.75rem',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      fontSize: '0.8125rem',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                    }}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3
                    style={{
                      fontSize: '1.375rem',
                      fontWeight: 800,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Send a Direct Message
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Fill out the form below to connect directly with Youssef.
                  </p>
                </div>

                {/* Full Name */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label
                    htmlFor="contact-name"
                    style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    Full Name <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Hiring Manager / Recruiter"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    style={{
                      width: '100%',
                      padding: '0.8125rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: errors.name ? '#EF4444' : 'var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9375rem',
                      color: 'var(--dark-navy)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={(e) => {
                      if (!errors.name) e.target.style.borderColor = 'var(--primary-blue)';
                    }}
                    onBlur={(e) => {
                      if (!errors.name) e.target.style.borderColor = 'var(--border-color)';
                    }}
                  />
                  {errors.name && (
                    <div
                      id="name-error"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        marginTop: '0.35rem',
                        color: '#EF4444',
                        fontSize: '0.78125rem',
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email Address */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label
                    htmlFor="contact-email"
                    style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    Email Address <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="recruiter@company.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    style={{
                      width: '100%',
                      padding: '0.8125rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: errors.email ? '#EF4444' : 'var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9375rem',
                      color: 'var(--dark-navy)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={(e) => {
                      if (!errors.email) e.target.style.borderColor = 'var(--primary-blue)';
                    }}
                    onBlur={(e) => {
                      if (!errors.email) e.target.style.borderColor = 'var(--border-color)';
                    }}
                  />
                  {errors.email && (
                    <div
                      id="email-error"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        marginTop: '0.35rem',
                        color: '#EF4444',
                        fontSize: '0.78125rem',
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Subject */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <label
                    htmlFor="contact-subject"
                    style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    Subject <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Front-End Developer / React Position"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    style={{
                      width: '100%',
                      padding: '0.8125rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: errors.subject ? '#EF4444' : 'var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9375rem',
                      color: 'var(--dark-navy)',
                      outline: 'none',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={(e) => {
                      if (!errors.subject) e.target.style.borderColor = 'var(--primary-blue)';
                    }}
                    onBlur={(e) => {
                      if (!errors.subject) e.target.style.borderColor = 'var(--border-color)';
                    }}
                  />
                  {errors.subject && (
                    <div
                      id="subject-error"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        marginTop: '0.35rem',
                        color: '#EF4444',
                        fontSize: '0.78125rem',
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <label
                    htmlFor="contact-message"
                    style={{
                      display: 'block',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--dark-navy)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    Message <span style={{ color: '#EF4444' }}>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    style={{
                      width: '100%',
                      padding: '0.8125rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid',
                      borderColor: errors.message ? '#EF4444' : 'var(--border-color)',
                      backgroundColor: 'var(--bg-primary)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9375rem',
                      color: 'var(--dark-navy)',
                      outline: 'none',
                      resize: 'vertical',
                      transition: 'border-color 0.2s ease',
                    }}
                    onFocus={(e) => {
                      if (!errors.message) e.target.style.borderColor = 'var(--primary-blue)';
                    }}
                    onBlur={(e) => {
                      if (!errors.message) e.target.style.borderColor = 'var(--border-color)';
                    }}
                  />
                  {errors.message && (
                    <div
                      id="message-error"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        marginTop: '0.35rem',
                        color: '#EF4444',
                        fontSize: '0.78125rem',
                      }}
                    >
                      <AlertCircle size={14} />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <Send size={18} />
                  <span>{isSubmitting ? 'Validating...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
