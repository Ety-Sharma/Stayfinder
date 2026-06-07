# StayFinder

A full-stack property listing and review platform built using Node.js, Express.js, MongoDB, and EJS.

## Features

* User Authentication (Signup/Login/Logout)
* Authorization for Listings and Reviews
* Create, Read, Update, and Delete Listings
* Review System with Star Ratings
* Protected Routes
* MVC Architecture
* Flash Messages
* Responsive User Interface

## Tech Stack

### Frontend

* HTML
* CSS
* Bootstrap
* EJS

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Authentication

* Passport.js
* Express Session

## Project Structure

* controllers/
* models/
* routes/
* views/
* public/

## Installation

1. Clone the repository

```bash
git clone  https://github.com/Ety-Sharma/Stayfinder.git
```

2. Install dependencies

```bash
npm install
```

3. Create a .env file and add your environment variables

4. Run the project

```bash
node app.js
```
## Environment Variables

Create a `.env` file and add:

ATLASDB_URL=your_mongodb_connection_string

SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name

CLOUD_API_KEY=your_cloudinary_api_key

CLOUD_API_SECRET=your_cloudinary_api_secret

## Future Improvements

* Image Upload Support
* Search and Filter Functionality
* Map Integration
* Booking System
* Cloud Deployment

## Author

Ety Sharma
