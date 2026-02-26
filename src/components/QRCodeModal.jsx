import { useEffect, useRef } from 'react'
import { X, Download } from 'lucide-react'
import QRCode from 'qrcode'

function QRCodeModal({ isOpen, onClose, formData }) {
  const qrCanvasRef = useRef(null)

  useEffect(() => {
    if (isOpen && qrCanvasRef.current) {
      generateQRCode()
    }
  }, [isOpen, formData])

  const generateQRCode = async () => {
    if (!qrCanvasRef.current) return

    const { fullName, email, phone, companyName, jobTitle, websiteUrl } = formData

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${fullName}
${email ? `EMAIL:${email}` : ''}
${phone ? `TEL:${phone}` : ''}
${jobTitle ? `TITLE:${jobTitle}` : ''}
${companyName ? `ORG:${companyName}` : ''}
${websiteUrl ? `URL:${websiteUrl}` : ''}
END:VCARD`

    try {
      await QRCode.toCanvas(qrCanvasRef.current, vcard, {
        errorCorrectionLevel: 'H',
        type: 'image/png',
        quality: 0.95,
        margin: 2,
        width: 256,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
    } catch (err) {
      console.error('Failed to generate QR code', err)
    }
  }

  const downloadQRCode = () => {
    if (qrCanvasRef.current) {
      const link = document.createElement('a')
      link.href = qrCanvasRef.current.toDataURL('image/png')
      link.download = `qr-code-${formData.fullName.replace(/\s+/g, '_')}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>QR Code</h3>
          <button className="close-modal-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <p style={{ marginBottom: '20px', fontSize: '14px', color: '#666' }}>
            Scan to add {formData.fullName} to your contacts
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <div style={{ padding: '16px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
              <canvas ref={qrCanvasRef} />
            </div>
          </div>

          <button
            className="btn secondary-btn"
            onClick={downloadQRCode}
            style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <Download size={16} />
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  )
}

export default QRCodeModal
