import { useState } from 'react'
import { ArrowRight, Briefcase, Compass, GraduationCap, Menu, Sparkles, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Logo from '../components/Logo'
import { Button, Card } from '../components/UI'
import { useApp } from '../context/AppContext'

export default function LandingPage() {
  const { user } = useApp()
  const navigate = useNavigate()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const handleStartTest = () => {
    navigate(user ? '/passion' : '/login')
  }

  const handleExploreJobs = () => {
    navigate(user ? '/jobs' : '/login')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Startup Header Navbar */}
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-header__brand">
            <Logo size="md" />
          </Link>

          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#home" className="site-nav__link">Home</a>
            <a href="#about" className="site-nav__link">About</a>
            <Link to={user ? '/jobs' : '/login'} className="site-nav__link">Jobs</Link>
            {user ? (
              <Link to="/dashboard" className="site-nav__link">Dashboard</Link>
            ) : (
              <Link to="/login" className="site-nav__link">Login</Link>
            )}
          </nav>

          <div className="site-header__actions">
            {!user && (
              <Link to="/login" className="btn btn--ghost btn--sm hide-xs">
                Sign In
              </Link>
            )}
            <Button
              size="sm"
              variant="primary"
              onClick={() => navigate(user ? '/dashboard' : '/login')}
            >
              {user ? 'Open Dashboard' : 'Get Started'} <ArrowRight size={15} />
            </Button>
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={mobileNavOpen ? 'Close navigation' : 'Open navigation'}
            >
              {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="mobile-nav-drawer mobile-only">
            <a href="#home" className="site-nav__link" onClick={() => setMobileNavOpen(false)}>Home</a>
            <a href="#about" className="site-nav__link" onClick={() => setMobileNavOpen(false)}>About</a>
            <Link to={user ? '/jobs' : '/login'} className="site-nav__link" onClick={() => setMobileNavOpen(false)}>Jobs</Link>
            <Link to={user ? '/dashboard' : '/login'} className="site-nav__link" onClick={() => setMobileNavOpen(false)}>
              {user ? 'Dashboard' : 'Login / Sign In'}
            </Link>
          </div>
        )}
      </header>

      {/* Split Hero Section */}
      <main style={{ flex: 1 }} className="landing-bg">
        <section id="home" className="landing-section hero-split">
          <div>
            <span className="hero-eyebrow">
              <Sparkles size={14} /> Dream • Discover • Achieve
            </span>
            <h1 className="hero-title">
              Discover Your <span className="text-gradient">Passion.</span>
              <br />
              Find Your <span className="text-gradient">Career.</span>
            </h1>
            <p className="hero-subtitle">
              Take a simple passion test and discover job opportunities that match your interests.
            </p>
            <div className="hero-actions">
              <Button size="lg" variant="primary" onClick={handleStartTest}>
                Start Passion Test <ArrowRight size={17} />
              </Button>
              <Button size="lg" variant="secondary" onClick={handleExploreJobs}>
                Explore Jobs
              </Button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-blob hero-blob--purple" aria-hidden="true" />
            <div className="hero-blob hero-blob--blue" aria-hidden="true" />

            <div className="hero-float-card hero-float-card--top hide-xs">
              <div className="hero-float-card__icon">
                <GraduationCap size={17} />
              </div>
              <div>
                <div className="hero-float-card__title">15 Career Domains</div>
                <div className="hero-float-card__sub">Tech, Creative, Culinary &amp; More</div>
              </div>
            </div>

            <div className="hero-media">
              <img
                src="/images/hero-student.jpg"
                alt="Student exploring career opportunities on a laptop"
                className="hero-media__img"
              />
            </div>

            <div className="hero-float-card hero-float-card--bottom hide-xs">
              <div className="hero-float-card__icon">
                <Briefcase size={17} />
              </div>
              <div>
                <div className="hero-float-card__title">Personalized Job Feed</div>
                <div className="hero-float-card__sub">Matched to your passion test</div>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Feature Section */}
        <section id="about" className="features-band">
          <div className="landing-section">
            <div className="section-intro">
              <h2>
                Built to turn <span className="text-gradient">interests</span> into real careers
              </h2>
              <p>
                A focused three-step journey from understanding what you enjoy to applying for beginner-friendly roles.
              </p>
            </div>

            <div className="grid grid--3">
              <Card hover>
                <div className="icon-box" style={{ marginBottom: 18 }}>
                  <Compass size={21} />
                </div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>Discover Your Passion</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem', margin: 0 }}>
                  Answer quick, everyday visual questions to uncover the creative, technical, or practical work you enjoy most.
                </p>
              </Card>

              <Card hover>
                <div className="icon-box" style={{ marginBottom: 18 }}>
                  <Sparkles size={21} />
                </div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>Personalized Job Recommendations</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem', margin: 0 }}>
                  Receive tailored openings across 15 diverse fields—from Software &amp; Design to Culinary, Music, and Sports.
                </p>
              </Card>

              <Card hover>
                <div className="icon-box" style={{ marginBottom: 18 }}>
                  <Briefcase size={21} />
                </div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>Career Opportunities</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.94rem', margin: 0 }}>
                  Filter entry-level roles by category, location, job type, and salary, then save and apply effortlessly.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
