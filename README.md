# E-Commerce Cart System

A modern React-based e-commerce application with shopping cart functionality, product filtering, and checkout process.

## Features

- **Product Listing**: Browse products from FakeStore API with search and filtering
- **Product Details**: View detailed product information with images and descriptions
- **Shopping Cart**: Add/remove items, update quantities with persistent storage
- **Categories & Filters**: Filter by category and sort by name/price
- **Checkout Process**: Complete order form with validation
- **Responsive Design**: Mobile-friendly interface
- **Context API**: Global state management for cart functionality
- **LocalStorage**: Cart persistence between browser sessions

## Tech Stack

- **Frontend**: React 19, React Router DOM
- **State Management**: React Context API + useReducer
- **HTTP Client**: Axios
- **Styling**: CSS3 with Grid/Flexbox
- **API**: FakeStore API (https://fakestoreapi.com)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ecommerce
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with cart count
│   ├── ProductList.js     # Product grid with search/filter
│   ├── ProductDetails.js  # Individual product page
│   ├── Cart.js           # Shopping cart management
│   └── Checkout.js       # Order completion form
├── context/
│   └── CartContext.js    # Global cart state management
├── App.js                # Main app routing
└── index.js              # App entry point
```

## Key Features Explained

### Cart Management
- Add products to cart with automatic quantity handling
- Update quantities or remove items
- Persistent storage using localStorage
- Real-time cart total calculation

### Product Filtering
- Search products by name
- Filter by product categories
- Sort by name or price (ascending/descending)

### Routing
- `/` - Product listing page
- `/product/:id` - Product details page
- `/cart` - Shopping cart page
- `/checkout` - Order completion page

## API Integration

Uses FakeStore API endpoints:
- `GET /products` - Fetch all products
- `GET /products/:id` - Fetch single product
- `GET /products/categories` - Fetch categories

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

