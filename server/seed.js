import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/nexmart";

const products = [
  {
    name: "Midnight Leather Jacket",
    price: 249.99,
    category: "men",
    description:
      "Hand-stitched Italian leather jacket with gunmetal hardware and a buttery-soft viscose lining.",
    image: "https://picsum.photos/400/400?random=1",
    stock: 20,
  },
  {
    name: "Linen Wide-Leg Trousers",
    price: 128.0,
    category: "women",
    description:
      "Breathable European linen trousers with a flattering high waist and relaxed straight leg.",
    image: "https://picsum.photos/400/400?random=2",
    stock: 15,
  },
  {
    name: "Ceramic Pour-Over Set",
    price: 64.5,
    category: "home",
    description:
      "Minimalist matte-black ceramic dripper with a double-wall borosilicate carafe.",
    image: "https://picsum.photos/400/400?random=3",
    stock: 30,
  },
  {
    name: "Wireless Noise-Cancelling Headphones",
    price: 349.99,
    category: "electronics",
    description:
      "Adaptive ANC with 40mm custom drivers and 30-hour battery life.",
    image: "https://picsum.photos/400/400?random=4",
    stock: 10,
  },
  {
    name: "Organic Cotton Crew Tee",
    price: 48.0,
    category: "men",
    description:
      "180 GSM heavyweight organic cotton jersey with a relaxed boxy fit.",
    image: "https://picsum.photos/400/400?random=5",
    stock: 50,
  },
  {
    name: "Cashmere Blend Wrap Coat",
    price: 425.0,
    category: "women",
    description:
      "A sweeping wrap coat in recycled cashmere-wool blend with a self-tie belt.",
    image: "https://picsum.photos/400/400?random=6",
    stock: 8,
  },
  {
    name: "Walnut Turntable Stand",
    price: 189.99,
    category: "home",
    description:
      "Mid-century-inspired console crafted from American black walnut.",
    image: "https://picsum.photos/400/400?random=7",
    stock: 12,
  },
  {
    name: "Smart Fitness Watch",
    price: 279.99,
    category: "electronics",
    description:
      "Always-on AMOLED display with SpO2, ECG, and GPS tracking.",
    image: "https://picsum.photos/400/400?random=8",
    stock: 25,
  },
  {
    name: "Selvedge Denim Jeans",
    price: 168.0,
    category: "men",
    description:
      "13.5 oz Japanese selvedge denim woven on vintage shuttle looms.",
    image: "https://picsum.photos/400/400?random=9",
    stock: 18,
  },
  {
    name: "Silk Slip Dress",
    price: 198.0,
    category: "women",
    description:
      "Bias-cut 22-momme mulberry silk dress with adjustable spaghetti straps.",
    image: "https://picsum.photos/400/400?random=10",
    stock: 10,
  },
  {
    name: "Hand-Blown Glass Vase",
    price: 92.0,
    category: "home",
    description:
      "Each vase is mouth-blown by artisans in Murano using umber-tinted borosilicate glass.",
    image: "https://picsum.photos/400/400?random=11",
    stock: 20,
  },
  {
    name: "Portable Bluetooth Speaker",
    price: 129.99,
    category: "electronics",
    description:
      "360° room-filling sound from a compact IP67-rated cylinder.",
    image: "https://picsum.photos/400/400?random=12",
    stock: 35,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB");

    await Product.deleteMany();
    console.log("Cleared existing products");

    const created = await Product.insertMany(products);

    for (const p of created) {
      console.log(`${p._id} — ${p.name}`);
    }

    console.log(`\nSeeded ${created.length} products`);
  } catch (err) {
    console.error("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
}

seed();
