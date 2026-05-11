"use client";

import { ImageWithFallback } from "../ImageWithFallback";
import { Leaf } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Starters", "Curries", "Biryani", "Breads", "Street Food", "Drinks"];

const menuItems = [
  {
    category: "Starters",
    name: "Paneer Tikka",
    description: "Char-grilled cottage cheese with smoky tandoori spices",
    ingredients: "Paneer, yogurt, bell peppers, onion, tandoori masala",
    allergens: "Dairy",
    price: "$11.50",
    betterChoice: true,
    image: "/images/paneer-tikka.jpg",
  },
  {
    category: "Curries",
    name: "Butter Chicken",
    description: "Creamy tomato curry with tender chicken tikka pieces",
    ingredients: "Chicken, tomato, butter, cream, kasuri methi, garam masala",
    allergens: "Dairy",
    price: "$14.90",
    betterChoice: false,
    image: "/images/butter-chicken.jpg",
  },
  {
    category: "Street Food",
    name: "Chole Bhature",
    description: "Spiced chickpea curry served with fluffy fried bread",
    ingredients: "Chickpeas, onion, tomato, spices, refined flour",
    allergens: "Gluten",
    price: "$10.50",
    betterChoice: false,
    image: "/images/chole-bhature.jpg",
  },
  {
    category: "Street Food",
    name: "Masala Dosa",
    description: "Crispy rice crepe with spiced potato filling and chutneys",
    ingredients: "Rice batter, lentils, potato masala, curry leaves",
    allergens: "None",
    price: "$9.90",
    betterChoice: true,
    image: "/images/masala-dosa.jpg",
  },
  {
    category: "Biryani",
    name: "Vegetable Dum Biryani",
    description: "Fragrant basmati rice layered with vegetables and saffron",
    ingredients: "Basmati rice, mixed vegetables, saffron, mint, fried onion",
    allergens: "Dairy",
    price: "$12.90",
    betterChoice: true,
    image: "/images/veg-biryani.jpg",
  },
  {
    category: "Biryani",
    name: "Hyderabadi Chicken Biryani",
    description: "Slow-cooked aromatic rice with marinated chicken",
    ingredients: "Basmati rice, chicken, yogurt, mint, biryani masala",
    allergens: "Dairy",
    price: "$15.50",
    betterChoice: false,
    image: "/images/chicken-biryani.jpg",
  },
  {
    category: "Curries",
    name: "Palak Paneer",
    description: "Fresh spinach curry with soft paneer cubes",
    ingredients: "Spinach, paneer, garlic, ginger, cream, spices",
    allergens: "Dairy",
    price: "$12.50",
    betterChoice: true,
    image: "/images/palak-paneer.jpg",
  },
  {
    category: "Breads",
    name: "Garlic Naan",
    description: "Tandoor-baked flatbread brushed with garlic butter",
    ingredients: "Flour, yogurt, garlic, butter, coriander",
    allergens: "Gluten, Dairy",
    price: "$4.50",
    betterChoice: false,
    image: "/images/garlic-naan.avif",
  },
  {
    category: "Drinks",
    name: "Mango Lassi",
    description: "Chilled yogurt smoothie blended with ripe mango",
    ingredients: "Yogurt, mango pulp, cardamom, sugar",
    allergens: "Dairy",
    price: "$5.90",
    betterChoice: true,
    image: "/images/mango-lassi.jpg",
  },
  {
    category: "Drinks",
    name: "Masala Chai",
    description: "Traditional Indian tea brewed with warming spices",
    ingredients: "Black tea, milk, ginger, cardamom, cloves, cinnamon",
    allergens: "Dairy",
    price: "$3.90",
    betterChoice: true,
    image: "/images/masala-chai.jpg",
  },
];

export function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-[#f9f7f4] py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl text-[#5a4a3a] mb-4">Our Menu</h1>
          <p className="text-xl text-[#8b7355] max-w-2xl mx-auto">
            Simple, honest food made with seasonal ingredients and heartfelt care
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-0 bg-white border-b border-[#e8e3d9] z-10 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? "bg-[#8b7355] text-white"
                    : "bg-[#f5f2ed] text-[#5a4a3a] hover:bg-[#e8e3d9]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden border border-[#e8e3d9] hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  {item.betterChoice && (
                    <div className="absolute top-3 right-3 bg-[#a8c69f] text-[#3d5a3a] px-3 py-1 rounded-full text-sm flex items-center gap-1">
                      <Leaf size={14} />
                      Better Choice
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-[#5a4a3a] mb-2">{item.name}</h3>
                  <p className="text-[#8b7355] mb-3">{item.description}</p>
                  <p className="text-sm text-[#a89885] mb-2">
                    <span className="font-medium">Ingredients:</span> {item.ingredients}
                  </p>
                  <p className="text-sm text-[#c67b5c] mb-4">
                    <span className="font-medium">Allergens:</span> {item.allergens}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl text-[#5a4a3a]">{item.price}</span>
                    <button className="px-4 py-2 bg-[#8b7355] hover:bg-[#9d8566] text-white rounded transition-colors">
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
