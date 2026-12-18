import { Briefcase, Compass, LayoutDashboard, LogOut, User } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Logo from './Logo'

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/passion', icon: Compass, label: 'Passion Test' },
  { to: '/jobs', icon: Briefcase, label: 'Recommended Jobs' },
  { to: '/profile', icon: User, label: 'My Profile' },
]

export default function Sidebar({ open, onClose }) {
  const { logout } = useApp()

  return (
    <>
      {open && <div className="sidebar-backdrop mobile-only" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${open ? 'sidebar--open' : ''}`} aria-label="Main navigation">
        <div>
          <div className="sidebar__logo-wrap">
            <Link to="/dashboard" onClick={onClose} className="brand-link">
              <Logo size="md" />
            </Link>
          </div>
          <nav className="sidebar__nav">
            {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar__bottom">
          <button
            type="button"
            className="sidebar__link"
            onClick={() => {
              onClose?.()
              logout()
            }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
