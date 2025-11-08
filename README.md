# Basic E-commerce Assignment using React, Node.js, and MongoDB
   Overview

  This project is a simple full-stack e-commerce web application that allows users to view products, add them to the cart, proceed to checkout, and generate a receipt.
  It is built using React.js for the frontend, Node.js with Express.js for the backend, and MongoDB as the database.

# Demo video link 
  https://drive.google.com/file/d/1ZBCOX4lhIMV-6kHOAsm78WqLnjrVDo0L/view?usp=sharing

## Folder Structure
 AssignmentApp/Frontend/       # React-based frontend
 AssignmentApp/Backend/        # Node.js + Express backend with MongoDB
## Frontend
   Technologies Used

   React.js,HTML5, CSS3,JavaScript (ES6+)

### Features

  1.Displays a list of products
  2.Add and remove items from the cart
  3.Checkout and receipt generation pages

### How to Run
Navigate to the Frontend folder

cd Frontend


Install dependencies

npm install


Start the development server

npm start


Open the application in your browser at

http://localhost:3000

## Backend
### Technologies Used

Node.js,Express.js,MongoDB (Mongoose)

### Features
  1.Product data management

  2.Cart and checkout handling

  3.API endpoints for frontend integration

### How to Run

  Navigate to the Backend folder

  cd Backend


  Install dependencies

  npm install


  Create a .env file and add your MongoDB connection string:

  MONGO_URI=your_mongodb_connection_string
  PORT=5000


  Start the server

  node server.js


  The backend runs at

http://localhost:5000

### Integration

The frontend communicates with the backend using RESTful APIs for fetching and managing data related to products, carts, and orders.
