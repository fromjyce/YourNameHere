# YourNameHere - Email Signature Generator

A feature-rich React app to create, customize, and export professional email signatures with live preview, dark mode, and multiple export formats.

## Features

### Signature Customization (13 Features)
- Custom Colors - Text and muted color pickers for complete control
- Font Selection - Choose from Inter, Outfit, Arial, Georgia, or Courier New
- Font Size Slider - Adjust from 10px to 20px
- Responsive Preview - View at Mobile (375px), Tablet (600px), or Desktop (full) width
- Phone Field - Add phone number with tel: links
- Email Field - Add email with mailto: links
- Multiple Social Profiles - Twitter/X, LinkedIn, GitHub, Instagram
- Custom Fields - Add unlimited custom fields (e.g., Address, Website)
- Pronouns - Display pronouns inline after name

### Export Options (4 Formats)
- Download as HTML - Full HTML file for web or email templates
- Export as PNG - High-resolution screenshot of your signature
- Download vCard (.vcf) - Contact card for address books
- Generate QR Code - vCard-encoded QR for easy contact sharing

### Theme Support
- Dark Mode - Full app theme toggle (default dark mode)
- Dual Preview Modes - View signature alone or in realistic email context
- Real-time Preview - See updates instantly

## Tech Stack

- Framework: React 19
- Build Tool: Vite
- Styling: Vanilla CSS with CSS Variables
- Icons: Lucide React
- Export: html2canvas + QRCode
- Fonts: Inter & Outfit (Google Fonts)

## Quick Start

### Prerequisites
- Node.js v14+
- npm v6+

### Installation

```bash
# Clone the repository
git clone https://github.com/fromjyce/YourNameHere
cd YourNameHere

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Build for Production

```bash
npm run build
```

## How to Use

1. Fill in your information
   - Name, job title, company, pronouns
   - Email and phone number
   - Social media handles and URLs

2. Customize appearance
   - Pick text and muted colors
   - Choose font and size
   - Upload logo (URL or file)
   - Add custom fields as needed

3. Preview your signature
   - Toggle between Signature Only and Demo Email
   - Switch between Mobile, Tablet, Desktop widths
   - Toggle dark/light theme

4. Export & Use
   - Copy Code - Paste HTML into email template
   - Download HTML - Save complete HTML file
   - Export PNG - Share as image
   - Download vCard - Import to contacts
   - QR Code - Generate for sharing

5. Import to Email Clients
   - Gmail: Paste HTML into signature settings
   - Outlook: Use HTML import
   - Apple Mail: Follow in-app help guide

## Project Structure

```
src/
├── App.jsx                 # Main app, state management, export functions
├── index.css               # Global styles, theme variables, dark mode
├── components/
│   ├── Header.jsx          # App title + dark mode toggle
│   ├── SignatureForm.jsx   # 5 sections: Identity, Contact, Social, Branding, Custom
│   ├── SignaturePreview.jsx# Live preview with responsive controls
│   ├── ActionButtons.jsx   # Get Code, Export menu, Help buttons
│   ├── HelpModal.jsx       # FAQ & guides
│   ├── QRCodeModal.jsx     # QR code display
│   ├── ThemeToggle.jsx     # Signature preview theme toggle
│   └── Footer.jsx          # "Built with Love by fromjyce"

public/
├── favicon.ico             # App favicon (16x16 .ico file)
└── vite.svg               # Vite logo (not used)
```

## Color Palette

- Primary: Burgundy (#A82323)
- Secondary: Medium Green (#6D9E51)
- Background Light: Pale Yellow (#FEFFD3)
- Background Dark: Deep Black (#0f0f0f)
- Border: Sage Green (#BCD9A2)

## Contact
If you come across any issues, have suggestions for improvement, or want to discuss further enhancements, feel free to contact me at jaya2004kra@gmail.com. Your feedback is greatly appreciated.

## License
All the code and resources in this repository are licensed under the GNU GENERAL PUBLIC LICENSE. You are free to use, modify, and distribute the code under the terms of this license. However, I do not take responsibility for the accuracy or reliability of the programs.
