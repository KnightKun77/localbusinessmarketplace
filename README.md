# Local Business Marketplace

A full-stack web app for connecting local sellers and customers. Features authentication, product management, order placement, and a seller dashboard.

## Features
- Customer & Seller registration/login
- Sellers: Add, view, and delete products
- Customers: Browse, add to cart, and place orders
- Seller dashboard: Manage products and view orders
- JWT authentication

## Project Structure
- `backend/` — Node.js/Express API, MongoDB models, authentication
- `frontend/` — HTML, Bootstrap, and JS for UI

## Setup Instructions

### 1. Backend
- Install dependencies:
  ```sh
  cd backend
  npm install
  ```
- Create a `.env` file in `backend/`:
  ```env
  MONGO_URI=mongodb://localhost:27017/localbiz
  JWT_SECRET=your_jwt_secret
  PORT=5000
  ```
- Start the server:
  ```sh
  npm run dev
  # or
  npm start
  ```

### 2. Frontend
- Open `frontend/index.html` in your browser.
- For full functionality, use `login.html`/`register.html` to log in as customer or seller.
- Seller dashboard: `seller-dashboard.html` (requires seller login)
- Customer shopping: `customer.html` (requires customer login to place orders)

## Notes
- Make sure MongoDB is running locally.
- The backend runs on `http://localhost:5000` by default.
- You can use tools like [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for frontend hot reload.
