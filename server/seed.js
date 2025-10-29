const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/productModel");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log(err));

const products = [
  {
    name: "Men's Casual Cotton Shirt",
    price: 1299,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729224/Screenshot_2025-10-29_143842_cnijj4.png",
    description: "Soft and breathable 100% cotton shirt perfect for daily wear.",
    category: "Shirts",
    categoryName: "Shirts",
  },
  {
    name: "Tommy Hilfiger Shirt",
    price: 400,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729584/Screenshot_2025-10-29_143706_nz7nkr.png",
    description: "This is a Tommy Hilfiger button-down shirt. It's a 'color-block' design, with the upper half being white and the lower half black.",
    category: "Shirts",
    categoryName: "Shirts",
  },
  {
    name: "Tom & Jerry Shirts",
    price: 450,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729600/Screenshot_2025-10-29_143722_o9adut.png",
    description: "These are two shirts (one white and one black). They feature a Tom & Jerry graphic print.",
    category: "Shirts",
    categoryName: "Shirts",
  },
  {
    name: "Check Shirt",
    price: 400,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729609/Screenshot_2025-10-29_143825_ckoy14.png",
    description: "This is a black and white checked shirt (plaid shirt) with a Zara tag. The shirt has various texts (like FUTURE and other quotes) printed on it in white.",
    category: "Shirts",
    categoryName: "Shirts",
  },
  {
    name: "Three Printed Shirts",
    price: 400,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729622/Screenshot_2025-10-29_143753_vvtiew.png",
    description: "These are three shirts in different colors (light blue, cream/beige, and light grey)",
    category: "Shirts",
    categoryName: "Shirts",
  },

  // 👟 Shoes
  {
    name: "Two Jeans Pants",
    price: 600,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729610/Screenshot_2025-10-29_143809_awvgel.png",
    description: "There are two pairs of jeans here. One is a dark grey/black faded pair (with an Armani tag). The second is a light blue denim pair that is folded (with a G-Star RAW tag).",
    category: "Shoes",
    categoryName: "Shoes",
  },
  {
    name: "Puma",
    price: 900,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729577/Screenshot_2025-10-29_143626_vdalle.png",
    description: "This is a white Puma shoe. It has a red and black graphic design on it, giving it a fast look. Its sole is also thick and white.",
    category: "Shoes",
    categoryName: "Shoes",
  },
  {
    name: "Puma",
    price: 900,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729577/Screenshot_2025-10-29_143633_ijjeqg.png",
    description: "This is a black Puma sports shoe. It has an attractive design with a thick white and blue sole. The upper part of the shoe also features blue stripes and a light neon yellow design.",
    category: "Shoes",
    categoryName: "Shoes",
  },

  {
    name: "Puma",
    price: 900,
    image: "https://res.cloudinary.com/domj6hj6j/image/upload/v1761729578/Screenshot_2025-10-29_143640_jwwikc.png",
    description: "This is a Puma shoe, in a light grey color. It features neon green stripes and a thick white sole, similar to the first shoe.",
    category: "Shoes",
    categoryName: "Shoes",
  }
];

const seedProducts = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Fashion products seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedProducts();
