// import express from "express";
// import cors from "cors";

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Authentic digital products with real mobile photos
// const products = [
//   { 
//     id: 1, 
//     name: "Premium Mobile UI Kit", 
//     price: 49, 
//     image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
//     category: "UI Templates",
//     description: "Complete mobile app UI kit with 50+ screens",
//     rating: 4.7
//   },
//   { 
//     id: 2, 
//     name: "E-commerce App Design", 
//     price: 35, 
//     image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
//     category: "App Design",
//     description: "Modern e-commerce mobile app template",
//     rating: 4.5
//   },
//   { 
//     id: 3, 
//     name: "Social Media Pack", 
//     price: 29, 
//     image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
//     category: "Social Media",
//     description: "Social media app UI components",
//     rating: 4.3
//   },
//   { 
//     id: 4, 
//     name: "Finance Dashboard UI", 
//     price: 45, 
//     image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
//     category: "Dashboard",
//     description: "Financial mobile app dashboard design",
//     rating: 4.8
//   },
//   { 
//     id: 5, 
//     name: "Fitness App Template", 
//     price: 39, 
//     image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
//     category: "Fitness",
//     description: "Complete fitness tracking app design",
//     rating: 4.6
//   },
//   { 
//     id: 6, 
//     name: "Food Delivery App UI", 
//     price: 42, 
//     image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
//     category: "Food Delivery",
//     description: "Food ordering app interface kit",
//     rating: 4.4
//   },
//   { 
//     id: 7, 
//     name: "Travel Booking App", 
//     price: 55, 
//     image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
//     category: "Travel",
//     description: "Complete travel booking mobile app design",
//     rating: 4.9
//   },
//   { 
//     id: 8, 
//     name: "Weather App Interface", 
//     price: 25, 
//     image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop",
//     category: "Weather",
//     description: "Beautiful weather app UI components",
//     rating: 4.2
//   }
// ];

// // In-memory cart storage
// let cart = [];

// // Routes
// app.get("/api/products", (req, res) => res.json(products));

// app.get("/api/cart", (req, res) => {
//   res.json(cart);
// });

// app.post("/api/cart", (req, res) => {
//   try {
//     const { productId } = req.body;
    
//     if (!productId) {
//       return res.status(400).json({ 
//         success: false, 
//         message: "Product ID is required" 
//       });
//     }

//     const product = products.find(p => p.id === parseInt(productId));
    
//     if (!product) {
//       return res.status(404).json({ 
//         success: false, 
//         message: "Product not found" 
//       });
//     }
    
//     const existingItem = cart.find(item => item.id === product.id);
    
//     if (existingItem) {
//       existingItem.quantity += 1;
//     } else {
//       cart.push({ 
//         ...product, 
//         quantity: 1,
//         addedAt: new Date().toISOString()
//       });
//     }
    
//     res.json({ 
//       success: true, 
//       message: `${product.name} added to cart`,
//       cart: cart,
//       cartCount: cart.reduce((total, item) => total + item.quantity, 0)
//     });
    
//   } catch (error) {
//     console.error("Error adding to cart:", error);
//     res.status(500).json({ 
//       success: false, 
//       message: "Internal server error" 
//     });
//   }
// });

// app.delete("/api/cart/:id", (req, res) => {
//   try {
//     const productId = parseInt(req.params.id);
//     const itemIndex = cart.findIndex(item => item.id === productId);
    
//     if (itemIndex === -1) {
//       return res.status(404).json({ 
//         success: false, 
//         message: "Item not found in cart" 
//       });
//     }
    
//     cart.splice(itemIndex, 1);
    
//     res.json({ 
//       success: true, 
//       message: "Item removed from cart",
//       cart: cart,
//       cartCount: cart.reduce((total, item) => total + item.quantity, 0)
//     });
    
//   } catch (error) {
//     console.error("Error removing from cart:", error);
//     res.status(500).json({ 
//       success: false, 
//       message: "Internal server error" 
//     });
//   }
// });

// // Clear entire cart
// app.delete("/api/cart", (req, res) => {
//   cart = [];
//   res.json({ 
//     success: true, 
//     message: "Cart cleared",
//     cart: cart,
//     cartCount: 0
//   });
// });

// app.get("/", (req, res) => {
//   res.json({ 
//     message: "Backend running ✅",
//     endpoints: {
//       products: "GET /api/products",
//       cart: "GET /api/cart", 
//       addToCart: "POST /api/cart",
//       removeFromCart: "DELETE /api/cart/:id",
//       clearCart: "DELETE /api/cart"
//     },
//     productsCount: products.length,
//     cartCount: cart.length
//   });
// });

// // Keep the same port and IP configuration
// app.listen(process.env.PORT || 5000, "0.0.0.0", () => {
//   console.log("🛍️ Digital Store Backend running...");
//   console.log("📍 Port:", process.env.PORT || 5000);
//   console.log("🌐 IP: 0.0.0.0");
//   console.log(`📦 ${products.length} digital products loaded`);
//   console.log("🛒 Cart API endpoints ready");
// });

import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// Use environment variable for MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/digitalstore";

// Connect to MongoDB Atlas
mongoose.connect(MONGODB_URI)
.then(() => {
  console.log("✅ Connected to MongoDB Atlas");
  console.log("📊 Database:", mongoose.connection.db.databaseName);
  console.log("🔗 Host:", mongoose.connection.host);
})
.catch(err => {
  console.error("❌ MongoDB connection error:", err);
  console.error("Check your MONGODB_URI environment variable");
});

