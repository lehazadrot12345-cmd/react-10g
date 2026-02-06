import React, { useEffect } from 'react';
import { Photo } from '../types';

interface ModalProps {
  photo: Photo;
  onClose: () => void;
  onDownload: () => void;
  onWallpaper: () => void;
}

const Modal: React.FC<ModalProps> = ({ photo, onClose, onDownload, onWallpaper }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal active" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <img src={photo.src} alt={photo.alt} id="modalImage" />
        <div className="modal-actions">
          <button className="action-btn wallpaper-btn" onClick={onWallpaper}>
            <span>⚙️</span> установить
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
