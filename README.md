# React + Tailwind Dashboard with Cloudinary

A React-based dynamic user interface that allows real-time customization of header, navigation, and footer components with Cloudinary image upload integration.

The project also includes:
- **Cloudinary unsigned image upload** for the Header image.
- **React Context API** for global state management.
- **localStorage** persistence to retain updates after a refresh.
- **Optional Node.js + Express backend** for API storage.
  
##  Features


### 1. Header Component
- Displays a **title** and an **uploaded image**.
- Uses Cloudinary for image uploads.
- Styled using Tailwind CSS.


### 2. Navbar Component
- Displays **three navigation links**.
- Each link (text + URL) is editable through the Dashboard.
- Responsive horizontal alignment.


### 3. Footer Component
- Displays **contact information** (email, phone, address).
- All fields are editable from the Dashboard.


### 4. Dashboard Page
- Editable inputs for Header, Navbar, and Footer.
- Integrated Cloudinary upload functionality.
- Image preview before upload.
- Data stored in localStorage (or optional backend).


### 5. Bonus Features
- **Preview uploaded image before saving.**
- **localStorage** for persistence.
- **React Context** for global state.
- **Optional backend API** to save and retrieve content.


---
## Tech Stack
**Frontend:**
- React 

- Vite

- Tailwind CSS 

- Axios/Fetch API
  
**Backend**
- Node.js

- Express.js

- Cloudinary SDK

