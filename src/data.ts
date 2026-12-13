import { img } from "./assets";

export type Diet = "veg" | "egg" | "nonveg";
export type Category = "Breakfast" | "Plates & Pizzas" | "Desserts" | "Tea & Coffee";

export interface Dish {
  id: string;
  name: string;
  desc: string;
  price: number;
  diet: Diet;
  cat: Category;
  img?: string;
  tag?: string;
}

export const CATEGORIES: Category[] = ["Breakfast", "Plates & Pizzas", "Desserts", "Tea & Coffee"];

export const dishes: Dish[] = [
  // ——— All Day Breakfast (prices from the house menu)
  { id: "b1", cat: "Breakfast", diet: "veg", name: "Cheese Burst Toast", price: 245, desc: "Fresh organic tomatoes, topped with smoked scamorza, mozzarella, cheddar & parmesan." },
  { id: "b2", cat: "Breakfast", diet: "veg", name: "Nutella Waffles, Pancakes or French Toast", price: 315, img: img.waffles, tag: "Loved by all", desc: "Seasonal fruits, homemade preserves, maple syrup & honey. Eggless on request." },
  { id: "b3", cat: "Breakfast", diet: "veg", name: "Bruce Lee's Muesli Diet", price: 295, desc: "Toasted muesli, nuts, yoghurt, honey and seasonal fresh fruits." },
  { id: "b4", cat: "Breakfast", diet: "egg", name: "Cheddar, Mushroom & Asparagus Omelette", price: 265, desc: "Served with two slices of homemade whole-wheat toast and a hash brown patty." },
  { id: "b5", cat: "Breakfast", diet: "egg", name: "Classic Eggs Florentine", price: 285, img: img.florentine, tag: "House signature", desc: "Two poached eggs on creamy spinach and cheddar, with hash brown & hollandaise sauce." },
  { id: "b6", cat: "Breakfast", diet: "nonveg", name: "Full-Packed Protein Breakfast", price: 355, desc: "Two-egg-white omelette, chicken sausage, brown bread toast, homemade hash browns & baked beans." },
  { id: "b7", cat: "Breakfast", diet: "veg", name: "Crème Brûlée Waffles, Pancakes or French Toast", price: 325, desc: "Warm waffles topped with a torched crème brûlée crust." },
  { id: "b8", cat: "Breakfast", diet: "veg", name: "Creamy Avocado Toast", price: 325, img: img.avocado, desc: "Grilled baguette toast, topped with creamy avocado and alfalfa sprouts." },
  { id: "b9", cat: "Breakfast", diet: "egg", name: "Shakshuka", price: 285, img: img.shakshouka, tag: "Chef's pick", desc: "Middle-Eastern preparation: two baked eggs, organic tomato salsa, peppers & herbs, served with toast." },
  { id: "b10", cat: "Breakfast", diet: "egg", name: "Sunrise Surprise Breakfast Tray", price: 495, desc: "Fresh fruit bowl, two eggs cooked your way, juice or tea/coffee, whole-wheat toast & homemade hash brown." },
  { id: "b11", cat: "Breakfast", diet: "egg", name: "3 Amigos Eggy Delight", price: 295, desc: "Scrambled, poached or fried — or an omelette — with toast and homemade preserves." },

  // ——— Plates & Pizzas
  { id: "p1", cat: "Plates & Pizzas", diet: "veg", name: "Grilled Cottage Cheese Chimichurri Steak", price: 425, tag: "Guest favourite", desc: "Char-grilled cottage cheese steak, bright chimichurri, herbed mash & seasonal greens." },
  { id: "p2", cat: "Plates & Pizzas", diet: "veg", name: "Make-Your-Own Thin Crust Pizza", price: 445, desc: "Pick a base, a sauce and your toppings. Baked thin and crisp." },
  { id: "p3", cat: "Plates & Pizzas", diet: "veg", name: "Pesto Penne Genovese", price: 395, desc: "Penne tossed in fresh basil pesto, pine nuts, parmesan and sun-dried tomato." },
  { id: "p4", cat: "Plates & Pizzas", diet: "veg", name: "Mexican Tacos", price: 375, desc: "Three soft tacos with beans, charred corn, avocado salsa & lime crema." },
  { id: "p5", cat: "Plates & Pizzas", diet: "veg", name: "Middle-Eastern Platter", price: 465, desc: "Falafel, hummus, baba ganoush, tabbouleh and warm pita." },
  { id: "p6", cat: "Plates & Pizzas", diet: "nonveg", name: "The Kala Ghoda Burger", price: 395, desc: "Juicy grilled patty, caramelised onion, aged cheddar, house sauce, skin-on fries." },
  { id: "p7", cat: "Plates & Pizzas", diet: "veg", name: "Avocado & Pesto Garden Salad", price: 385, desc: "Crisp leaves, avocado, toasted seeds, mustard dressing and pesto croutons." },

  // ——— Desserts
  { id: "d1", cat: "Desserts", diet: "veg", name: "Biscotti Cheesecake", price: 345, tag: "House signature", desc: "Baked vanilla cheesecake on a crushed biscotti base, with berry compote." },
  { id: "d2", cat: "Desserts", diet: "veg", name: "Chocolate Mud Cake", price: 295, img: img.dessert, tag: "Guest favourite", desc: "Dense, glossy, dark-chocolate mud cake. Pairs dangerously well with a cappuccino." },
  { id: "d3", cat: "Desserts", diet: "veg", name: "Warm Apple Crumble", price: 325, desc: "Cinnamon apples under a buttery oat crumble, with vanilla ice cream." },
  { id: "d4", cat: "Desserts", diet: "veg", name: "Classic Crème Brûlée", price: 285, desc: "Vanilla-bean custard under a glass-thin caramel shell." },

  // ——— Tea & Coffee
  { id: "t1", cat: "Tea & Coffee", diet: "veg", name: "Masala Chai", price: 120, desc: "Strong, spiced and sweet — the way Mumbai likes it." },
  { id: "t2", cat: "Tea & Coffee", diet: "veg", name: "Cold Coffee", price: 245, desc: "Slow-whisked, thick and cold, with a scoop of vanilla ice cream." },
  { id: "t3", cat: "Tea & Coffee", diet: "veg", name: "Cappuccino", price: 195, desc: "Double shot, silky milk, a dusting of cocoa." },
  { id: "t4", cat: "Tea & Coffee", diet: "veg", name: "Victorian Tea for Two", price: 395, desc: "A proper pot of tea, two cups, a plate of little bakes." },
  { id: "t5", cat: "Tea & Coffee", diet: "veg", name: "Hot Chocolate", price: 245, desc: "Thick European drinking chocolate, finished with whipped cream." },
];

