import React, { useState, useEffect } from 'react';

export default function DarkToggle() {
  // Default to true (dark) unless explicitly set to light
  const [dark, setDark] = useState(
    () => localStorage.getItem('theme') !== 'light'
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setDark(!dark)}
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        width: 36,
        height: 36,
        padding: 0,
        zIndex: 1000,
      }}
      title="Toggle dark mode"
    >
      {dark ? (
        // Sun icon SVG
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="black"
          strokeWidth={2}
          width="24"
          height="24"
        >
          <circle cx={12} cy={12} r={5} />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M17.66 17.66l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M17.66 6.34l1.42-1.42" />
        </svg>
      ) : (
        // Moon icon SVG
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          stroke="white"
          strokeWidth={2}
          viewBox="0 0 24 24"
          width="24"
          height="24"
        >
          <path d="M21 12.79A9 9 0 0111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );
}
