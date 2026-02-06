import React from 'react';

interface FooterProps {
  onInstall: () => void;
}

const Footer: React.FC<FooterProps> = ({ onInstall }) => {
  return (
    <footer className="footer">
      <button className="footer-btn" onClick={onInstall}>
        <span className="footer-icon">⚙️</span>
        <span className="footer-text">установить</span>
      </button>
    </footer>
  );
};

export default Footer;
