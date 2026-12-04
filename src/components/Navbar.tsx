type NavbarProps = {
  onGetStarted: () => void
}

function Navbar({ onGetStarted }: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="logo">
        Air<span>Voice</span>
      </div>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#how-it-works">How It Works</a>
        <a href="#about">About</a>
      </div>

      <button
        className="nav-button"
        onClick={onGetStarted}
      >
        Get Started
      </button>
    </nav>
  )
}

export default Navbar