export const dishById = Object.fromEntries(dishes.map((d) => [d.id, d])) as Record<string, Dish>;

export const reviews = [
  {
    quote: "The Bake House served the most delicious food in the whole of Mumbai. Freshly made, beautifully presented, at a great price. A hidden gem.",
    who: "Guest review",
    src: "Tripadvisor · 5 of 5",
  },
  {
    quote: "Beautiful interior, and the ambiance is both lively and lovely. The food was delicious and there were so many options to choose from.",
    who: "Guest review",
    src: "Tripadvisor · 5 of 5",
  },
  {
    quote: "A lovely aesthetic vibe and good service. Loved the chocolate mud cake.",
    who: "Guest review",
    src: "Wanderlog",
  },
  {
    quote: "A café that prides itself on its Victorian décor — hop or skip to the Bake House Café, right behind Rhythm House.",
    who: "Little Black Book",
    src: "LBB Mumbai",
  },
];

export const hours = [
  { day: "Monday", time: "8:00 AM – 1:00 AM" },
  { day: "Tuesday", time: "8:00 AM – 1:00 AM" },
  { day: "Wednesday", time: "8:00 AM – 1:00 AM" },
  { day: "Thursday", time: "8:00 AM – 1:00 AM" },
  { day: "Friday", time: "8:00 AM – 1:00 AM" },
  { day: "Saturday", time: "8:00 AM – 1:00 AM" },
  { day: "Sunday", time: "8:00 AM – 1:00 AM" },
];

export const CONTACT = {
  phone: "+91 22 2202 0146",
  phoneHref: "tel:+912222020146",
  phone2: "+91 22 2202 0145",
  address: ["Kala Ghoda Building, 43", "Chamber of Commerce Lane, behind Rhythm House", "Kala Ghoda, Fort, Mumbai 400 001"],
  maps: "https://www.google.com/maps/search/?api=1&query=Bake+House+Cafe+Kala+Ghoda+Fort+Mumbai",
  facebook: "https://facebook.com/BakeHouseCafeKG",
};
