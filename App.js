import React, { useState } from 'react';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="container">
        <div className="content">
          <h1>Mode Toggle Button</h1>
          <p>Click the button below to switch between dark and light mode</p>

          <button
            className="mode-toggle-btn"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            <span className="icon">
              {isDarkMode ? '☀️' : '🌙'}
            </span>
            <span className="label">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <div className="info-box">
            <h2>{isDarkMode ? 'Dark Mode' : 'Light Mode'} is Active</h2>
            <p>
              This button features a glass morphism design with a frosted glass effect.
              The styling adapts smoothly between dark and light themes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
