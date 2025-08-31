
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const Header = () => {
  const [theme, setTheme] = useState('light');
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [isPlusMenuOpen, setPlusMenuOpen] = useState(false);
  const plusMenuRef = useRef<HTMLDivElement>(null);

  // Effect to set the theme on initial load from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      setTheme('dark');
    } else {
      document.body.classList.remove('dark-mode');
      setTheme('light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.classList.toggle('dark-mode');
  };

  // Effect to handle clicks outside of the plus menu to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (plusMenuRef.current && !plusMenuRef.current.contains(event.target as Node)) {
        setPlusMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="main-header">
      <div className="container">
        <Link href="/">
          <a className="logo" aria-label="LoopWar.dev Home">L</a>
        </Link>
        
        <nav className="main-nav">
          <ul className={`nav-links ${isMobileNavOpen ? 'active' : ''}`} id="nav-links">
            <li><a href="#showcase">Showcase</a></li>
            <li><a href="#meetup">AI Meetup</a></li>
            <li><a href="#community">Community</a></li>
          </ul>
          <div className="nav-actions">
            <button className="theme-switcher" onClick={toggleTheme} aria-label="Toggle dark mode">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <div 
              className={`plus-button-container ${isPlusMenuOpen ? 'active' : ''}`} 
              ref={plusMenuRef}
            >
              <button className="plus-button" onClick={() => setPlusMenuOpen(o => !o)} aria-label="Open menu">+</button>
              <div className="dropdown-menu">
                <Link href="/join"><a className="dropdown-btn btn-join">Join the War</a></Link>
                <Link href="/login"><a className="dropdown-btn btn-login">Login</a></Link>
              </div>
            </div>
          </div>
          <button 
            className="hamburger" 
            onClick={() => setMobileNavOpen(o => !o)} 
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileNavOpen}
          >
            &#9776;
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
