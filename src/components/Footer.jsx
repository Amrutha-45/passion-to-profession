import { Link } from 'react-router-dom'
import Logo from './Logo'
import { useApp } from '../context/AppContext'

export default function Footer() {
  const { user } = useApp()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <Logo size="sm" />
          <p>Connecting student passions with meaningful career opportunities.</p>
        </div>
        <div className="footer__links">
          <Link to="/">Home</Link>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/passion">Passion Test</Link>
              <Link to="/jobs">Recommended Jobs</Link>
              <Link to="/profile">My Profile</Link>
            </>
          ) : (
            <Link to="/login">Login / Sign Up</Link>
          )}
        </div>
      </div>
    </footer>
  )
}
