import { Moon, Sun } from 'lucide-react'

function Header({ onToggleTheme, appTheme }) {
  return (
    <header className="app-header fade-up" style={{ animationDelay: '0.1s' }}>
      <div className="header-brand">
        <img src="/favicon.ico" alt="YourNameHere" className="brand-icon" />
      </div>

      <div className="header-center">
        <h2>YourNameHere</h2>
        <p className="subtitle">Create and customize your perfect email signature</p>
      </div>

      {onToggleTheme && (
        <button
          className="app-theme-toggle"
          onClick={onToggleTheme}
          title={`Switch to ${appTheme === 'light' ? 'dark' : 'light'} mode`}
        >
          {appTheme === 'light' ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>
      )}
    </header>
  )
}

export default Header
