# 🏡 BookMyStay

BookMyStay is a full-stack accommodation booking web application inspired by Airbnb. It allows users to explore, create, edit, and review property listings with secure authentication and image uploads.

## 🚀 Live Demo

🔗 https://bookmystay-ccp7.onrender.com

## 📌 Features

- 🔐 User Authentication (Signup, Login & Logout)
- 🏠 Create, Read, Update & Delete Listings (CRUD)
- ⭐ Add and Delete Reviews
- ☁️ Image Upload using Cloudinary
- 📍 Interactive Maps with MapTiler
- 💾 MongoDB Atlas Database
- 🔒 Session-based Authentication with Passport.js
- 💬 Flash Messages for User Feedback
- 📱 Responsive User Interface
- 🎨 EJS Templates with Bootstrap Styling

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- EJS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- Passport.js
- Passport Local
- Express Session

### Image Storage
- Cloudinary
- Multer

### Maps
- MapTiler SDK

### Deployment
- Render

---

## 📂 Project Structure

```
BookMyStay/
│
├── models/
├── routes/
├── controllers/
├── middleware/
├── utils/
├── views/
├── public/
│
├── app.js
├── cloudConfig.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/RENUKA2006-S/BookMyStay-.git
```

### 2. Navigate to the Project Folder

```bash
cd BookMyStay-
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Create a `.env` File

Create a `.env` file in the root directory and add:

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_maptiler_api_key
```

### 5. Start the Application

```bash
node app.js
```

or

```bash
nodemon app.js
```

The application will run on:

```
http://localhost:8080
```

---

## 📸 Screenshots

### Home Page

_Add a screenshot here_

### Listing Details

_Add a screenshot here_

### Login Page

_Add a screenshot here_

### Create Listing

_Add a screenshot here_

---

## 📚 NPM Packages Used

- express
- mongoose
- dotenv
- ejs
- ejs-mate
- method-override
- express-session
- connect-mongo
- passport
- passport-local
- passport-local-mongoose
- connect-flash
- multer
- cloudinary
- multer-storage-cloudinary
- joi
- @maptiler/sdk

---

## 🔒 Environment Variables

| Variable | Description |
|----------|-------------|
| ATLASDB_URL | MongoDB Atlas Connection URL |
| SECRET | Session Secret |
| CLOUD_NAME | Cloudinary Cloud Name |
| CLOUD_API_KEY | Cloudinary API Key |
| CLOUD_API_SECRET | Cloudinary API Secret |
| MAP_TOKEN | MapTiler API Key |

---

## 🎯 Future Enhancements

- ❤️ Wishlist Feature
- 🔍 Advanced Search & Filters
- 💳 Online Payment Integration
- 📅 Booking Calendar
- 📍 Nearby Attractions
- 📱 Progressive Web App (PWA)
- 📧 Email Verification
- 🔔 Notifications

---

## 👩‍💻 Author

**Renuka Shete**

GitHub: https://github.com/RENUKA2006-S

LinkedIn: www.linkedin.com/in/renuka-shete-38475b339

---

## ⭐ Show Your Support

If you found this project helpful, please give it a ⭐ on GitHub!

Happy Coding! 🚀
