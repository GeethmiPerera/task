import React, { useState } from 'react';
import apiService from '../services/api';

const Dashboard = ({ componentsData, updateComponentsData }) => {
  const [activeTab, setActiveTab] = useState('header');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Header handlers
  const handleHeaderTitleChange = (e) => {
    updateComponentsData('header', {
      ...componentsData.header,
      title: e.target.value
    });
  };

  const handleHeaderImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Show local preview immediately
      const localImageUrl = URL.createObjectURL(file);
      updateComponentsData('header', {
        ...componentsData.header,
        imageUrl: localImageUrl
      });

      // Upload to Cloudinary
      setUploading(true);
      setUploadProgress(0);
      
      try {
        // Simulate progress
        const progressInterval = setInterval(() => {
          setUploadProgress(prev => {
            if (prev >= 90) {
              clearInterval(progressInterval);
              return 90;
            }
            return prev + 10;
          });
        }, 200);

        const cloudinaryUrl = await apiService.uploadImage(file);
        
        clearInterval(progressInterval);
        setUploadProgress(100);
        
        // Update with Cloudinary URL
        updateComponentsData('header', {
          ...componentsData.header,
          imageUrl: cloudinaryUrl
        });

        setTimeout(() => {
          setUploading(false);
          setUploadProgress(0);
        }, 1000);

      } catch (error) {
        console.error('Upload failed:', error);
        setUploading(false);
        setUploadProgress(0);
        alert('Image upload failed. Please try again.');
      }
    }
  };

  // Navbar handlers
  const handleNavbarLinkChange = (index, field, value) => {
    const updatedLinks = [...componentsData.navbar.links];
    updatedLinks[index] = {
      ...updatedLinks[index],
      [field]: value
    };
    
    updateComponentsData('navbar', {
      links: updatedLinks
    });
  };

  // Footer handlers
  const handleFooterChange = (field, value) => {
    updateComponentsData('footer', {
      contactInfo: {
        ...componentsData.footer.contactInfo,
        [field]: value
      }
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 p-6 max-h-96 overflow-y-auto shadow-2xl">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Control Panel</h2>
          <div className="text-sm text-gray-500">
            Changes save automatically
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex space-x-2 mb-6 bg-gray-100 p-1 rounded-lg">
          {['header', 'navbar', 'footer'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === tab 
                  ? 'bg-white text-blue-600 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Header Tab */}
        {activeTab === 'header' && (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">Header Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={componentsData.header.title}
                    onChange={handleHeaderTitleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Enter header title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Header Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleHeaderImageChange}
                    disabled={uploading}
                    className="w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
                  />
                  
                  {uploading && (
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                        <span>Uploading to Cloudinary</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  {componentsData.header.imageUrl && !uploading && (
                    <div className="mt-3 p-3 bg-white border border-gray-200 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-2">Image Preview:</p>
                      <img 
                        src={componentsData.header.imageUrl} 
                        alt="Preview" 
                        className="w-24 h-24 object-cover rounded-lg border-2 border-gray-300"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        {componentsData.header.imageUrl.includes('cloudinary.com') 
                          ? ' Stored in Cloudinary' 
                          : 'Local preview (uploading)'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navbar Tab */}
        {activeTab === 'navbar' && (
          <div className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-green-800 mb-4">Navigation Settings</h3>
              
              <div className="space-y-4">
                {componentsData.navbar.links.map((link, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-800 mb-3 flex items-center">
                      Navigation Link {index + 1}
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Link Label
                        </label>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => handleNavbarLinkChange(index, 'label', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          placeholder="Enter link label"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Link URL
                        </label>
                        <input
                          type="text"
                          value={link.url}
                          onChange={(e) => handleNavbarLinkChange(index, 'url', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          placeholder="Enter link URL"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer Tab */}
        {activeTab === 'footer' && (
          <div className="space-y-6">
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-purple-800 mb-4">Footer Settings</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={componentsData.footer.contactInfo.email}
                    onChange={(e) => handleFooterChange('email', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter email address"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={componentsData.footer.contactInfo.phone}
                    onChange={(e) => handleFooterChange('phone', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Enter phone number"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    value={componentsData.footer.contactInfo.address}
                    onChange={(e) => handleFooterChange('address', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-vertical"
                    placeholder="Enter full address"
                    rows="3"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;