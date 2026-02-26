import { useState, useEffect } from 'react'
import Header from './components/Header'
import SignatureForm from './components/SignatureForm'
import SignaturePreview from './components/SignaturePreview'
import ActionButtons from './components/ActionButtons'
import HelpModal from './components/HelpModal'
import QRCodeModal from './components/QRCodeModal'
import Footer from './components/Footer'
import './index.css'

const DEFAULT_STATE = {
  fullName: 'Jane Doe',
  jobTitle: 'Product Manager',
  companyName: 'Acme Corp',
  pronouns: '',
  phone: '',
  email: '',
  twitterHandle: '@janedoe',
  twitterUrl: 'https://example.com/@janedoe',
  linkedinHandle: '',
  linkedinUrl: '',
  githubHandle: '',
  githubUrl: '',
  instagramHandle: '',
  instagramUrl: '',
  websiteLabel: 'example.com',
  websiteUrl: 'https://example.com',
  logoUrl: 'https://placehold.co/600x400',
  textColor: '#111111',
  mutedColor: '#666666',
  fontFamily: 'Inter',
  fontSize: 14,
  customFields: []
}

function App() {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('emailSignatureData')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed.handleUrl && !parsed.twitterUrl) {
          parsed.twitterUrl = parsed.handleUrl
        }
        return { ...DEFAULT_STATE, ...parsed }
      } catch {
        return DEFAULT_STATE
      }
    }
    return DEFAULT_STATE
  })

  const [appTheme, setAppTheme] = useState(() => {
    const saved = localStorage.getItem('appTheme')
    return saved || 'dark'
  })
  const [signatureTheme, setSignatureTheme] = useState('light')
  const [showDemoEmail, setShowDemoEmail] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isQRModalOpen, setIsQRModalOpen] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  // Save to localStorage whenever formData changes
  useEffect(() => {
    localStorage.setItem('emailSignatureData', JSON.stringify(formData))
  }, [formData])

  // Save app theme to localStorage
  useEffect(() => {
    localStorage.setItem('appTheme', appTheme)
    document.documentElement.setAttribute('data-theme', appTheme)
  }, [appTheme])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const toggleAppTheme = () => {
    setAppTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const toggleSignatureTheme = () => {
    setSignatureTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  const handleCopy = async () => {
    // Always use light mode colors for copied HTML
    const html = generateSignatureHTML(formData, 'light')
    try {
      await navigator.clipboard.writeText(html)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy', err)
      alert('Failed to copy to clipboard')
    }
  }

  const downloadHTML = () => {
    const html = generateSignatureHTML(formData, 'light')
    const fullHTML = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Email Signature</title>
  <style>
    body { font-family: Arial, sans-serif; }
    .signature { max-width: 600px; }
  </style>
</head>
<body>
  <div class="signature">
    ${html}
  </div>
</body>
</html>`
    const blob = new Blob([fullHTML], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'email-signature.html'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const downloadImage = async () => {
    try {
      const html2canvas = (await import('html2canvas')).default
      const element = document.querySelector('.preview-container')
      if (!element) {
        alert('Signature preview not found')
        return
      }
      const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff' })
      const link = document.createElement('a')
      link.href = canvas.toDataURL('image/png')
      link.download = 'email-signature.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (err) {
      console.error('Failed to export image', err)
      alert('Failed to export image')
    }
  }

  const downloadVCard = () => {
    const { fullName, email, phone, companyName, jobTitle, websiteUrl, twitterUrl, linkedinUrl, githubUrl, instagramUrl } = formData

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${fullName}
${email ? `EMAIL:${email}` : ''}
${phone ? `TEL:${phone}` : ''}
${jobTitle ? `TITLE:${jobTitle}` : ''}
${companyName ? `ORG:${companyName}` : ''}
${websiteUrl ? `URL:${websiteUrl}` : ''}
${twitterUrl ? `X-TWITTER:${twitterUrl}` : ''}
${linkedinUrl ? `URL;TYPE=LINKEDIN:${linkedinUrl}` : ''}
${githubUrl ? `URL;TYPE=GITHUB:${githubUrl}` : ''}
${instagramUrl ? `URL;TYPE=INSTAGRAM:${instagramUrl}` : ''}
END:VCARD`

    const blob = new Blob([vcard], { type: 'text/vcard' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${fullName.replace(/\s+/g, '_')}.vcf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const generateQRCode = () => {
    // QR code will be shown in modal
    setIsQRModalOpen(true)
  }

  return (
    <div className="app-wrapper" data-theme={appTheme}>
      <div className="app-container">
        <Header onToggleTheme={toggleAppTheme} appTheme={appTheme} />

        <main className="main-stack">
          <SignatureForm
            formData={formData}
            onChange={handleInputChange}
          />

          <SignaturePreview
            formData={formData}
            theme={signatureTheme}
            onToggleTheme={toggleSignatureTheme}
            showDemoEmail={showDemoEmail}
            setShowDemoEmail={setShowDemoEmail}
          />

          <ActionButtons
            onCopy={handleCopy}
            onHelp={() => setIsModalOpen(true)}
            isCopied={isCopied}
            onDownloadHTML={downloadHTML}
            onDownloadImage={downloadImage}
            onDownloadVCard={downloadVCard}
            onQRCode={generateQRCode}
          />
        </main>
      </div>

      <Footer />

      <HelpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        formData={formData}
      />
    </div>
  )
}

// Helper function to generate signature HTML
function generateSignatureHTML(data, theme) {
  const {
    fullName, jobTitle, companyName, pronouns, phone, email,
    twitterHandle, twitterUrl, linkedinHandle, linkedinUrl,
    githubHandle, githubUrl, instagramHandle, instagramUrl,
    websiteLabel, websiteUrl, logoUrl,
    textColor, mutedColor, fontFamily, fontSize, customFields
  } = data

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

  // Build contact items array
  const contactItems = []
  if (email) contactItems.push(`<a href="mailto:${email}" style="text-decoration: none; color: ${colorText};">${email}</a>`)
  if (phone) contactItems.push(`<a href="tel:${phone}" style="text-decoration: none; color: ${colorText};">${phone}</a>`)
  if (twitterHandle) contactItems.push(`<a href="${ensureProtocol(twitterUrl)}" target="_blank" style="text-decoration: none; color: ${colorText};">${twitterHandle}</a>`)
  if (linkedinHandle) contactItems.push(`<a href="${ensureProtocol(linkedinUrl)}" target="_blank" style="text-decoration: none; color: ${colorText};">${linkedinHandle}</a>`)
  if (githubHandle) contactItems.push(`<a href="${ensureProtocol(githubUrl)}" target="_blank" style="text-decoration: none; color: ${colorText};">${githubHandle}</a>`)
  if (instagramHandle) contactItems.push(`<a href="${ensureProtocol(instagramUrl)}" target="_blank" style="text-decoration: none; color: ${colorText};">${instagramHandle}</a>`)
  if (websiteLabel) contactItems.push(`<a href="${ensureProtocol(websiteUrl)}" target="_blank" style="text-decoration: none; color: ${colorText};">${websiteLabel}</a>`)

  const contactBlock = contactItems.length > 0
    ? `<div style="font-family: ${font}; font-size: ${fSizeSmall}; color: ${colorText}; line-height: 1.5;">
        ${contactItems.map(item => `<span>${item}</span>`).join(`<span style="color: ${colorMuted}; margin: 0 8px;">•</span>`)}
      </div>`
    : ''

  // Build custom fields block
  const customFieldsBlock = customFields
    .filter(f => f.label || f.value)
    .map(f => `<div style="font-family: ${font}; font-size: ${fSizeSmall}; color: ${colorText}; margin-bottom: 4px;"><strong>${f.label}:</strong> ${f.value}</div>`)
    .join('')

  return `
    ${logoUrl ? `<!-- Logo -->
    <img src="${logoUrl}" alt="Logo" width="48" height="48" style="display: block; width: 48px; height: 48px; border-radius: 12px; object-fit: cover; border: 0; margin-bottom: 20px;">` : ''}

    <!-- Name -->
    <div style="font-family: ${font}; font-weight: 700; font-size: ${fSize}; color: ${colorText}; margin-bottom: 4px; line-height: 1.3;">
      ${fullName}${pronouns ? `<span style="font-weight: 400; color: ${colorMuted};">(${pronouns})</span>` : ''}
    </div>

    <!-- Job & Company -->
    <div style="font-family: ${font}; font-size: ${fSize}; color: ${colorMuted}; margin-bottom: 16px; line-height: 1.4;">
      ${jobTitle}${companyName ? `, ${companyName}` : ''}
    </div>

    <!-- Contact -->
    ${contactBlock}

    <!-- Custom Fields -->
    ${customFieldsBlock}
  `
}

export default App
