import React, { useState, useCallback } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Filters from './components/Filters';
import Header from './components/Header';
import Gallery from './components/Gallery';
import Modal from './components/Modal';
import Notification from './components/Notification';
import UploadSection from './components/UploadSection';
import Footer from './components/Footer';
import { Photo } from './types';

const DEFAULT_PHOTOS: Photo[] = [
  { id: '1', src: '/images/photo_01.jpeg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '2', src: '/images/photo_02.jpeg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '3', src: '/images/photo_03.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '4', src: '/images/photo_09.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '5', src: '/images/photo_15.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '6', src: '/images/photo_22.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '7', src: '/images/photo_25.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '8', src: '/images/supawork-999ce1ac636b4eebbf0eb8e3dd57ae5a.jpeg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '9', src: '/images/supawork-a1b2a084ad284765814b2730599b8a1e.jpeg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '10', src: '/images/wmremove-transformed.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '11', src: '/images/photo_11.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '12', src: '/images/photo_12.jpeg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '13', src: '/images/photo_13.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '14', src: '/images/photo_14.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '15', src: '/images/photo_15_b.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '16', src: '/images/photo_16.jpg', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '17', src: '/images/photo_17.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '18', src: '/images/photo_18.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '19', src: '/images/photo_19.png', alt: 'фото', title: 'фото', category: 'nature' },
  { id: '20', src: '/images/photo_20.jpeg', alt: 'фото', title: 'фото', category: 'nature' }
];

type Category = 'all' | 'nature' | 'city' | 'abstract';

interface NotificationData {
  message: string;
  type: 'success' | 'error';
}

function App() {
  const [photos, setPhotos] = useState<Photo[]>(DEFAULT_PHOTOS);
  const [currentFilter, setCurrentFilter] = useState<Category>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [notification, setNotification] = useState<NotificationData | null>(null);
  const [email, setEmail] = useState('');

  const filteredPhotos = currentFilter === 'all'
    ? photos
    : photos.filter(photo => photo.category === currentFilter);

  const showNotification = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const handleInstall = useCallback(() => {
    showNotification('⚡ начинаем устанавливать коллекцию...');
    
    // Скачиваем все фото кроме header
    const photosToDownload = photos.filter(photo => !photo.src.includes('header'));
    
    let index = 0;
    const downloadNext = () => {
      if (index >= photosToDownload.length) {
        showNotification(`✓ коллекция установлена! (${photosToDownload.length} файлов)`);
        return;
      }
      
      const photo = photosToDownload[index];
      index++;
      
      fetch(photo.src)
        .then(response => response.blob())
        .then(blob => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `коллекция-${photo.id}.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          
          // Скачиваем следующее фото через 500ms
          setTimeout(downloadNext, 500);
        })
        .catch(error => {
          console.error(`Ошибка скачивания фото ${photo.id}:`, error);
          setTimeout(downloadNext, 500);
        });
    };
    
    downloadNext();
  }, [photos, showNotification]);

  const handleDownload = useCallback(async () => {
    if (!selectedPhoto) return;
    
    try {
      const response = await fetch(selectedPhoto.src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `фото-${selectedPhoto.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      showNotification('✓ фото скачано!');
    } catch (error) {
      showNotification('✗ ошибка при скачивании', 'error');
    }
  }, [selectedPhoto, showNotification]);

  const handleWallpaper = useCallback(async () => {
    if (!selectedPhoto) return;
    
    try {
      const response = await fetch(selectedPhoto.src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `обои-${selectedPhoto.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      showNotification('✓ обои скачаны, установите вручную в параметрах!');
      setSelectedPhoto(null);
    } catch (error) {
      showNotification('✗ ошибка при скачивании', 'error');
    }
  }, [selectedPhoto, showNotification]);

  const handlePhotoUpload = useCallback((newPhotos: Photo[]) => {
    setPhotos(prev => [...prev, ...newPhotos]);
    showNotification('✓ фотографии загружены!');
  }, [showNotification]);

  const handleSendContact = useCallback(() => {
    if (!email.trim()) {
      showNotification('✗ введите email', 'error');
      return;
    }
    showNotification(`✓ данные отправлены на ${email}`);
    setEmail('');
  }, [email, showNotification]);

  return (
    <div className="app">
      <Header onInstall={handleInstall} />
      <Sidebar 
        email={email}
        onEmailChange={setEmail}
        onSendContact={handleSendContact}
      />
      <div className="main-content">
        <div className="container">
          <Gallery
            photos={filteredPhotos}
            onPhotoSelect={setSelectedPhoto}
          />
        </div>

        <Footer onInstall={handleInstall} />
      </div>

      {selectedPhoto && (
        <Modal
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          onDownload={handleDownload}
          onWallpaper={handleWallpaper}
        />
      )}

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
        />
      )}
    </div>
  );
}

export default App;
