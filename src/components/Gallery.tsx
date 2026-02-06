import React from 'react';
import PhotoCard from './PhotoCard';
import { Photo } from '../types';

interface GalleryProps {
  photos: Photo[];
  onPhotoSelect: (photo: Photo) => void;
}

const Gallery: React.FC<GalleryProps> = ({ photos, onPhotoSelect }) => {
  return (
    <div className="gallery">
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          onSelect={onPhotoSelect}
          index={index}
        />
      ))}
    </div>
  );
};

export default Gallery;
