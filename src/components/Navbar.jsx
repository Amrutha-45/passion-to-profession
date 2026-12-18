import { Menu, UserCircle2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useApp } from '../context/AppContext'

export default function Navbar({ mobileMenuOpen, onToggleMobileMenu }) {
  const { user, profile } = useApp()
  const displayName = profile?.full_name || user?.name || 'Student'

  return (
    <header className="topbar">
      <div className="topbar__left">
        {user && (
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
        <Link to="/dashboard" className="brand-link mobile-only">
          <Logo size="sm" compact />
        </Link>
      </div>

      <div className="topbar__right">
        {user && (
          <Link to="/profile" className="profile-chip">
            <UserCircle2 size={17} />
            <span>{displayName}</span>
          </Link>
        )}
      </div>
    </header>
  )
}
