# 🍔 FastFood AI Chatbot

A complete FastFood ordering chatbot built with Express.js, Docker, and LLM integration. This project demonstrates modern backend development practices including n-layered architecture, RAG (Retrieval-Augmented Generation), streaming responses, and tool calling.

---

## 📚 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Part 1: Server Setup & API](#part-1-server-setup--api)
  - [Part 2: AI Agent Integration](#part-2-ai-agent-integration)
- [Database Setup](#database-setup)
- [API Documentation](#api-documentation)
- [Testing with Postman](#testing-with-postman)
- [Learning Objectives](#learning-objectives)

---

## 🎯 Overview

This project is a training exercise designed to teach:
- Building RESTful APIs with Express.js
- Database management with PostgreSQL and migrations
- N-layered architecture for scalable applications
- LLM integration with streaming responses
- RAG implementation with vector databases
- Tool calling for real-time data operations

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js + Express** | Backend server and API |
| **PostgreSQL** | Main relational database |
| **pgvector** | Vector database extension for RAG |
| **Docker** | Containerization |
| **OpenAI API** | LLM for chatbot intelligence |
| **Sequelize** | ORM and migrations |

---

## 📁 Project Structure

```
fastfood-chatbot/
├── src/
│   ├── api/                    # API Layer
│   │   ├── controllers/        # Request handlers
│   │   │   ├── product.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── category.controller.js
│   │   │   └── chat.controller.js
│   │   ├── routes/             # Route definitions
│   │   │   ├── product.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── category.routes.js
│   │   │   ├── chat.routes.js
│   │   │   └── index.js
│   │   └── middlewares/        # Express middlewares
│   │       ├── errorHandler.js
│   │       ├── validateRequest.js
│   │       └── asyncHandler.js
│   │
│   ├── business/               # Business Logic Layer
│   │   ├── services/           # Business services
│   │   │   ├── product.service.js
│   │   │   ├── order.service.js
│   │   │   ├── category.service.js
│   │   │   ├── stock.service.js
│   │   │   └── chat.service.js
│   │   └── validators/         # Business validation
│   │       ├── product.validator.js
│   │       └── order.validator.js
│   │
│   ├── data/                   # Data Access Layer
│   │   ├── repositories/       # Database operations
│   │   │   ├── product.repository.js
│   │   │   ├── order.repository.js
│   │   │   ├── category.repository.js
│   │   │   └── stock.repository.js
│   │   ├── models/             # Sequelize models
│   │   │   ├── index.js
│   │   │   ├── category.model.js
│   │   │   ├── product.model.js
│   │   │   ├── order.model.js
│   │   │   ├── orderItem.model.js
│   │   │   ├── stock.model.js
│   │   │   └── menuEmbedding.model.js
│   │   └── database/           # Database configuration
│   │       ├── connection.js
│   │       └── vectorStore.js
│   │
│   ├── agent/                  # AI Agent Layer
│   │   ├── agent.js            # Main agent orchestrator
│   │   ├── tools/              # Tool definitions
│   │   │   ├── checkStock.tool.js
│   │   │   ├── createOrder.tool.js
│   │   │   ├── getMenu.tool.js
│   │   │   └── index.js
│   │   ├── prompts/            # System prompts
│   │   │   └── systemPrompt.js
│   │   └── rag/                # RAG implementation
│   │       ├── embeddings.js
│   │       ├── retriever.js
│   │       └── menuLoader.js
│   │
│   ├── config/                 # Configuration
│   │   ├── env.js
│   │   ├── database.js
│   │   └── openai.js
│   │
│   ├── utils/                  # Utility functions
│   │   ├── logger.js
│   │   ├── responses.js
│   │   └── constants.js
│   │
│   └── app.js                  # Express app setup
│
├── migrations/                 # Sequelize migrations
│   ├── 20240101000001-create-categories.js
│   ├── 20240101000002-create-products.js
│   ├── 20240101000003-create-orders.js
│   ├── 20240101000004-create-order-items.js
│   ├── 20240101000005-create-stock.js
│   └── 20240101000006-create-menu-embeddings.js
│
├── seeders/                    # Sequelize seeders
│   ├── 20240101000001-categories.js
│   ├── 20240101000002-products.js
│   └── 20240101000003-stock.js
│
├── tests/                      # Test files
│   ├── unit/
│   └── integration/
│
├── postman/                    # Postman collection
│   └── FastFood_API.postman_collection.json
│
├── docker/                     # Docker files
│   └── init.sql
│
├── .env.example
├── .gitignore
├── .sequelizerc
├── docker-compose.yml
├── package.json
└── README.md
```

---

## ✅ Prerequisites

Before starting, ensure you have installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Postman](https://www.postman.com/downloads/)
- [Cursor IDE](https://cursor.sh/)
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### Database Setup (Run First!)

Start the PostgreSQL database with pgvector extension:

```bash
# Start the database container
docker-compose up -d

# Verify the container is running
docker ps
```

The `docker-compose.yml` includes everything you need:

```yaml
version: '3.8'

services:
  postgres:
    image: pgvector/pgvector:pg16
    container_name: fastfood-db
    environment:
      POSTGRES_USER: fastfood
      POSTGRES_PASSWORD: fastfood123
      POSTGRES_DB: fastfood_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U fastfood -d fastfood_db"]
      interval: 10s
      timeout: 5s
      retries: 5

volumes:
  postgres_data:
```

---

## 📖 Part 1: Server Setup & API

### Step 1.1: Initialize the Project

```bash
# Create project folder and initialize
mkdir fastfood-chatbot
cd fastfood-chatbot
npm init -y

# Install dependencies
npm install express sequelize pg pg-hstore dotenv cors helmet morgan uuid

# Install dev dependencies
npm install -D nodemon sequelize-cli
```

### Step 1.2: Create Environment File

Create a `.env` file:

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=fastfood
DB_PASSWORD=fastfood123
DB_NAME=fastfood_db

# OpenAI (for Part 2)
OPENAI_API_KEY=your_openai_api_key_here
```

### Step 1.3: Setup Sequelize

```bash
# Initialize Sequelize
npx sequelize-cli init
```

This creates the following folders:
- `config/` - Database configuration
- `models/` - Model definitions
- `migrations/` - Migration files
- `seeders/` - Seed files

Create `.sequelizerc` to customize paths:

```javascript
const path = require('path');

module.exports = {
  'config': path.resolve('src/config', 'database.js'),
  'models-path': path.resolve('src/data', 'models'),
  'seeders-path': path.resolve('seeders'),
  'migrations-path': path.resolve('migrations')
};
```

Create `src/config/database.js`:

```javascript
require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: console.log,
  },
  test: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME + '_test',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    logging: false,
  },
};
```

### Step 1.4: Create Models

Create `src/data/models/index.js`:

```javascript
const { Sequelize } = require('sequelize');
const config = require('../../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.Category = require('./category.model')(sequelize, Sequelize);
db.Product = require('./product.model')(sequelize, Sequelize);
db.Order = require('./order.model')(sequelize, Sequelize);
db.OrderItem = require('./orderItem.model')(sequelize, Sequelize);
db.Stock = require('./stock.model')(sequelize, Sequelize);
db.MenuEmbedding = require('./menuEmbedding.model')(sequelize, Sequelize);

// Define associations
db.Category.hasMany(db.Product, { foreignKey: 'categoryId', as: 'products' });
db.Product.belongsTo(db.Category, { foreignKey: 'categoryId', as: 'category' });

db.Order.hasMany(db.OrderItem, { foreignKey: 'orderId', as: 'items' });
db.OrderItem.belongsTo(db.Order, { foreignKey: 'orderId', as: 'order' });

db.Product.hasMany(db.OrderItem, { foreignKey: 'productId', as: 'orderItems' });
db.OrderItem.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

db.Product.hasOne(db.Stock, { foreignKey: 'productId', as: 'stock' });
db.Stock.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

db.Product.hasOne(db.MenuEmbedding, { foreignKey: 'productId', as: 'embedding' });
db.MenuEmbedding.belongsTo(db.Product, { foreignKey: 'productId', as: 'product' });

module.exports = db;
```

**Model Definitions:**

`src/data/models/category.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define('Category', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'categories',
    timestamps: true,
    underscored: true,
  });

  return Category;
};
```

`src/data/models/product.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'categories',
        key: 'id',
      },
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    tableName: 'products',
    timestamps: true,
    underscored: true,
  });

  return Product;
};
```

`src/data/models/order.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    customerName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'preparing', 'ready', 'delivered', 'cancelled'),
      defaultValue: 'pending',
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'orders',
    timestamps: true,
    underscored: true,
  });

  return Order;
};
```

`src/data/models/orderItem.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define('OrderItem', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'orders',
        key: 'id',
      },
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    unitPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    subtotal: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  }, {
    tableName: 'order_items',
    timestamps: true,
    underscored: true,
  });

  return OrderItem;
};
```

`src/data/models/stock.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const Stock = sequelize.define('Stock', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    minQuantity: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
    },
  }, {
    tableName: 'stock',
    timestamps: true,
    underscored: true,
  });

  return Stock;
};
```

`src/data/models/menuEmbedding.model.js`:
```javascript
const { DataTypes } = require('sequelize');

