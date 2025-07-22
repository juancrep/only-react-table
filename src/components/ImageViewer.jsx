import React, { useState, useEffect } from 'react';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const ImageViewer = ({ isOpen, images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, onClose]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  if (!isOpen || images.length === 0) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-0"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl h-full max-h-[95vh] flex flex-col overflow-hidden shadow-none bg-transparent rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cierre */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-white bg-black bg-opacity-60 hover:bg-opacity-90 rounded-full z-20"
          title="Cerrar"
        >
          <XMarkIcon className="h-7 w-7" />
        </button>
        {/* Imagen principal */}
        <div className="flex-1 relative flex items-center justify-center">
          <img
            src={images[currentIndex]}
            alt={`Imagen ${currentIndex + 1}`}
            className={`max-w-full max-h-[80vh] object-contain transition-transform duration-300 cursor-zoom-in ${isZoomed ? 'scale-150' : 'scale-100'}`}
            onClick={toggleZoom}
            style={{ boxShadow: '0 4px 32px rgba(0,0,0,0.5)' }}
          />
          {/* Navegación */}
          {images.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-60 text-white p-3 rounded-full hover:bg-opacity-90 z-10"
                title="Anterior"
              >
                <ChevronLeftIcon className="h-7 w-7" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-60 text-white p-3 rounded-full hover:bg-opacity-90 z-10"
                title="Siguiente"
              >
                <ChevronRightIcon className="h-7 w-7" />
              </button>
            </>
          )}
        </div>
        {/* Miniaturas flotantes */}
        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 bg-black bg-opacity-40 px-4 py-2 rounded-lg z-20">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-14 h-14 border-2 rounded-md overflow-hidden transition-all duration-200 hover:scale-105 ${index === currentIndex ? 'border-blue-400 shadow-lg' : 'border-gray-300 hover:border-gray-400'}`}
                style={{ outline: 'none' }}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
        {/* Indicador de posición */}
        <div className="absolute top-4 left-4 text-white text-sm bg-black bg-opacity-50 px-3 py-1 rounded-full z-20">
          {currentIndex + 1} / {images.length}
        </div>
        {/* Zoom */}
        <button
          onClick={toggleZoom}
          className="absolute bottom-6 right-6 p-2 text-white bg-black bg-opacity-60 hover:bg-opacity-90 rounded-full z-20"
          title="Zoom"
        >
          <MagnifyingGlassIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default ImageViewer; 