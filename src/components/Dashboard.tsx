import { useEffect, useCallback, useRef, useState } from "react";
import type { HandLandmarkerResult } from "@mediapipe/tasks-vision";
import Camera from "./Camera";
import RecognizedText from "./RecognizedText";
import QuickCommunication from "./QuickCommunication";
import {
  classifySign,
  getSignGuide,
  type SignLanguage,
} from "./signClassifier";

type DashboardProps = {
  language: SignLanguage;
  username?: string;
  onBack: () => void;
  onLogout?: () => void;
  onShowGuide?: () => void;
};

const CAPTURE_SECONDS = 5;

const LANGUAGE_NAMES: Record<SignLanguage, string> = {
  ISL: "Indian Sign Language",
  ASL: "American Sign Language",
};

// Reads text aloud using the browser's built-in voice
function speak(text: string) {
  if (!text) return;
  if (!("speechSynthesis" in window)) return;

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // Prefer an Indian English voice, otherwise any English voice
  const voices = synth.getVoices();
  const voice =
    voices.find((v) => v.lang === "en-IN") ||
    voices.find((v) => v.lang.startsWith("en"));

  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  }
  utterance.rate = 0.9;

  setTimeout(() => synth.speak(utterance), 100);
}

function Dashboard({
  language,
  username,
  onBack,
  onLogout,
  onShowGuide,
}: DashboardProps) {
  const [recognisedText, setRecognisedText] = useState("");
  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(CAPTURE_SECONDS);

  const isCapturingRef = useRef(false);
  const votesRef = useRef<Record<string, number>>({});
  const remainingRef = useRef(CAPTURE_SECONDS);
  const countdownIntervalRef = useRef<number | null>(null);

  // Called every frame by Camera.tsx while the camera is running
  const handleLandmarks = useCallback(
    (result: HandLandmarkerResult) => {
      if (!isCapturingRef.current) return;

      const hand = result.landmarks[0];
      if (!hand) return;

      const sign = classifySign(hand, language);
      if (sign) {
        votesRef.current[sign] = (votesRef.current[sign] ?? 0) + 1;
      }
    },
    [language]
  );

  const finishCapture = () => {
    setIsCapturing(false);
    isCapturingRef.current = false;

    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    const entries = Object.entries(votesRef.current);

    if (entries.length === 0) {
      setRecognisedText("No sign detected — try again");
      return;
    }

    // Pick whichever sign got the most votes during the 5-second window
    entries.sort((a, b) => b[1] - a[1]);
    const result = entries[0][0];

    setRecognisedText(result);
    speak(result); // auto-speak the recognized sign
  };

  const startRecognition = () => {
    votesRef.current = {};
    remainingRef.current = CAPTURE_SECONDS;

    setRecognisedText("");
    setCountdown(CAPTURE_SECONDS);
    setIsCapturing(true);
    isCapturingRef.current = true;

    countdownIntervalRef.current = window.setInterval(() => {
      remainingRef.current -= 1;
      setCountdown(remainingRef.current);

      if (remainingRef.current <= 0) {
        finishCapture();
      }
    }, 1000);
  };

  // Clean up the timer if the component unmounts mid-capture
  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  // Speak button: repeats the current message
  const speakText = () => {
    speak(recognisedText);
  };

  const clearText = () => {
    window.speechSynthesis?.cancel();
    setRecognisedText("");
  };

  // Quick message: show it and speak it right away
  const quickMessage = (message: string) => {
    setRecognisedText(message);
    speak(message);
  };

  return (
    <div className="dashboard">

      <div className="dashboard-header">

        <div>
          <div className="logo">
            Air<span>Voice</span>
          </div>

          <h1>Communication Dashboard</h1>

          <p>
            Perform a sign in front of your camera to communicate.
          </p>

          <span className="language-badge">
            🤟 {LANGUAGE_NAMES[language]} ({language})
          </span>

          {username && <span className="language-badge">👤 {username}</span>}
        </div>

        <div className="header-buttons">
          {onShowGuide && (
            <button className="secondary-button" onClick={onShowGuide}>
              ❓ How to use
            </button>
          )}

          <button className="secondary-button" onClick={onBack}>
            ← Back to Home
          </button>

          {onLogout && (
            <button className="secondary-button" onClick={onLogout}>
              🚪 Logout
            </button>
          )}
        </div>

      </div>

      <div className="dashboard-content">

        <Camera onLandmarks={handleLandmarks} />

        <div className="sign-guide">
          <h3>Signs for {language}</h3>
          <ul>
            {getSignGuide(language).map((s) => (
              <li key={s.word}>
                <strong>{s.word}</strong>: {s.hint}
              </li>
            ))}
          </ul>
        </div>

        <div className="recognition-controls">
          {!isCapturing ? (
            <button className="primary-button" onClick={startRecognition}>
              ✋ Recognize Sign
            </button>
          ) : (
            <div className="countdown-status">
              Hold your sign... {countdown}s
            </div>
          )}
        </div>

        <RecognizedText
          text={recognisedText}
          onSpeak={speakText}
          onClear={clearText}
        />

        <QuickCommunication
          onSelect={quickMessage}
        />

      </div>

    </div>
  );
}

export default Dashboard;