import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import LanguageSelect from "./components/LanguageSelect";
import Login from "./components/Login";
import HowToUse from "./components/HowToUse";
import type { SignLanguage } from "./components/signClassifier";

const SESSION_KEY = "airvoice_current_user";

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [language, setLanguage] = useState<SignLanguage | null>(null);
  const [guideDone, setGuideDone] = useState(false);
  const [username, setUsername] = useState<string | null>(() =>
    localStorage.getItem(SESSION_KEY)
  );

  const openDashboard = () => {
    setShowDashboard(true);
  };

  const closeDashboard = () => {
    setShowDashboard(false);
    setLanguage(null);
  };

  const handleLogin = (name: string) => {
    localStorage.setItem(SESSION_KEY, name);
    setUsername(name);
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUsername(null);
    setLanguage(null);
    setGuideDone(false);
    setShowDashboard(false);
  };

  // Page 1: login
  if (showDashboard && username === null) {
    return <Login onLogin={handleLogin} onBack={closeDashboard} />;
  }

  // Page 2: instructions
  if (showDashboard && !guideDone) {
    return <HowToUse onContinue={() => setGuideDone(true)} />;
  }

  // Page 3: choose sign language
  if (showDashboard && language === null) {
    return <LanguageSelect onSelect={setLanguage} onBack={closeDashboard} />;
  }

  // Page 4: the app
  if (showDashboard && username !== null && language !== null) {
    return (
      <Dashboard
        language={language}
        username={username}
        onBack={closeDashboard}
        onLogout={handleLogout}
        onShowGuide={() => setGuideDone(false)}
      />
    );
  }

  // Home page
  return (
    <div className="app">
      <Navbar onGetStarted={openDashboard} />

      <Hero onGetStarted={openDashboard} />

      <Footer />
    </div>
  );
}

export default App;