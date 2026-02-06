import React, { useRef } from 'react';
import { Photo } from '../types';

interface UploadSectionProps {
  onPhotosUpload: (photos: Photo[]) => void;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onPhotosUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPhotos: Photo[] = [];
    let loadedCount = 0;

    Array.from(files).forEach((file, index) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        const src = event.target?.result as string;
        const id = String(Date.now() + index);
        
        newPhotos.push({
          id,
          src,
          alt: file.name,
          title: file.name.split('.')[0],
          category: 'nature'
        });

        loadedCount++;
        if (loadedCount === files.length) {
          onPhotosUpload(newPhotos);
        }
      };
      
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-section">
      <h2>загрузить фото</h2>
      <div className="upload-area">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="file-input"
          id="file-input"
        />
        <label htmlFor="file-input" className="upload-label">
          <span className="upload-icon">📸</span>
          <span className="upload-text">выберите фото или перетащите их сюда</span>
        </label>
      </div>
    </div>
  );
};

export default UploadSection;
