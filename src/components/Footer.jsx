import React from 'react';

const Footer = ({ contactInfo }) => {
  return (
    <footer className="bg-gray-900 text-white p-6 mt-8">
      <div className="container mx-auto text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <h3 className="font-bold mb-2">Email</h3>
            <p>{contactInfo?.email || 'geethmianjani02@example.com'}</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Phone</h3>
            <p>{contactInfo?.phone || '+94 75 897 6411'}</p>
          </div>
          <div>
            <h3 className="font-bold mb-2">Address</h3>
            <p>{contactInfo?.address || '685/7 , korathota, kaduwela'}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;