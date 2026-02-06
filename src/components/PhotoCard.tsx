import React from 'react';
import { Photo } from '../types';

interface PhotoCardProps {
  photo: Photo;
  onSelect: (photo: Photo) => void;
  index: number;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, onSelect, index }) => {
  return (
    <div 
      className="photo-card"
      style={{ '--card-delay': `${index * 0.1}s` } as React.CSSProperties}
      onClick={() => onSelect(photo)}
    >
      <div className="photo-wrapper">
        <img src={photo.src} alt={photo.alt} loading="lazy" />
        <div className="photo-overlay">
          <button
            className="photo-btn"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(photo);
            }}
          >
            установить
          </button>
        </div>
      </div>
      <div className="photo-info">
        <h3>{photo.title}</h3>
        <p>{photo.category}</p>
      </div>
    </div>
  );
};

export default PhotoCard;
