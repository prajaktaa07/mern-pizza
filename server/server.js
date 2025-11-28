// server/server.js
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://localhost:27017/pizzadb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB Error:", err));

// Example Pizza Schema
const pizzaSchema = new mongoose.Schema({
  name: String,
  price: Number,
});

const Pizza = mongoose.model("Pizza", pizzaSchema);

// GET API: Fetch all pizzas
app.get("/api/pizzas", async (req, res) => {
  const pizzas = await Pizza.find();
  res.json(pizzas);
});

// POST API: Add a pizza
app.post("/api/pizzas", async (req, res) => {
  const pizza = new Pizza(req.body);
  await pizza.save();
  res.json({ message: "Pizza added!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