module.exports = (sequelize, Sequelize) => {
  const MenuEmbedding = sequelize.define('MenuEmbedding', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    productId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'products',
        key: 'id',
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Note: pgvector type will be handled in migration with raw SQL
    embedding: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    tableName: 'menu_embeddings',
    timestamps: true,
    underscored: true,
  });

  return MenuEmbedding;
};
```

### Step 1.5: Create Migrations

```bash
# Create migration files
npx sequelize-cli migration:generate --name create-categories
npx sequelize-cli migration:generate --name create-products
npx sequelize-cli migration:generate --name create-orders
npx sequelize-cli migration:generate --name create-order-items
npx sequelize-cli migration:generate --name create-stock
npx sequelize-cli migration:generate --name create-menu-embeddings
```

**Migration Examples:**

`migrations/XXXXXX-create-categories.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('categories', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('categories');
  },
};
```

`migrations/XXXXXX-create-products.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('products', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      image_url: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      category_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'categories',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  },
};
```

`migrations/XXXXXX-create-orders.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      customer_name: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('pending', 'preparing', 'ready', 'delivered', 'cancelled'),
        defaultValue: 'pending',
      },
      total: {
        type: Sequelize.DECIMAL(10, 2),
        defaultValue: 0,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('orders');
  },
};
```

`migrations/XXXXXX-create-order-items.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('order_items', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      order_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'orders',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      product_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'products',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      unit_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      subtotal: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('order_items');
  },
};
```

`migrations/XXXXXX-create-stock.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stock', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      product_id: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: 'products',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      min_quantity: {
        type: Sequelize.INTEGER,
        defaultValue: 5,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('stock');
  },
};
```

`migrations/XXXXXX-create-menu-embeddings.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Enable pgvector extension
    await queryInterface.sequelize.query('CREATE EXTENSION IF NOT EXISTS vector');

    await queryInterface.createTable('menu_embeddings', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      product_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'products',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add vector column using raw SQL
    await queryInterface.sequelize.query(
      'ALTER TABLE menu_embeddings ADD COLUMN embedding vector(1536)'
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('menu_embeddings');
  },
};
```

### Step 1.6: Run Migrations

```bash
# Run all migrations
npx sequelize-cli db:migrate

