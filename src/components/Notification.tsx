import React, { useEffect } from 'react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
}

const Notification: React.FC<NotificationProps> = ({ message, type }) => {
  const [isVisible, setIsVisible] = React.useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`notification ${isVisible ? 'show' : ''}`} style={{
      background: type === 'success' ? '#10b981' : '#ef4444'
    }}>
      <span>{message}</span>
    </div>
  );
};

export default Notification;
