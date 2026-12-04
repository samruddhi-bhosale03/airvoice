type HowToUseProps = {
  onContinue: () => void;
};

function HowToUse({ onContinue }: HowToUseProps) {
  return (
    <div className="help-page">

      <div className="logo">
        Air<span>Voice</span>
      </div>

      <div className="help-card">

        <h1>👋 How to use AirVoice</h1>
        <p className="help-sub">
          Turn your sign into spoken words in a few simple steps.
        </p>

        <ol className="help-steps">
          <li>
            <span>
              Next, choose your <strong>sign language</strong> (Indian or
              American).
            </span>
          </li>
          <li>
            <span>
              Click <strong>Start Camera</strong> and choose{" "}
              <strong>Allow</strong> when your browser asks. Use Chrome or
              Edge.
            </span>
          </li>
          <li>
            <span>
              Sit about <strong>an arm's length</strong> from the camera, with
              light in front of you (not behind you).
            </span>
          </li>
          <li>
            <span>
              Keep your <strong>whole hand and all five fingers visible</strong>{" "}
              in the camera. You should see green dots on every finger.
            </span>
          </li>
          <li>
            <span>
              Use <strong>one hand</strong>, palm facing the camera, fingers
              pointing up.
            </span>
          </li>
          <li>
            <span>
              Click <strong>Recognize Sign</strong>, then hold your sign{" "}
              <strong>steady for 5 seconds</strong>. The list of supported
              signs is shown on the dashboard.
            </span>
          </li>
          <li>
            <span>
              The word appears and is <strong>spoken out loud</strong>{" "}
              automatically. Turn your volume up. Click Speak to hear it
              again.
            </span>
          </li>
          <li>
            <span>
              In a hurry? Tap a <strong>Quick Communication</strong> message to
              speak it in one tap.
            </span>
          </li>
        </ol>

        <p className="help-tip">
          💡 If you see "No sign detected", move your hand fully into the
          frame and try again.
        </p>

        <button className="primary-button" onClick={onContinue}>
          Got it, let's start →
        </button>

      </div>

    </div>
  );
}

export default HowToUse;