require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Create Cart Schema
const cartSchema = new mongoose.Schema({
 title: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
});

const Cart = mongoose.model("Cart", cartSchema);

// Create POST route to add items to the cart
app.post("/cart", async (req, res) => {
  try {
    const { title, price, quantity } = req.body;
    console.log(req.body);
    const newItem = new Cart({ title, price, quantity:1 });
    await newItem.save();
    res.status(201).json({ message: "Item added to cart!" });
  } catch (error) {
    res.status(500).json({ error: "Error saving item" });
  }
});

// PUT route for increasing quantity

app.put("/cart/increase/:id", async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);
     if (!item) return res.status(404).json({ error: "Item not found" });
    item.quantity += 1;
    await item.save();
    res.json(item);
  } catch (err) {
    console.error("Increase error:", err);
    res.status(500).json({ error: err.message });
  }
});

// PUT route for decrease quantity

app.put("/cart/decrease/:id", async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);
    if (item.quantity > 1) {
      item.quantity -= 1;
      await item.save();
    } else {
      await Cart.findByIdAndDelete(req.params.id); // remove if 0
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE route 
app.delete("/cart/:id", async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ error: "Item not found" });
    res.json({ message: "Item deleted successfully", deletedItem });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Optional: GET route to view all cart items
app.get("/cart", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
