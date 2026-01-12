
import React, { useState } from 'react';

interface ImageWithPlaceholderProps {
  src: string;
  placeholder?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

const ImageWithPlaceholder: React.FC<ImageWithPlaceholderProps> = ({
  src,
  placeholder,
  alt,
  className = "",
  containerClassName = ""
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Visual Placeholder (Blurred low-res or solid color) */}
      {!isLoaded && (
        <div 
          className="absolute inset-0 z-10 bg-slate-200 animate-pulse transition-opacity duration-500"
          style={{
            backgroundImage: placeholder ? `url(${placeholder})` : 'none',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(10px)',
          }}
        />
      )}
      
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`transition-all duration-700 ease-in-out ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'} ${className}`}
      />
    </div>
  );
};

export default ImageWithPlaceholder;