# Check migration status
npx sequelize-cli db:migrate:status

# Rollback last migration
npx sequelize-cli db:migrate:undo

# Rollback all migrations
npx sequelize-cli db:migrate:undo:all
```

### Step 1.7: Create Seeders

```bash
npx sequelize-cli seed:generate --name categories
npx sequelize-cli seed:generate --name products
npx sequelize-cli seed:generate --name stock
```

**Seeder Examples:**

`seeders/XXXXXX-categories.js`:
```javascript
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('categories', [
      {
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Burgers',
        description: 'Delicious beef and chicken burgers',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '22222222-2222-2222-2222-222222222222',
        name: 'Sides',
        description: 'French fries, onion rings, and more',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '33333333-3333-3333-3333-333333333333',
        name: 'Drinks',
        description: 'Sodas, shakes, and beverages',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: '44444444-4444-4444-4444-444444444444',
        name: 'Desserts',
        description: 'Ice cream and sweet treats',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('categories', null, {});
  },
};
```

`seeders/XXXXXX-products.js`:
```javascript
'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('products', [
      // Burgers
      {
        id: uuidv4(),
        name: 'Classic Burger',
        description: 'Beef patty with lettuce, tomato, and special sauce',
        price: 8.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Cheese Burger',
        description: 'Classic burger with melted cheddar cheese',
        price: 9.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Double Bacon Burger',
        description: 'Two beef patties with crispy bacon and cheese',
        price: 12.99,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chicken Burger',
        description: 'Crispy chicken breast with mayo and pickles',
        price: 8.49,
        category_id: '11111111-1111-1111-1111-111111111111',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Sides
      {
        id: uuidv4(),
        name: 'French Fries',
        description: 'Crispy golden french fries',
        price: 3.99,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Onion Rings',
        description: 'Crispy battered onion rings',
        price: 4.49,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chicken Nuggets',
        description: '6 pieces of crispy chicken nuggets',
        price: 5.99,
        category_id: '22222222-2222-2222-2222-222222222222',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Drinks
      {
        id: uuidv4(),
        name: 'Coca-Cola',
        description: 'Classic Coca-Cola 500ml',
        price: 2.49,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Chocolate Milkshake',
        description: 'Creamy chocolate milkshake',
        price: 4.99,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Orange Juice',
        description: 'Fresh orange juice 400ml',
        price: 3.49,
        category_id: '33333333-3333-3333-3333-333333333333',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Desserts
      {
        id: uuidv4(),
        name: 'Ice Cream Sundae',
        description: 'Vanilla ice cream with chocolate sauce',
        price: 3.99,
        category_id: '44444444-4444-4444-4444-444444444444',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: uuidv4(),
        name: 'Apple Pie',
        description: 'Warm apple pie slice',
        price: 2.99,
        category_id: '44444444-4444-4444-4444-444444444444',
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('products', null, {});
  },
};
```

```bash
# Run all seeders
npx sequelize-cli db:seed:all

# Run a specific seeder
npx sequelize-cli db:seed --seed XXXXXX-categories.js

# Undo all seeders
npx sequelize-cli db:seed:undo:all
```

### Step 1.8: Create the Server

Implement each layer following the folder structure above. Here are the key files:

**`src/app.js`** - Express application setup:
```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const routes = require('./api/routes');
const errorHandler = require('./api/middlewares/errorHandler');
const db = require('./data/models');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api', routes);

// Error handling
app.use(errorHandler);

// Test database connection
db.sequelize.authenticate()
  .then(() => console.log('✅ Database connected successfully'))
  .catch(err => console.error('❌ Database connection error:', err));

module.exports = app;
```

**`src/index.js`** - Server entry point:
```javascript
require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🍔 FastFood API running on port ${PORT}`);
});
```

**Example Repository with Sequelize:**

`src/data/repositories/product.repository.js`:
```javascript
const { Product, Category, Stock } = require('../models');
const { Op } = require('sequelize');

class ProductRepository {
  async findAll(filters = {}) {
    const where = {};
    
    if (filters.categoryId) {
      where.categoryId = filters.categoryId;
    }
    
    if (filters.active !== undefined) {
      where.active = filters.active;
    }
    
    if (filters.minPrice || filters.maxPrice) {
      where.price = {};
      if (filters.minPrice) where.price[Op.gte] = filters.minPrice;
      if (filters.maxPrice) where.price[Op.lte] = filters.maxPrice;
    }
    
    return Product.findAll({
      where,
      include: [
        { model: Category, as: 'category' },
        { model: Stock, as: 'stock' },
      ],
      order: [['createdAt', 'DESC']],
    });
  }

  async findById(id) {
    return Product.findByPk(id, {
      include: [
        { model: Category, as: 'category' },
        { model: Stock, as: 'stock' },
      ],
    });
  }

  async create(data) {
    return Product.create(data);
  }

  async update(id, data) {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return product.update(data);
  }

  async delete(id) {
    const product = await Product.findByPk(id);
    if (!product) return false;
    await product.destroy();
    return true;
  }
}

module.exports = new ProductRepository();
```

### Step 1.9: Update package.json Scripts

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "migrate": "npx sequelize-cli db:migrate",
    "migrate:undo": "npx sequelize-cli db:migrate:undo",
    "migrate:undo:all": "npx sequelize-cli db:migrate:undo:all",
    "seed": "npx sequelize-cli db:seed:all",
    "seed:undo": "npx sequelize-cli db:seed:undo:all",
    "db:reset": "npx sequelize-cli db:migrate:undo:all && npx sequelize-cli db:migrate && npx sequelize-cli db:seed:all"
  }
}
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Categories Endpoints

| Method | Endpoint | Description | Params |
|--------|----------|-------------|--------|
| GET | `/categories` | List all categories | `?active=true` (query) |
| GET | `/categories/:id` | Get category by ID | `id` (path) |
| POST | `/categories` | Create category | Body: `{ name, description }` |
| PUT | `/categories/:id` | Update category | `id` (path) |
| DELETE | `/categories/:id` | Delete category | `id` (path) |

### Products Endpoints

| Method | Endpoint | Description | Params |
|--------|----------|-------------|--------|
| GET | `/products` | List all products | `?category=uuid&minPrice=5&maxPrice=15&active=true` (query) |
| GET | `/products/:id` | Get product by ID | `id` (path) |
| POST | `/products` | Create product | Body: `{ name, description, price, categoryId }` |
| PUT | `/products/:id` | Update product | `id` (path) |
| DELETE | `/products/:id` | Delete product | `id` (path) |

### Orders Endpoints

| Method | Endpoint | Description | Params |
|--------|----------|-------------|--------|
| GET | `/orders` | List all orders | `?status=pending&customer=John` (query) |
| GET | `/orders/:id` | Get order by ID | `id` (path) |
| POST | `/orders` | Create order | Body: `{ customerName, items: [{productId, quantity}] }` |
| PATCH | `/orders/:id/status` | Update order status | `id` (path), Body: `{ status }` |
| DELETE | `/orders/:id` | Cancel order | `id` (path) |

### Stock Endpoints

| Method | Endpoint | Description | Params |
|--------|----------|-------------|--------|
| GET | `/stock` | List all stock | `?lowStock=true` (query) |
| GET | `/stock/:productId` | Get stock by product | `productId` (path) |
| PUT | `/stock/:productId` | Update stock | `productId` (path), Body: `{ quantity }` |

### Chat Endpoint (Part 2)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/chat` | Send message to AI | Body: `{ message, sessionId }` |
| GET | `/chat/stream` | SSE stream endpoint | `?sessionId=xxx&message=hello` (query) |

---

## 🧪 Testing with Postman

### Import the Collection

1. Open Postman
2. Click **Import** > **File**
3. Select `postman/FastFood_API.postman_collection.json`

### Test Scenarios

#### Scenario 1: Basic CRUD Operations

1. **Create a Category**
   ```
   POST /api/categories
   Body: { "name": "Combos", "description": "Meal deals" }
   ```

2. **List Categories**
   ```
   GET /api/categories
   ```

3. **Create a Product**
   ```
   POST /api/products
   Body: {
     "name": "Family Combo",
     "description": "4 burgers + 4 fries + 4 drinks",
     "price": 35.99,
     "categoryId": "<category_uuid>"
   }
   ```

4. **Filter Products by Price**
   ```
   GET /api/products?minPrice=10&maxPrice=20
   ```

5. **Create an Order**
   ```
   POST /api/orders
   Body: {
     "customerName": "John Doe",
     "items": [
       { "productId": "<product_uuid>", "quantity": 2 },
       { "productId": "<product_uuid>", "quantity": 1 }
     ]
   }
   ```

6. **Update Order Status**
   ```
   PATCH /api/orders/<order_id>/status
   Body: { "status": "preparing" }
   ```

---

## 🤖 Part 2: AI Agent Integration

### Step 2.1: Install AI Dependencies

```bash
npm install openai ai
```

### Step 2.2: Configure OpenAI

`src/config/openai.js`:
```javascript
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

module.exports = openai;
```

### Step 2.3: Create System Prompt

`src/agent/prompts/systemPrompt.js`:
```javascript
module.exports = `You are a friendly FastFood restaurant assistant chatbot. Your name is "Burgey".

Your responsibilities:
1. Help customers browse the menu
2. Answer questions about products (ingredients, prices, availability)
3. Take orders and confirm them
4. Check stock availability
5. Provide order status updates

Guidelines:
- Be friendly and helpful
- Always confirm orders before finalizing
- If a product is out of stock, suggest alternatives
- Use emojis to be more engaging 🍔🍟🥤
- Keep responses concise but informative

Available tools:
- getMenu: Retrieve menu items and categories
- checkStock: Check if a product is available
- createOrder: Place a new order
- getOrderStatus: Check order status

When a customer wants to order:
1. Confirm the items and quantities
2. Check stock availability
3. Create the order
4. Provide order confirmation with ID
`;
```

### Step 2.4: Implement Tools

`src/agent/tools/checkStock.tool.js`:
```javascript
const stockService = require('../../business/services/stock.service');

module.exports = {
  name: 'checkStock',
  description: 'Check if a product is available in stock',
  parameters: {
    type: 'object',
    properties: {
      productId: {
        type: 'string',
        description: 'The UUID of the product to check',
      },
    },
    required: ['productId'],
  },
  execute: async ({ productId }) => {
    const stock = await stockService.getByProductId(productId);
    return {
      available: stock.quantity > 0,
      quantity: stock.quantity,
      isLowStock: stock.quantity <= stock.minQuantity,
    };
  },
};
```

`src/agent/tools/createOrder.tool.js`:
```javascript
const orderService = require('../../business/services/order.service');

module.exports = {
  name: 'createOrder',
  description: 'Create a new order for a customer',
  parameters: {
    type: 'object',
    properties: {
      customerName: {
        type: 'string',
        description: 'Name of the customer',
      },
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            productId: { type: 'string' },
            quantity: { type: 'number' },
          },
        },
        description: 'Array of items to order',
      },
    },
    required: ['customerName', 'items'],
  },
  execute: async ({ customerName, items }) => {
    const order = await orderService.create({
      customerName,
      items: items.map(i => ({
        productId: i.productId,
        quantity: i.quantity,
      })),
    });
    return {
      orderId: order.id,
      status: order.status,
      total: order.total,
      message: `Order created successfully!`,
    };
  },
};
```

### Step 2.5: Implement RAG

`src/agent/rag/embeddings.js`:
```javascript
const openai = require('../../config/openai');
const { MenuEmbedding, Product, sequelize } = require('../../data/models');

async function generateEmbedding(text) {
  const response = await openai.embeddings.create({
    model: 'text-embedding-ada-002',
    input: text,
  });
  return response.data[0].embedding;
}

async function storeProductEmbedding(product) {
  const content = `${product.name}: ${product.description}. Price: $${product.price}. Category: ${product.category?.name || 'Unknown'}`;
  const embedding = await generateEmbedding(content);
  
  await MenuEmbedding.create({
    productId: product.id,
    content,
    embedding: `[${embedding.join(',')}]`,
  });
}

async function searchSimilar(query, limit = 5) {
  const queryEmbedding = await generateEmbedding(query);
  const embeddingStr = `[${queryEmbedding.join(',')}]`;
  
  const results = await sequelize.query(`
    SELECT 
      me.product_id,
      me.content,
      p.name,
      p.price,
      1 - (me.embedding <=> :embedding) as similarity
    FROM menu_embeddings me
    JOIN products p ON p.id = me.product_id
    ORDER BY me.embedding <=> :embedding
    LIMIT :limit
  `, {
    replacements: { embedding: embeddingStr, limit },
    type: sequelize.QueryTypes.SELECT,
  });
  
  return results;
}

module.exports = { generateEmbedding, storeProductEmbedding, searchSimilar };
```

### Step 2.6: Implement the Agent

`src/agent/agent.js`:
```javascript
const openai = require('../config/openai');
const systemPrompt = require('./prompts/systemPrompt');
const tools = require('./tools');
const { searchSimilar } = require('./rag/embeddings');

class FastFoodAgent {
  constructor() {
    this.tools = tools;
  }

  async chat(message, conversationHistory = []) {
    // Get relevant context using RAG
    const relevantProducts = await searchSimilar(message, 3);
    const context = relevantProducts.map(p => p.content).join('\n');

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'system', content: `Relevant menu items:\n${context}` },
      ...conversationHistory,
      { role: 'user', content: message },
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages,
      tools: this.tools.map(t => ({
        type: 'function',
        function: {
          name: t.name,
          description: t.description,
          parameters: t.parameters,
        },
      })),
      stream: true,
    });

    return response;
  }

  async executeTool(toolName, args) {
    const tool = this.tools.find(t => t.name === toolName);
    if (!tool) throw new Error(`Tool ${toolName} not found`);
    return await tool.execute(args);
  }
}

module.exports = new FastFoodAgent();
```

### Step 2.7: Implement Streaming Chat Controller

`src/api/controllers/chat.controller.js`:
```javascript
const agent = require('../../agent/agent');

exports.chat = async (req, res) => {
  const { message, history = [] } = req.body;

  try {
    const response = await agent.chat(message, history);
    
    // Handle non-streaming response
    res.json({
      role: 'assistant',
      content: response.choices[0].message.content,
      toolCalls: response.choices[0].message.tool_calls,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.streamChat = async (req, res) => {
  const { message, sessionId } = req.query;

  // Set headers for SSE
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    const stream = await agent.chat(message, []);

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      const toolCalls = chunk.choices[0]?.delta?.tool_calls;

      if (content) {
        res.write(`data: ${JSON.stringify({ type: 'content', data: content })}\n\n`);
      }

      if (toolCalls) {
        for (const toolCall of toolCalls) {
          res.write(`data: ${JSON.stringify({ type: 'tool_call', data: toolCall })}\n\n`);
        }
      }
    }

    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ type: 'error', data: error.message })}\n\n`);
    res.end();
  }
};
```

---

## 🎓 Learning Objectives

By completing this project, you will learn:

### Part 1 - Fundamentals
- [x] Setting up Node.js/Express project from scratch
- [x] N-layered architecture (API → Business → Data)
- [x] Database migrations with Sequelize
- [x] ORM concepts and model associations
- [x] RESTful API design principles
- [x] CRUD operations
- [x] Path parameters (`/products/:id`)
- [x] Query parameters (`?category=burgers&minPrice=5`)
- [x] Error handling middleware
- [x] Docker basics for databases
- [x] Testing APIs with Postman

### Part 2 - AI Integration
- [x] LLM integration with OpenAI API
- [x] Streaming responses with Server-Sent Events (SSE)
- [x] RAG (Retrieval-Augmented Generation)
- [x] Vector databases with pgvector
- [x] Tool calling / Function calling
- [x] Building AI agents

---

## 🐳 Quick Commands Reference

```bash
# Database
docker-compose up -d          # Start PostgreSQL
docker-compose down           # Stop PostgreSQL
docker-compose logs -f        # View logs

# Migrations (Sequelize)
npx sequelize-cli db:migrate              # Run migrations
npx sequelize-cli db:migrate:undo         # Rollback last migration
npx sequelize-cli db:migrate:undo:all     # Rollback all migrations
npx sequelize-cli db:migrate:status       # Check migration status

# Seeders (Sequelize)
npx sequelize-cli db:seed:all             # Run all seeders
npx sequelize-cli db:seed:undo:all        # Undo all seeders

# Reset database
npm run db:reset              # Rollback all, migrate, and seed

# Development
npm run dev                   # Start with hot reload
npm start                     # Start production server
```

---

## 🤝 Tips for Success

1. **Start with Part 1** - Make sure your API is working perfectly before moving to Part 2
2. **Test frequently** - Use Postman to test each endpoint as you build it
3. **Read the errors** - Error messages tell you exactly what's wrong
4. **Use Cursor AI** - Ask questions, get code suggestions, and learn as you go
5. **Check the logs** - `docker-compose logs -f` and `console.log` are your friends
6. **Understand Sequelize models** - The associations between models are key to understanding how the data flows

---

## 📝 License

This project is for educational purposes. Feel free to use and modify as needed.

---

**Happy Coding! 🚀**
