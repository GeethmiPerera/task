import React from 'react';

const Header = ({ title, imageUrl }) => {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto flex flex-col items-center">
        <h1 className="text-3xl font-bold mb-4">{title || 'Default Title'}</h1>
        {imageUrl && (
          <img 
            src={imageUrl} 
            alt="Header" 
            className="w-32 h-32 object-cover rounded-full border-4 border-white"
          />
        )}
      </div>
    </header>
  );
};

export default Header;