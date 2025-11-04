# 🍽️ Menu Management API

A robust Node.js backend server for managing restaurant menus with categories, subcategories, and items. Built with TypeScript, Express.js, and MongoDB.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Postman Collection](#postman-collection)
- [Assignment Questions](#assignment-questions)

## ✨ Features

- ✅ Complete CRUD operations for Categories, Sub-categories, and Items
- ✅ Hierarchical menu structure (Category → Sub-category → Item)
- ✅ Tax management with configurable applicability
- ✅ Dynamic price calculation (Base Amount - Discount = Total Amount)
- ✅ Advanced search functionality by item name
- ✅ Flexible querying by ID or name
- ✅ Input validation with express-validator
- ✅ MongoDB with Mongoose ODM
- ✅ TypeScript for type safety
- ✅ RESTful API design
- ✅ Comprehensive error handling

## 🛠️ Tech Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js v4.19.2
- **Language:** TypeScript v5.6.2
- **Database:** MongoDB with Mongoose v8.7.0
- **Validation:** express-validator v7.2.0
- **Dev Tools:** nodemon, ts-node

## 📁 Project Structure

```
menu-management-api/
├── src/
│   ├── config/
│   │   └── database.ts          # Database connection configuration
│   ├── models/
│   │   └── index.ts             # Mongoose schemas and models
│   ├── controllers/
│   │   ├── categoryController.ts      # Category business logic
│   │   ├── subCategoryController.ts   # Sub-category business logic
│   │   └── itemController.ts          # Item business logic
│   ├── validators/
│   │   └── index.ts             # Request validation rules
│   ├── routes/
│   │   └── index.ts             # API route definitions
│   └── server.ts                # Application entry point
├── .env.example                 # Environment variables template
├── package.json                 # Project dependencies
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Project documentation
```

## 🚀 Installation

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher) - Running locally or MongoDB Atlas
- npm or yarn package manager

### Step-by-Step Setup

1. **Clone or create the project directory:**

```bash
mkdir menu-management-api
cd menu-management-api
```

2. **Initialize the project and install dependencies:**

```bash
npm init -y
npm install express mongoose dotenv cors express-validator
npm install -D typescript @types/express @types/node @types/cors nodemon ts-node @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint
```

3. **Create project structure:**

```bash
mkdir -p src/{config,models,controllers,validators,routes}
```

4. **Copy all the provided files into their respective directories**

5. **Create environment file:**

```bash
cp .env.example .env
```

6. **Configure your `.env` file:**

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/menu_management
API_PREFIX=/api/v1
```

## 🏃 Running the Application

### Development Mode

Start the server with hot reload:

```bash
npm run dev
```

### Production Mode

1. Build the TypeScript code:

```bash
npm run build
```

2. Start the server:

```bash
npm start
```

### Verify Installation

The server should start successfully and display:

```
✅ MongoDB connected successfully
📍 Database: menu_management

🚀 Server is running on port 3000
📡 API Base URL: http://localhost:3000/api/v1
🏥 Health Check: http://localhost:3000/health

✨ Ready to accept requests!
```

## 📚 API Documentation

Base URL: `http://localhost:3000/api/v1`

### Categories

#### Create Category

**POST** `/categories`

```json
{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Cold and hot drinks",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

#### Get All Categories

**GET** `/categories`

#### Get Category by ID or Name

**GET** `/categories/:identifier`

Examples:
- `/categories/507f1f77bcf86cd799439011` (by ID)
- `/categories/Beverages` (by name)

#### Update Category

**PUT** `/categories/:id`

```json
{
  "name": "Updated Beverages",
  "tax": 7
}
```

---

### Sub-Categories

#### Create Sub-Category

**POST** `/subcategories`

```json
{
  "name": "Hot Drinks",
  "image": "https://example.com/hot-drinks.jpg",
  "description": "Coffee, tea, and other hot beverages",
  "taxApplicability": true,
  "tax": 5,
  "categoryId": "507f1f77bcf86cd799439011"
}
```

*Note: If `taxApplicability` and `tax` are not provided, they default to the parent category's values.*

#### Get All Sub-Categories

**GET** `/subcategories`

#### Get Sub-Categories by Category

**GET** `/categories/:categoryId/subcategories`

#### Get Sub-Category by ID or Name

**GET** `/subcategories/:identifier`

#### Update Sub-Category

**PUT** `/subcategories/:id`

---

### Items

#### Create Item

**POST** `/items`

```json
{
  "name": "Espresso",
  "image": "https://example.com/espresso.jpg",
  "description": "Strong Italian coffee",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 100,
  "discount": 10,
  "categoryId": "507f1f77bcf86cd799439011",
  "subCategoryId": "507f1f77bcf86cd799439022"
}
```

*Note: `subCategoryId` is optional. If not provided, the item is directly under the category.*

#### Get All Items

**GET** `/items`

#### Get Items by Category

**GET** `/categories/:categoryId/items`

#### Get Items by Sub-Category

**GET** `/subcategories/:subCategoryId/items`

#### Get Item by ID or Name

**GET** `/items/:identifier`

#### Search Items by Name

**GET** `/items/search?name=espresso`

#### Update Item

**PUT** `/items/:id`

```json
{
  "baseAmount": 120,
  "discount": 15
}
```

---

## 🧪 Postman Collection

### Testing the API

1. **Create a Category:**

```
POST http://localhost:3000/api/v1/categories
Body (JSON):
{
  "name": "Main Course",
  "image": "https://example.com/main.jpg",
  "description": "Delicious main course items",
  "taxApplicability": true,
  "tax": 10,
  "taxType": "percentage"
}
```

2. **Create a Sub-Category:**

```
POST http://localhost:3000/api/v1/subcategories
Body (JSON):
{
  "name": "Pasta",
  "image": "https://example.com/pasta.jpg",
  "description": "Italian pasta dishes",
  "categoryId": "<CATEGORY_ID_FROM_STEP_1>"
}
```

3. **Create an Item:**

```
POST http://localhost:3000/api/v1/items
Body (JSON):
{
  "name": "Spaghetti Carbonara",
  "image": "https://example.com/carbonara.jpg",
  "description": "Classic Italian pasta with bacon and eggs",
  "taxApplicability": true,
  "tax": 10,
  "baseAmount": 250,
  "discount": 25,
  "categoryId": "<CATEGORY_ID>",
  "subCategoryId": "<SUBCATEGORY_ID>"
}
```

4. **Search Items:**

```
GET http://localhost:3000/api/v1/items/search?name=spaghetti
```

### Sample Response Format

```json
{
  "success": true,
  "message": "Item created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Spaghetti Carbonara",
    "image": "https://example.com/carbonara.jpg",
    "description": "Classic Italian pasta with bacon and eggs",
    "taxApplicability": true,
    "tax": 10,
    "baseAmount": 250,
    "discount": 25,
    "totalAmount": 225,
    "category": {
      "_id": "507f1f77bcf86cd799439000",
      "name": "Main Course"
    },
    "subCategory": {
      "_id": "507f1f77bcf86cd799439001",
      "name": "Pasta"
    },
    "createdAt": "2024-11-04T10:30:00.000Z",
    "updatedAt": "2024-11-04T10:30:00.000Z"
  }
}
```

---

## 📝 Assignment Questions

### 1. Which database you have chosen and why?

**MongoDB** was chosen for this project for the following reasons:

- **Schema Flexibility:** MongoDB's document-based structure is perfect for hierarchical data like menus where categories, subcategories, and items have varying attributes.

- **JSON-Native:** MongoDB stores data in BSON (Binary JSON), which aligns perfectly with Node.js and Express.js, making data exchange seamless without complex transformations.

- **Scalability:** MongoDB handles large volumes of data efficiently and scales horizontally, which is essential for restaurant chains with extensive menus.

- **Mongoose ODM:** Mongoose provides excellent schema validation, middleware hooks, and query builders that simplify database operations and enforce data integrity.

- **Indexing:** MongoDB's powerful indexing capabilities (including text indexes) enable fast search operations, which is crucial for the item search feature.

### 2. Three things that I learned from this assignment:

1. **TypeScript Integration with Express:** Learned how to properly set up TypeScript with Express.js, including configuring `tsconfig.json`, defining interfaces for request/response objects, and leveraging type safety throughout the application. This significantly reduced runtime errors and improved code maintainability.

2. **Advanced Mongoose Techniques:** Gained deeper understanding of Mongoose features including:
   - Schema relationships with references and population
   - Custom validators for conditional required fields (like tax being required only when taxApplicability is true)
   - Pre-save hooks for automatic calculations (totalAmount calculation)
   - Text indexes for efficient search functionality

3. **API Design Best Practices:** Learned the importance of:
   - Consistent response structures with success flags and proper status codes
   - Comprehensive input validation using express-validator
   - Flexible querying (by ID or name) to improve user experience
   - Proper error handling with meaningful error messages
   - RESTful route organization and hierarchical endpoint design

### 3. What was the most difficult part of the assignment?

The most challenging aspect was **managing the hierarchical relationships and ensuring data consistency** across Categories, Sub-categories, and Items. Specifically:

- **Tax Inheritance Logic:** Implementing the default tax behavior where sub-categories inherit tax settings from their parent category, while still allowing overrides, required careful thought about when to apply defaults and how to validate the relationships.

- **Flexible Querying:** Creating endpoints that accept both ObjectId and names required implementing intelligent detection logic and case-insensitive regex matching, while maintaining performance.

- **Validation Complexity:** Ensuring conditional validation (e.g., tax is required only when taxApplicability is true) across different entities while providing clear error messages required deep understanding of express-validator and Mongoose validators.

- **Item Association:** Items can belong to either a Category directly OR a Sub-category (which itself belongs to a Category). Validating this relationship and ensuring sub-categories belong to the specified category added complexity to the item creation logic.

### 4. What you would have done differently given more time?

With additional time, I would implement the following enhancements:

1. **Authentication & Authorization:**
   - JWT-based authentication system
   - Role-based access control (Admin, Manager, Staff)
   - Protected routes for create/update/delete operations

2. **Enhanced Features:**
   - Soft delete functionality instead of permanent deletion
   - Image upload handling with cloud storage (AWS S3/Cloudinary)
   - Pagination, sorting, and advanced filtering for all list endpoints
   - Bulk operations (create/update/delete multiple items)
   - Menu versioning to track changes over time

3. **Testing:**
   - Comprehensive unit tests with Jest
   - Integration tests for API endpoints
   - Test coverage reporting
   - Mock data generators for testing

4. **Performance Optimization:**
   - Redis caching for frequently accessed data
   - Database query optimization and connection pooling
   - Rate limiting to prevent API abuse
   - GraphQL implementation for flexible data fetching

5. **Developer Experience:**
   - Swagger/OpenAPI documentation
   - Docker containerization for easy deployment
   - CI/CD pipeline setup
   - API versioning strategy
   - Logging system with Winston/Morgan
   - Health monitoring and alerts

6. **Data Enhancements:**
   - Multi-language support for menu items
   - Dietary information (vegan, gluten-free, etc.)
   - Allergen warnings
   - Nutritional information
   - Availability schedules (breakfast, lunch, dinner)
   - Popular items tracking and analytics

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

ISC

## 👤 Author

Created as part of a Node.js Backend Internship Assignment (Guestara)
---

**Happy Coding! 🚀**