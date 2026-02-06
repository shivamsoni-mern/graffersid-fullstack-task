# Review & Rate - MERN Stack Application

A full-stack web application for reviewing and rating companies, built with MongoDB, Express, React, and Node.js.

## Features

✨ **Company Management**
- Add new company profiles with details (name, location, city, founding date)
- Display companies in a responsive list view
- Auto-generated company logos using ui-avatars API
- Search companies by name
- Filter companies by city
- Sort companies by name, rating, or newest

📝 **Review System**
- Add reviews with full name, subject, review text, and star ratings (1-5)
- View all reviews for a company with detailed information
- Sort reviews by latest, highest rating, or most relevant
- Like reviews and share functionality
- Automatic average rating calculation

🎨 **User Interface**
- Clean and modern design matching the Figma prototype
- Responsive layout for mobile and desktop
- Smooth animations and transitions
- Interactive modals for adding companies and reviews
- Star rating system

## Project Structure

```
graffer-full-stack/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── Company.js         # Company model
│   │   └── Review.js          # Review model
│   ├── routes/
│   │   ├── companyRoutes.js   # Company API endpoints
│   │   └── reviewRoutes.js    # Review API endpoints
│   ├── package.json
│   ├── .env
│   └── server.js              # Express server
├── frontend/
│   └── frontend/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Header.jsx
│       │   │   ├── CompanyCard.jsx
│       │   │   ├── AddCompanyModal.jsx
│       │   │   └── AddReviewModal.jsx
│       │   ├── pages/
│       │   │   ├── CompanyListing.jsx
│       │   │   └── CompanyDetail.jsx
│       │   ├── App.jsx
│       │   ├── App.css
│       │   ├── index.css
│       │   └── main.jsx
│       ├── package.json
│       └── vite.config.js
└── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (local or Atlas URI)

### 1. Install Dependencies

```bash
# From root directory
npm run install-all
```

Or install manually:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend/frontend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` folder:

```env
MONGODB_URI=mongodb://localhost:27017/graffer
PORT=5000
NODE_ENV=development
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/graffer
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB

**For local MongoDB:**
```bash
mongod
```

**For MongoDB Atlas:** Use the connection string in the `.env` file.

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# or
npm run dev
```

Backend will run on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend/frontend
npm run dev
```

Frontend will run on: `http://localhost:5173`

## API Endpoints

### Company Endpoints

- **GET** `/api/companies` - Get all companies (with optional search/filter/sort)
  - Query params: `search`, `city`, `sortBy`
- **POST** `/api/companies` - Add new company
- **GET** `/api/companies/:id` - Get company details
- **GET** `/api/cities/all` - Get all unique cities

### Review Endpoints

- **GET** `/api/reviews/company/:companyId` - Get reviews for a company
  - Query params: `sortBy` (date, rating, relevance)
- **POST** `/api/reviews` - Add new review
- **PUT** `/api/reviews/:id/like` - Like a review
- **PUT** `/api/reviews/:id/share` - Share a review

## Usage

1. **Add a Company:**
   - Click "Add Company" button
   - Fill in company details
   - Click "Add Company" to submit

2. **Search Companies:**
   - Use the search bar to find companies by name
   - Select a city to filter companies

3. **Sort Companies:**
   - Use the Sort dropdown to arrange by Name, Rating, or Newest

4. **View Company Details:**
   - Click "Detail Review" to view company profile and reviews

5. **Add a Review:**
   - Click "Add Review" from company card or detail page
   - Fill in review details and select a rating
   - Click "Submit Review"

6. **Interact with Reviews:**
   - Like reviews using the 👍 button
   - Share reviews using the 📤 button
   - Sort reviews by Latest, Highest Rating, or Most Relevant

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Vite** - Build tool

## Design Reference

The UI is designed to match the Figma prototype with:
- Clean, modern interface
- Purple accent color (#7c3aed)
- Responsive card-based layout
- Professional typography
- Smooth interactions and animations

## Company Logo Generation

Company logos are auto-generated using the [UI Avatars API](https://ui-avatars.com/):
- URL: `https://ui-avatars.com/api/?name=${companyName}&background=random&color=FFFFFF&size=128`
- Random background color for each company
- White text on colored background

## Future Enhancements

- User authentication and authorization
- Email notifications for reviews
- Advanced search and filtering options
- Review comments and discussions
- Image uploads for reviews
- Mobile app using React Native
- Analytics and insights dashboard
- Review moderation system

## License

ISC

## Support

For issues or questions, please create an issue in the repository.
