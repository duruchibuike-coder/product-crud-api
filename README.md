Product CRUD API

A RESTful Product CRUD API built with Node.js and Express.js using in-memory storage.

Technologies Used

- Node.js
- Express.js
- JavaScript

Features

This API supports the five CRUD operations:

1. Create a product
2. Get all products
3. Get a single product by ID
4. Update an existing product
5. Delete a product

API Endpoints

Method| Endpoint| Description
GET| "/"| Get all products
GET| "/:id"| Get a product by ID
POST| "/"| Create a product
PUT| "/:id"| Update a product
DELETE| "/:id"| Delete a product

Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Install dependencies:

npm install

Start the server:

node project.js

The server runs on:

"http://localhost:3003"

Data Storage

Products are stored in an in-memory JavaScript array. Data changes are temporary and reset when the server restarts.