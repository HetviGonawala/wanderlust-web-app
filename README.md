# Wanderlust

A full-stack Airbnb-inspired travel accommodation platform built with Node.js, Express.js, MongoDB, and EJS.

Users can explore destinations, search listings, filter stays by category, create and manage listings, upload images, share reviews with ratings, and discover locations through interactive maps.

## Live Demo

[Visit Wanderlust](https://wanderlust-web-app-usd6.onrender.com)

## Features

### Authentication & Authorization
- User Authentication (Sign Up, Login, Logout)
- Only listing owners can edit/delete listings
- Only review authors can delete their own reviews

### Listings Management
- Create, Edit and Delete Listings
- Image Uploads using Cloudinary

### Discovery & Search
- Search Functionality
- Category-Based Filters
- Interactive Maps using Leaflet

### Reviews
- Reviews and Ratings System

### User Experience
- Responsive and User-Friendly Interface
- Flash Messages and Form Validation

## Tech Stack

### Frontend

* HTML5
* CSS3
* Bootstrap 5
* JavaScript (ES6)
* EJS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication & Authorization

* Passport.js
* Express Session

### Storage & Maps

* Cloudinary
* Leaflet

### Deployment

* Render

## Screenshots

### Home Page (All Listings)
![Home Page](assets/screenshots/home.png)

### Search Results
![Search Results](assets/screenshots/search.png)

### Category-Based Filters
![Filters Result](assets/screenshots/filters.png)

### Listing Details Page
![Listing Details](assets/screenshots/listingDetails.png)

### Map Section
![Map](assets/screenshots/map.png)

### Reviews Form
![Review Form](assets/screenshots/review-form.png)

### All Reviews
![All Reviews](assets/screenshots/allreviews.png)

### Create Listing
![Create Listing](assets/screenshots/createlisting.png)

### Edit Listing (Image Preview)
![Edit Listing](assets/screenshots/editListing.png)

## Installation

```bash
git clone https://github.com/HetviGonawala/wanderlust-web-app.git
cd wanderlust-web-app
npm install
npm start
```

## Environment Variables

Create a `.env` file in the project root and add:

```env
ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

## Author

**Hetvi Gonawala**

GitHub: [HetviGonawala](https://github.com/HetviGonawala)

LinkedIn: [Hetvi Gonawala](https://www.linkedin.com/in/hetvi-gonawala-aa400b411/)

## License

This project is developed for educational and portfolio purposes.