// The demo video lives in the "public" folder as demo.mp4
const DEMO_URL = "/demo.mp4"

type HeroProps = {
  onGetStarted: () => void
}

function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="badge">
          ✨ AI-Powered Accessible Communication
        </div>

        <h1>
          Communicate Without
          <span> Saying a Word.</span>
        </h1>

        <p>
          AirVoice helps speech-impaired individuals communicate
          using sign language recognition, AI-powered hand tracking,
          and natural voice technology. Supports Indian Sign Language
          (ISL) and American Sign Language (ASL).
        </p>

        <div className="hero-buttons">

          <button
            className="primary-button"
            onClick={onGetStarted}
          >
            🚀 Start Communicating
          </button>

          {DEMO_URL && (
            <button
              className="secondary-button"
              onClick={() => window.open(DEMO_URL, "_blank")}
            >
              ▶ See How It Works
            </button>
          )}

        </div>

      </div>

      <div className="hero-visual">

        <div className="visual-card">

          <div className="camera-header">
            <span className="live-dot"></span>
            Live Sign Recognition
          </div>

          <div className="drawing-area">

            <div className="hand-icon">
              🤟
            </div>

            <div className="drawing-text">
              Hello
            </div>

          </div>

          <div className="recognized-text">

            <span>
              Recognized Text
            </span>

            <strong>
              Hello 👋
            </strong>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero