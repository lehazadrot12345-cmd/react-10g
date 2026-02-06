import React from 'react';

interface HeaderProps {
  onInstall: () => void;
}

const Header: React.FC<HeaderProps> = ({ onInstall }) => {
  return (
    <header className="header" style={{ backgroundImage: 'url(/images/header.png)', backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="header-content">
        <h1 className="title">10 г</h1>
        <p className="subtitle">Общее</p>
      </div>
    </header>
  );
};

export default Header;
