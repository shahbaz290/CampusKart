# CampusKart

A full-stack campus marketplace that helps students buy, sell, and donate academic resources and everyday campus essentials.

**Live Demo:** [campuskart11.netlify.app](https://campuskart11.netlify.app/)  
**Repository:** [github.com/shahbaz290/CampusKart](https://github.com/shahbaz290/CampusKart)

## Overview

CampusKart is designed to make peer-to-peer exchange within a campus community easier. Students can explore listings, publish items they want to sell or donate, manage their own listings, and connect with sellers through WhatsApp.

The project includes a vanilla JavaScript frontend and a Node.js/Express backend backed by MongoDB.

## Features

- **Browse listings** – Explore items posted by other students.
- **Create listings** – Add items with details, category, condition, price/status, and images.
- **Manage your listings** – View and manage listings associated with your account.
- **Search and discovery** – Search listings and use category filters, sorting, and pagination.
- **Authentication** – Register and log in to access account-related functionality.
- **Protected operations** – JWT-based authentication and seller-specific authorization for listing operations.
- **Image uploads** – Upload listing images using Multer and store them in Cloudinary.
- **Direct communication** – Contact sellers through WhatsApp.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| File uploads | Multer |
| Image storage | Cloudinary |
| Deployment | Netlify (frontend), Render (backend) |

## Project Structure

```text
CampusKart/
├── Backend/
│   ├── src/
│   │   ├── controllers/     # User and listing request handlers
│   │   ├── middlewares/     # Authentication, upload and error middleware
│   │   ├── models/          # Mongoose data models
│   │   ├── routes/          # User and listing API routes
│   │   ├── utils/           # API helpers and Cloudinary configuration
│   │   ├── app.js
│   │   ├── db.js
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── images/
│   ├── *.html
│   ├── *.css
│   └── *.js
│
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- A Cloudinary account for image storage

### 1. Clone the repository

```bash
git clone https://github.com/shahbaz290/CampusKart.git
cd CampusKart
```

### 2. Configure the backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend/` directory:

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string

FRONTEND_URL=http://localhost:3000

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=7d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

The token expiry values above are examples; choose values appropriate for your deployment. For production, set `FRONTEND_URL` to your deployed frontend origin.

Keep your actual credentials private and never commit your `.env` file.

### 3. Start the backend

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend uses port `8000` by default unless `PORT` is set to another value.

### 4. Run the frontend

Open `Frontend/index.html` using a local development server (recommended) or configure your preferred static hosting server.

The frontend API base URL is configured in `Frontend/config.js`. The current configuration uses `http://localhost:8000` locally and the deployed Render backend URL otherwise. Update it when using a different backend instance.

## Deployment

The project is configured around a separate frontend and backend deployment:

- **Frontend:** Netlify
- **Backend:** Render

For a new deployment, configure the backend environment variables in the hosting provider and update the frontend API base URL to the deployed backend URL.

## Future Improvements

Potential areas for further development include:

- Automated backend and frontend tests
- Stronger request validation and API documentation
- Improved authentication/session handling
- Better image lifecycle management and cleanup
- Additional accessibility and performance improvements

## Author

**Mohammad Shahbaz**  
B.Tech, Computer Science & Engineering

- GitHub: [@shahbaz290](https://github.com/shahbaz290)
- LinkedIn: [Mohammad Shahbaz](https://linkedin.com/in/mohammad-shahbaz-8a2990318)

---

If you find this project useful, consider giving the repository a star.