// Product Schema
const productSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  image: String,
  category: String,
  description: String,
  rating: Number,
  createdAt: { type: Date, default: Date.now }
});

// Cart Schema
const cartItemSchema = new mongoose.Schema({
  productId: Number,
  productName: String,
  price: Number,
  quantity: { type: Number, default: 1 },
  addedAt: { type: Date, default: Date.now }
});

// Create Models
const Product = mongoose.model("Product", productSchema);
const CartItem = mongoose.model("CartItem", cartItemSchema);

// Initialize products if database is empty
const initializeProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      const products = [
        {
          id: 1,
          name: "Premium Mobile UI Kit",
          price: 49,
          image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
          category: "UI Templates",
          description: "Complete mobile app UI kit with 50+ screens",
          rating: 4.7
        },
        {
          id: 2,
          name: "E-commerce App Design",
          price: 35,
          image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
          category: "App Design",
          description: "Modern e-commerce mobile app template",
          rating: 4.5
        },
        {
          id: 3,
          name: "Social Media Pack",
          price: 29,
          image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
          category: "Social Media",
          description: "Social media app UI components",
          rating: 4.3
        },
        {
          id: 4,
          name: "Finance Dashboard UI",
          price: 45,
          image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
          category: "Dashboard",
          description: "Financial mobile app dashboard design",
          rating: 4.8
        },
        {
          id: 5,
          name: "Fitness App Template",
          price: 39,
          image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
          category: "Fitness",
          description: "Complete fitness tracking app design",
          rating: 4.6
        },
        {
          id: 6,
          name: "Food Delivery App UI",
          price: 42,
          image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
          category: "Food Delivery",
          description: "Food ordering app interface kit",
          rating: 4.4
        },
        {
          id: 7,
          name: "Travel Booking App",
          price: 55,
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
          category: "Travel",
          description: "Complete travel booking mobile app design",
          rating: 4.9
        },
        {
          id: 8,
          name: "Weather App Interface",
          price: 25,
          image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=300&fit=crop",
          category: "Weather",
          description: "Beautiful weather app UI components",
          rating: 4.2
        }
      ];
      await Product.insertMany(products);
      console.log("✅ Initialized 8 demo products");
    } else {
      console.log(`📦 Found ${count} existing products`);
    }
  } catch (error) {
    console.error("Error initializing products:", error);
  }
};

// ==================== ROUTES ====================

// GET all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET cart items
app.get("/api/cart", async (req, res) => {
  try {
    const cartItems = await CartItem.find();
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ADD to cart
app.post("/api/cart", async (req, res) => {
  try {
    const { productId } = req.body;
    
    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: "Product not found" 
      });
    }
    
    let cartItem = await CartItem.findOne({ productId });
    
    if (cartItem) {
      cartItem.quantity += 1;
      await cartItem.save();
    } else {
      cartItem = new CartItem({
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: 1
      });
      await cartItem.save();
    }
    
    res.json({ 
      success: true, 
      message: `"${product.name}" added to cart`,
      cartItem 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// REMOVE from cart
app.delete("/api/cart/:id", async (req, res) => {
  try {
    const productId = parseInt(req.params.id);
    const result = await CartItem.deleteOne({ productId });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Item not found in cart" 
      });
    }
    
    res.json({ 
      success: true, 
      message: "Item removed from cart" 
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// CLEAR cart
app.delete("/api/cart", async (req, res) => {
  try {
    await CartItem.deleteMany({});
    res.json({ 
      success: true, 
      message: "Cart cleared successfully" 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// HEALTH CHECK
app.get("/health", async (req, res) => {
  try {
    const dbStatus = mongoose.connection.readyState;
    const statusText = {
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting"
    }[dbStatus] || "unknown";
    
    const productCount = await Product.countDocuments();
    const cartCount = await CartItem.countDocuments();
    
    res.json({
      status: "healthy",
      mongodb: {
        connection: statusText,
        database: mongoose.connection.db?.databaseName || "N/A",
        host: mongoose.connection.host || "N/A",
        type: "MongoDB Atlas"
      },
      collections: {
        products: productCount,
        cart: cartCount
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      status: "unhealthy",
      error: error.message 
    });
  }
});

// ROOT endpoint
app.get("/", async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const cartCount = await CartItem.countDocuments();
    
    res.json({
      message: "🛍️ Digital Store Backend - Running on Kubernetes",
      database: {
        type: "MongoDB Atlas (Cloud)",
        connected: mongoose.connection.readyState === 1,
        host: mongoose.connection.host || "N/A"
      },
      endpoints: {
        products: "GET /api/products",
        cart: "GET /api/cart",
        addToCart: "POST /api/cart",
        removeFromCart: "DELETE /api/cart/:id",
        clearCart: "DELETE /api/cart",
        health: "GET /health"
      },
      statistics: {
        products: productCount,
        cartItems: cartCount
      }
    });
  } catch (error) {
    res.json({
      message: "🛍️ Digital Store Backend - Running on Kubernetes",
      error: "Database not fully initialized yet"
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Digital Store Backend running on port ${PORT}`);
  console.log(`🔗 MongoDB: MongoDB Atlas (Cloud)`);
  
  // Initialize products after server starts
  setTimeout(initializeProducts, 2000);
});