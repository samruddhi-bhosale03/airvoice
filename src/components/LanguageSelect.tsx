import type { SignLanguage } from "./signClassifier";

type LanguageSelectProps = {
  onSelect: (language: SignLanguage) => void;
  onBack: () => void;
};

function LanguageSelect({ onSelect, onBack }: LanguageSelectProps) {
  return (
    <div className="language-select">

      <div className="logo">
        Air<span>Voice</span>
      </div>

      <h1>Select your sign language</h1>

      <p>
        Choose the sign language you will use to communicate.
      </p>

      <div className="language-options">

        <button
          className="language-card"
          onClick={() => onSelect("ISL")}
        >
          <span className="language-emoji">🇮🇳</span>
          <h2>Indian Sign Language</h2>
          <p>ISL</p>
        </button>

        <button
          className="language-card"
          onClick={() => onSelect("ASL")}
        >
          <span className="language-emoji">🇺🇸</span>
          <h2>American Sign Language</h2>
          <p>ASL</p>
        </button>

      </div>

      <button className="secondary-button" onClick={onBack}>
        ← Back to Home
      </button>

    </div>
  );
}

export default LanguageSelect;