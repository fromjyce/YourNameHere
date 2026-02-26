import { useState } from 'react'
import { Smartphone, Tablet, Monitor } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

function SignaturePreview({ formData, theme, onToggleTheme, showDemoEmail, setShowDemoEmail }) {
  const [previewWidth, setPreviewWidth] = useState('full')

  const widthMap = {
    mobile: '375px',
    tablet: '600px',
    full: '100%'
  }

  const {
    fullName, jobTitle, companyName, pronouns, phone, email,
    twitterHandle, twitterUrl, linkedinHandle, linkedinUrl,
    githubHandle, githubUrl, instagramHandle, instagramUrl,
    websiteLabel, websiteUrl, logoUrl,
    textColor, mutedColor, fontFamily, fontSize, customFields
  } = formData

  const isDark = theme === 'dark'
  const colorText = isDark ? '#ffffff' : (textColor || '#111111')
  const colorMuted = isDark ? '#aaaaaa' : (mutedColor || '#666666')
  const font = `'${fontFamily || 'Inter'}', sans-serif`
  const fSize = `${fontSize || 14}px`
  const fSizeSmall = `${Math.max((fontSize || 14) - 1, 10)}px`

  const ensureProtocol = (url) => {
    if (!url) return ''
    return url.startsWith('http') ? url : `https://${url}`
  }

  // Signature content (reusable)
  const SignatureContent = () => {
    // Build contact items array
    const contactItems = []
    if (email) contactItems.push(
      <a key="email" href={`mailto:${email}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {email}
      </a>
    )
    if (phone) contactItems.push(
      <a key="phone" href={`tel:${phone}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {phone}
      </a>
    )
    if (twitterHandle) contactItems.push(
      <a key="twitter" href={ensureProtocol(twitterUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {twitterHandle}
      </a>
    )
    if (linkedinHandle) contactItems.push(
      <a key="linkedin" href={ensureProtocol(linkedinUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {linkedinHandle}
      </a>
    )
    if (githubHandle) contactItems.push(
      <a key="github" href={ensureProtocol(githubUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {githubHandle}
      </a>
    )
    if (instagramHandle) contactItems.push(
      <a key="instagram" href={ensureProtocol(instagramUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {instagramHandle}
      </a>
    )
    if (websiteLabel) contactItems.push(
      <a key="website" href={ensureProtocol(websiteUrl)} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: colorText }}>
        {websiteLabel}
      </a>
    )

    return (
      <>
        {/* Logo */}
        {logoUrl && (
          <img
            src={logoUrl}
            alt="Logo"
            width="48"
            height="48"
            style={{
              display: 'block',
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              objectFit: 'cover',
              border: 0,
              marginBottom: '20px'
            }}
          />
        )}

        {/* Name */}
        <div style={{
          fontFamily: font,
          fontWeight: 700,
          fontSize: fSize,
          color: colorText,
          marginBottom: '4px',
          lineHeight: 1.3
        }}>
          {fullName}
          {pronouns && <span style={{ fontWeight: 400, color: colorMuted }}>({pronouns})</span>}
        </div>

        {/* Job & Company */}
        <div style={{
          fontFamily: font,
          fontSize: fSize,
          color: colorMuted,
          marginBottom: '16px',
          lineHeight: 1.4
        }}>
          {jobTitle}{companyName ? `, ${companyName}` : ''}
        </div>

        {/* Contact */}
        {contactItems.length > 0 && (
          <div style={{
            fontFamily: font,
            fontSize: fSizeSmall,
            color: colorText,
            lineHeight: 1.5,
            marginBottom: '12px'
          }}>
            {contactItems.flatMap((item, index) =>
              index < contactItems.length - 1
                ? [item, <span key={`bullet-${index}`} style={{ color: colorMuted, margin: '0 8px' }}>•</span>]
                : [item]
            )}
          </div>
        )}

        {/* Custom Fields */}
        {customFields
          .filter(f => f.label || f.value)
          .map(f => (
            <div key={f.id} style={{
              fontFamily: font,
              fontSize: fSizeSmall,
              color: colorText,
              marginBottom: '4px'
            }}>
              <strong>{f.label}:</strong> {f.value}
            </div>
          ))}
      </>
    )
  }

  return (
    <section className="preview-section fade-up" style={{ animationDelay: '0.3s' }}>
      {/* Controls Row */}
      <div className="preview-controls">
        <button
          className={`preview-mode-btn ${!showDemoEmail ? 'active' : ''}`}
          onClick={() => setShowDemoEmail(false)}
        >
          Signature Only
        </button>
        <button
          className={`preview-mode-btn ${showDemoEmail ? 'active' : ''}`}
          onClick={() => setShowDemoEmail(true)}
        >
          Demo Email
        </button>

        <div className="controls-divider" />

        <button
          className={`preview-mode-btn ${previewWidth === 'mobile' ? 'active' : ''}`}
          onClick={() => setPreviewWidth('mobile')}
          title="Mobile (375px)"
        >
          <Smartphone size={16} />
        </button>
        <button
          className={`preview-mode-btn ${previewWidth === 'tablet' ? 'active' : ''}`}
          onClick={() => setPreviewWidth('tablet')}
          title="Tablet (600px)"
        >
          <Tablet size={16} />
        </button>
        <button
          className={`preview-mode-btn ${previewWidth === 'full' ? 'active' : ''}`}
          onClick={() => setPreviewWidth('full')}
          title="Desktop (Full)"
        >
          <Monitor size={16} />
        </button>

        <div style={{ flex: 1 }} />
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>

      <div
        className={`preview-container ${isDark ? 'dark' : ''}`}
        style={{ maxWidth: widthMap[previewWidth], margin: '0 auto', transition: 'max-width 0.3s ease' }}
      >
        {showDemoEmail ? (
          <>
            {/* Demo Email Header */}
            <div className="demo-email-header">
              <div className="demo-email-row">
                <span className="demo-email-label">To:</span>
                <span>partner@startup.io</span>
              </div>
              <div className="demo-email-row">
                <span className="demo-email-label">Subject:</span>
                <span>Collaboration Proposal</span>
              </div>
            </div>

            {/* Demo Email Body */}
            <div className="demo-email-body">
              <p>Hello,</p>
              <p>
                I wanted to follow up on our recent conversation regarding the partnership opportunity. Your vision aligns perfectly with our mission, and I'm excited to explore this further.
              </p>
              <p className="last">Warm regards,</p>
            </div>

            {/* Signature Divider */}
            <div className="demo-signature-divider">
              <SignatureContent />
            </div>
          </>
        ) : (
          <SignatureContent />
        )}
      </div>
    </section>
  )
}

export default SignaturePreview
