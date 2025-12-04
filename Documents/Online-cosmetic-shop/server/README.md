# Online Cosmetic Shop Backend API

Flask backend for the online cosmetic shop application.

## Setup

1. Install dependencies: `pip install -r requirements.txt`
2. Run the server: `python app.py`

Server runs on http://localhost:5000 with CORS enabled.

## API Endpoints

### Products

- **GET /api/products**
  - Get all products
  - Query params: `?category=Skincare` (optional)
  - Response: Array of product objects

- **GET /api/products/<int:product_id>**
  - Get single product by ID
  - Response: Product object or 404 error

### Cart

- **GET /api/cart**
  - Get current cart items
  - Response: Array of cart items

- **POST /api/cart**
  - Add item to cart
  - Body: `{"product_id": 1, "quantity": 1}`
  - Response: Updated cart array

- **PUT /api/cart/<int:product_id>**
  - Update item quantity in cart
  - Body: `{"quantity": 2}`
  - Response: Updated cart array

- **DELETE /api/cart/<int:product_id>**
  - Remove item from cart
  - Response: Updated cart array

### Checkout

- **POST /api/checkout**
  - Process checkout (simulated)
  - Response: `{"message": "Checkout successful", "total": 145.0}`

## Sample Product Data

Products include:
- Hydrating Face Serum ($45)
- Rose Petal Lip Balm ($15)
- Lavender Eye Cream ($35)
- Pearl Powder Foundation ($50)

Each product has: id, name, price, image, category, ingredients, description, reviews.

## Testing with Postman

Use base URL: http://localhost:5000

Set Content-Type: application/json for POST/PUT requests.