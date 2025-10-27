import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// API functions
export const apiService = {
  // Get all components data
  getComponents: async () => {
    const response = await api.get('/components');
    return response.data;
  },

  // Update components data
  updateComponents: async (data) => {
    const response = await api.put('/components', data);
    return response.data;
  },

  // Upload image to Cloudinary
  uploadImage: async (imageFile) => {
    // Convert file to base64 for Cloudinary
    const reader = new FileReader();
    
    return new Promise((resolve, reject) => {
      reader.onloadend = async () => {
        try {
          const base64Image = reader.result;
          const response = await api.post('/upload', { image: base64Image });
          resolve(response.data.imageUrl);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = reject;
      reader.readAsDataURL(imageFile);
    });
  },
};

export default apiService;
