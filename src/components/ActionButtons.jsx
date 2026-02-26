import { useState, useRef, useEffect } from 'react'
import { Check, HelpCircle, Download, ChevronDown } from 'lucide-react'

function ActionButtons({ onCopy, onHelp, isCopied, onDownloadHTML, onDownloadImage, onDownloadVCard, onQRCode }) {
  const [showExportMenu, setShowExportMenu] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowExportMenu(false)
      }
    }

    if (showExportMenu) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showExportMenu])

  return (
    <section className="actions-section fade-up" style={{ animationDelay: '0.4s' }}>
      <button
        className={`btn primary-btn ${isCopied ? 'copied' : ''}`}
        onClick={onCopy}
        disabled={isCopied}
      >
        {isCopied ? (
          <>
            <Check size={16} style={{ marginRight: '6px' }} />
            Code Copied!
          </>
        ) : (
          'Get Code'
        )}
      </button>

      <div className="export-menu-wrapper" ref={menuRef}>
        <button
          className="btn secondary-btn export-menu-btn"
          onClick={() => setShowExportMenu(!showExportMenu)}
          title="Export signature in different formats"
        >
          <Download size={16} style={{ marginRight: '6px' }} />
          Export
          <ChevronDown size={14} style={{ marginLeft: '4px' }} />
        </button>

        {showExportMenu && (
          <div className="export-menu">
            <button
              className="export-menu-item"
              onClick={() => {
                onDownloadHTML()
                setShowExportMenu(false)
              }}
            >
              Download as HTML
            </button>
            <button
              className="export-menu-item"
              onClick={() => {
                onDownloadImage()
                setShowExportMenu(false)
              }}
            >
              Export as PNG
            </button>
            <button
              className="export-menu-item"
              onClick={() => {
                onDownloadVCard()
                setShowExportMenu(false)
              }}
            >
              Download vCard (.vcf)
            </button>
            <button
              className="export-menu-item"
              onClick={() => {
                onQRCode()
                setShowExportMenu(false)
              }}
            >
              Generate QR Code
            </button>
          </div>
        )}
      </div>

      <button className="btn secondary-btn" onClick={onHelp}>
        <HelpCircle size={16} style={{ marginRight: '6px' }} />
        Help & Guides
      </button>
    </section>
  )
}

export default ActionButtons
