import React from 'react';

interface SidebarProps {
  email: string;
  onEmailChange: (email: string) => void;
  onSendContact: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ email, onEmailChange, onSendContact }) => {
  const scrollToFooter = () => {
    const footer = document.querySelector('.footer');
    if (footer) {
      footer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <h2 className="sidebar-title">10 г</h2>
        
        <button className="install-side-btn" onClick={scrollToFooter}>
          <span className="install-side-icon">⬇️</span>
          <span className="install-side-text">к установке</span>
        </button>
        
        <div className="sidebar-section">
          <h3>информация</h3>
          <p className="sidebar-text">галерея фотографий класса 10 г</p>
        </div>

        <div className="sidebar-footer">
          <p>© 2026</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
