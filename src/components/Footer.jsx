import { Github } from 'lucide-react'

function Footer() {
  return (
    <footer className="app-footer">
      <p>
        Built with ❤️ by{' '}
        <a
          href="https://github.com/fromjyce"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          fromjyce
          <Github size={14} style={{ marginLeft: '4px', display: 'inline' }} />
        </a>
      </p>
    </footer>
  )
}

export default Footer
