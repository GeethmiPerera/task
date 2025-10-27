import React from 'react';

const Navbar = ({ links }) => {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto">
        <ul className="flex justify-center space-x-8">
          {links && links.map((link, index) => (
            <li key={index}>
              <a 
                href={link.url || '#'} 
                className="hover:text-blue-300 transition duration-300">
                {link.label || `Link ${index + 1}`}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;