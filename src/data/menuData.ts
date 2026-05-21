export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isJain: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewsCount: number;
  spicyLevel?: 0 | 1 | 2 | 3; // 0 = not spicy, 3 = very hot
}

export const CATEGORIES = [
  "Pizza",
  "Premium Pizza",
  "Supreme Pizza",
  "Garlic Bread",
  "Pasta",
  "Fries",
  "Cold Salads",
  "Hot Starters",
  "Jain Specials",
  "Combo Meals"
] as const;

export const menuItems: MenuItem[] = [
  // --- Pizza ---
  {
    id: "p1",
    name: "Classic Margherita Pizza",
    description: "Classic Italian crust topped with premium mozzarella cheese, slow-simmered rich marinara sauce, and fresh basil leaves drizzle with extra virgin olive oil.",
    price: 249,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 142,
    spicyLevel: 0
  },
  {
    id: "p2",
    name: "Double Cheese Margherita",
    description: "Double the delicious melt-in-the-mouth mozzarella cheese on a warm, golden herbed golden crust.",
    price: 329,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.7,
    reviewsCount: 88,
    spicyLevel: 0
  },
  {
    id: "p3",
    name: "Farmhouse Fresh Pizza",
    description: "Crispy green bell peppers, juicy diced tomatoes, earthy mushrooms, and golden sweet corn embedded in molten cheese.",
    price: 349,
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 210,
    spicyLevel: 0
  },

  // --- Premium Pizza ---
  {
    id: "pp1",
    name: "Seven Cheese Pizza",
    description: "A gourmet blend of Mozzarella, Orange Cheddar, Monterey Jack, Cream Cheese, Provolone, Parmesan, and a touch of local Gouda for ultimate cheese pull lovers.",
    price: 449,
    category: "Premium Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 312,
    spicyLevel: 0
  },
  {
    id: "pp2",
    name: "Paneer Tikka Butter Masala Pizza",
    description: "Cubes of tender paneer marinated in tikka spices, slow-grilled, then layered over makhani sauce and topped with caramelized onions and sliced capsicum.",
    price: 429,
    category: "Premium Pizza",
    image: "https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 450,
    spicyLevel: 1
  },
  {
    id: "pp3",
    name: "Super Greens Pizza",
    description: "Rich nutrient pesto base, loaded with steamed broccoli florets, baby spinach leaves, grilled zucchini slices, and fresh green asparagus spears topped with goat cheese.",
    price: 399,
    category: "Premium Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.6,
    reviewsCount: 76,
    spicyLevel: 0
  },

  // --- Supreme Pizza ---
  {
    id: "sp1",
    name: "Burn To Hell Pizza",
    description: "Extremely fiery red chilli base sauce, molten mozzarella, hot jalapeno coins, spicy red paprika chunks, green chillies, and a fiery peri-peri drizzle.",
    price: 459,
    category: "Supreme Pizza",
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 389,
    spicyLevel: 3
  },
  {
    id: "sp2",
    name: "Pizza Zone Special Pizza",
    description: "Our signature chef masterpiece loaded with three types of cheese, grilled paneer, golden corn, black olives, crisp mushrooms, bell peppers, baby corn, and spicy red paprika.",
    price: 499,
    category: "Supreme Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 520,
    spicyLevel: 1
  },
  {
    id: "sp3",
    name: "American Heat Pizza",
    description: "A sizzling base of sweet-and-smoky BBQ sauce with spicy jalapeños, onions, crisp yellow bell peppers, and fresh coriander flakes.",
    price: 419,
    category: "Supreme Pizza",
    image: "https://images.unsplash.com/photo-1528137871380-60fc79589a77?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    rating: 4.5,
    reviewsCount: 94,
    spicyLevel: 2
  },

  // --- Garlic Bread ---
  {
    id: "gb1",
    name: "Garlic Bread with Cheese",
    description: "Freshly baked artisan Italian bread loaves brushed with dynamic garlic butter cream, loaded with melted mozzarella, and herbed seasonings.",
    price: 159,
    category: "Garlic Bread",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.7,
    reviewsCount: 280,
    spicyLevel: 0
  },
  {
    id: "gb2",
    name: "Exotic Garlic Bread",
    description: "Garlic bread topped with gooey liquid cheese, jalapeños, sweet golden corn kernels, and juicy black olive rings.",
    price: 189,
    category: "Garlic Bread",
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    rating: 4.6,
    reviewsCount: 165,
    spicyLevel: 1
  },

  // --- Pasta ---
  {
    id: "pa1",
    name: "Gourmet Mac N Cheese Pasta",
    description: "Imported elbow macaroni cooked to perfection in a creamy, velvety sauce of matured white cheddar, mozzarella, and Parmesan.",
    price: 269,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 195,
    spicyLevel: 0
  },
  {
    id: "pa2",
    name: "Arrabbiata Fiery Red Pasta",
    description: "Penne pasta tossed in an ultra-spicy crushed plum tomato sauce flavored with garlic, extra virgin olive oil, and dried red chilli flakes.",
    price: 249,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    rating: 4.6,
    reviewsCount: 112,
    spicyLevel: 2
  },

  // --- Fries ---
  {
    id: "fr1",
    name: "Classic Salted Fries",
    description: "Golden premium potatoes fried until perfectly crispy, then lightly tossed in sea salt. Served with ketchup.",
    price: 119,
    category: "Fries",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.4,
    reviewsCount: 180,
    spicyLevel: 0
  },
  {
    id: "fr2",
    name: "Cheesy Loaded Fries",
    description: "Crispy golden potato fries drenched in a hot cheddar cheese sauce and garnished with spicy jalapenos and green onions.",
    price: 179,
    category: "Fries",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.8,
    reviewsCount: 340,
    spicyLevel: 1
  },

  // --- Cold Salads ---
  {
    id: "sa1",
    name: "Italian Garden Salad",
    description: "Crunchy iceberg lettuce, cucumber, cherry tomatoes, black olives, bell pepper cubes, and feta cheese with zesty Italian vinaigrette.",
    price: 189,
    category: "Cold Salads",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.5,
    reviewsCount: 64,
    spicyLevel: 0
  },

  // --- Hot Starters ---
  {
    id: "hs1",
    name: "Sizzling Hakka Noodles",
    description: "Wok-tossed thin wheat noodles loaded with shredded cabbage, carrots, bell peppers, spring onions, and spiked with soy sauce.",
    price: 199,
    category: "Hot Starters",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    rating: 4.6,
    reviewsCount: 148,
    spicyLevel: 1
  },
  {
    id: "hs2",
    name: "Sweet Corn Chaat",
    description: "Warm, juicy sweet corn kernels tossed with butter, tangy Indian spices, black salt, and squeezed lemon juice.",
    price: 139,
    category: "Hot Starters",
    image: "https://images.unsplash.com/photo-1517244683807-7ae58e28a0e6?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.5,
    reviewsCount: 120,
    spicyLevel: 0
  },

  // --- Jain Specials ---
  {
    id: "js1",
    name: "Jain Cheese Pizza Special",
    description: "Strictly prepared without onion, garlic, or root vegetables. Warm herbed tomato sauce, mozzarella, sweet corn, baby spinach, and green bell peppers.",
    price: 369,
    category: "Jain Specials",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.7,
    reviewsCount: 104,
    spicyLevel: 0
  },
  {
    id: "js2",
    name: "Jain Paneer Tikka Pizza",
    description: "Spiced Jain paneer chunks, sweet peppers, and tomato wedges on an onion-garlic-free herbed makhani base.",
    price: 399,
    category: "Jain Specials",
    image: "https://images.unsplash.com/photo-1594007654729-407ededc414a?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    rating: 4.8,
    reviewsCount: 92,
    spicyLevel: 1
  },

  // --- Combo Meals ---
  {
    id: "c1",
    name: "Solo Feast Combo",
    description: "1 Personal Margherita Pizza + 1 Garlic Bread with Cheese + 1 Cold Beverage. The perfect self-indulgence.",
    price: 399,
    category: "Combo Meals",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 304,
    spicyLevel: 0
  },
  {
    id: "c2",
    name: "Pizza Zone Family Combo",
    description: "2 Medium Premium/Supreme Pizzas + 2 Garlic Bread with Cheese + 1 Large Cold Loaded Beverage.",
    price: 899,
    category: "Combo Meals",
    image: "https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=800&q=80",
    isVeg: true,
    isJain: false,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 420,
    spicyLevel: 1
  }
];
