import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

function App() {
  // Default state
  const [componentsData, setComponentsData] = useState({
    header: {
      title: 'Welcome to Our Website',
      imageUrl: ''
    },
    navbar: {
      links: [
        { label: 'Home', url: '#' },
        { label: 'About', url: '#' },
        { label: 'Contact', url: '#' }
      ]
    },
    footer: {
      contactInfo: {
        email: 'geethmianjani02@gmail.com',
        phone: '+94 75 8976 411',
        address: '685/7, korathota, kaduwela'
      }
    }
  });

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('componentsData');
    if (savedData) {
      setComponentsData(JSON.parse(savedData));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('componentsData', JSON.stringify(componentsData));
  }, [componentsData]);

  const updateComponentsData = (section, data) => {
    setComponentsData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        title={componentsData.header.title} 
        imageUrl={componentsData.header.imageUrl} 
      />
      <Navbar links={componentsData.navbar.links} />
      
      <main className="flex-grow container mx-auto p-4">
        <h2 className="text-2xl font-bold text-center my-8">
          Welcome to our dynamic website!
        </h2>
        <p className="text-center text-gray-600">
          Use the dashboard below to customize the header, navigation, and footer.
        </p>
      </main>

      <Dashboard 
        componentsData={componentsData}
        updateComponentsData={updateComponentsData}
      />
      
      <Footer contactInfo={componentsData.footer.contactInfo} />
    </div>
  );
}

export default App;