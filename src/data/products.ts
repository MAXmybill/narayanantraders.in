import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  // Category 1: Fresh Fruits Wholesale
  {
    id: "banana-yelakki",
    name: "Yelakki Banana",
    category: "fruits",
    image: "/images/products/banana-yelakki.jpg",
    defaultUnit: "Kg",
  },
  {
    id: "banana-poovan",
    name: "Poovan Banana",
    category: "fruits",
    image: "/images/products/banana-poovan.jpg",
    defaultUnit: "Kg",
  },
  {
    id: "banana-rasthali",
    name: "Rasthali Banana",
    category: "fruits",
    image: "/images/products/banana-rasthali.jpg",
    defaultUnit: "Kg",
  },
  {
    id: "banana-red",
    name: "Red Banana",
    category: "fruits",
    image: "/images/products/banana-red.jpg",
    defaultUnit: "Kg",
  },
  {
    id: "mango-seasonal",
    name: "Seasonal Mangoes",
    category: "fruits",
    image: "/images/products/mango.jpg",
    defaultUnit: "Crates",
  },
  {
    id: "apple",
    name: "Apple",
    category: "fruits",
    image: "/images/products/apple.jpg",
    defaultUnit: "Crates",
  },
  {
    id: "orange",
    name: "Orange",
    category: "fruits",
    image: "/images/products/orange.jpg",
    defaultUnit: "Crates",
  },
  {
    id: "pomegranate",
    name: "Pomegranate",
    category: "fruits",
    image: "/images/products/pomegranate.jpg",
    defaultUnit: "Crates",
  },
  {
    id: "guava",
    name: "Guava",
    category: "fruits",
    image: "/images/products/guava.jpg",
    defaultUnit: "Crates",
  },
  {
    id: "watermelon",
    name: "Watermelon",
    category: "fruits",
    image: "/images/products/watermelon.jpg",
    defaultUnit: "Kg",
  },
  {
    id: "papaya",
    name: "Papaya",
    category: "fruits",
    image: "/images/products/papaya.jpg",
    defaultUnit: "Kg",
  },

  // Category 2: Cattle Feeds Wholesale
  {
    id: "cotton-seed",
    name: "Cotton Seed",
    category: "cattle-feeds",
    image: "/images/products/cotton-seed.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "groundnut-oil-cake",
    name: "Groundnut Oil Cake",
    category: "cattle-feeds",
    image: "/images/products/groundnut-cake.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "sesame-oil-cake",
    name: "Sesame Oil Cake",
    category: "cattle-feeds",
    image: "/images/products/sesame-cake.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "coconut-oil-cake",
    name: "Coconut Oil Cake",
    category: "cattle-feeds",
    image: "/images/products/coconut-cake.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "rice-bran",
    name: "Rice Bran",
    category: "cattle-feeds",
    image: "/images/products/rice-bran.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "wheat-bran",
    name: "Wheat Bran",
    category: "cattle-feeds",
    image: "/images/products/wheat-bran.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "maize-grains",
    name: "Maize & Grains",
    category: "cattle-feeds",
    image: "/images/products/maize-grains.jpg",
    defaultUnit: "Bags",
  },
  {
    id: "pellet-feeds",
    name: "Company Pellet Feeds",
    category: "cattle-feeds",
    image: "/images/products/pellet-feeds.jpg",
    defaultUnit: "Bags",
  },
];

export const FRUITS_PRODUCTS = PRODUCTS.filter((p) => p.category === "fruits");
export const CATTLE_FEEDS_PRODUCTS = PRODUCTS.filter(
  (p) => p.category === "cattle-feeds"
);
