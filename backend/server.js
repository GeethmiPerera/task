const express = require('express');
const cors = require('cors');
const cloudinary = require('cloudinary').v2;
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// In-memory storage (replace with database in production)
let componentsData = {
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
      email: 'contact@example.com',
      phone: '+1 (555) 123-4567',
      address: '123 Main St, City, State 12345'
    }
  }
};

// Routes

// Get all component data
app.get('/api/components',(req,res) =>{
    res.json(componentsData);
});

// Update component data
app.put('/api/components', (req, res) => {
  componentsData = { ...componentsData, ...req.body };
  res.json({ message: 'Components updated successfully', data: componentsData });
});

// Upload image to Cloudinary
app.post('/api/upload', async (req, res) => {
  try {
    const { image } = req.body;
    
    if (!image) {
      return res.status(400).json({ error: 'No image data provided' });
    }

    // Upload to Cloudinary
    const uploadResponse = await cloudinary.uploader.upload(image, {
      upload_preset: 'react_upload_preset',
    });

    res.json({
      message: 'Image uploaded successfully',
      imageUrl: uploadResponse.secure_url
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});