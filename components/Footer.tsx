
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-left">
          <p className="copyright">&copy; {new Date().getFullYear()} LoopWar.dev. All Rights Reserved.</p>
        </div>
        <div className="footer-right">
          <ul className="footer-nav">
            <li><Link href="/about"><a>About</a></Link></li>
            <li><Link href="/privacy"><a>Privacy</a></Link></li>
            <li><Link href="/terms"><a>Terms</a></Link></li>
            <li><Link href="/contact"><a>Contact</a></Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
