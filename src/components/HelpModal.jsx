import { useState } from 'react'
import { ChevronDown, ChevronUp, Copy, Mail, Apple, Monitor, Image, Eye } from 'lucide-react'

function HelpModal({ isOpen, onClose }) {
    const [openFaq, setOpenFaq] = useState(0)

    if (!isOpen) return null

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    const faqs = [
        {
            icon: Copy,
            question: "What do I do once I get the code?",
            answer: "After clicking 'Get Code', the signature HTML is copied to your clipboard. Navigate to your email settings, find the signature section, and paste it there. That's it—your signature will display on every outgoing email."
        },
        {
            icon: Mail,
            question: "How's the process different in Gmail?",
            answer: "For Gmail users: Settings gear → All settings → Scroll to Signature → Choose 'Create new signature' → Paste your copied code → Hit 'Save Changes' at the bottom. Your signature will appear in the compose window immediately."
        },
        {
            icon: Apple,
            question: "What about Mac Mail users?",
            answer: "In Apple Mail: Open Mail → Preferences (Cmd + comma) → Signatures → Click your email account → Uncheck 'Always match my default message font' → Paste your code → Close the window to auto-save."
        },
        {
            icon: Monitor,
            question: "Can I use this in Outlook?",
            answer: "Absolutely. Open Outlook → Settings (or File → Options) → Mail → Compose and reply → Look for 'Email signature' → Paste your code → Save. Works on both desktop and web versions."
        },
        {
            icon: Image,
            question: "Why doesn't my image appear in emails?",
            answer: "If using a URL, ensure it's a direct image link (ending in .jpg, .png, etc.) and publicly accessible. With uploaded images, they're embedded automatically. Some email clients block images by default—recipients just need to click 'Show images'."
        },
        {
            icon: Eye,
            question: "What's the dark preview mode for?",
            answer: "The dark mode toggle lets you preview how your signature looks on dark email themes. However, the generated code always uses light colors for universal compatibility. Email clients handle the appearance based on user preferences."
        }
    ]

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? -1 : index)
    }

    return (
        <div className="modal-backdrop" onClick={handleBackdropClick}>
            <div className="modal-content fade-up">
                <div className="modal-header">
                    <h3>Help & Guides</h3>
                    <button className="close-modal-btn" onClick={onClose}>&times;</button>
                </div>
                <div className="modal-body">
                    <div className="faq-list">
                        {faqs.map((faq, index) => {
                            const IconComponent = faq.icon
                            return (
                                <div key={index} className="faq-item">
                                    <button
                                        className="faq-question"
                                        onClick={() => toggleFaq(index)}
                                    >
                                        <span className="faq-question-content">
                                            <IconComponent size={18} className="faq-icon" />
                                            <span>{faq.question}</span>
                                        </span>
                                        {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                    </button>
                                    {openFaq === index && (
                                        <div className="faq-answer">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HelpModal
