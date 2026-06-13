import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function Admin() {
const [name, setName] = useState("");
const [price, setPrice] = useState("");
const [category, setCategory] = useState("");

const addFood = async () => {
if (!name || !price || !category) {
alert("Please fill all fields");
return;
}


try {
  await addDoc(collection(db, "foods"), {
    name,
    price: Number(price),
    category,
  });

  alert("Food Added Successfully!");

  setName("");
  setPrice("");
  setCategory("");
} catch (error) {
  console.error(error);
  alert("Error adding food");
}

};

const addAllFoods = async () => {
const foods = [
  // Rice Menu
  { name: "Chicken Rice", price: 90, category: "Rice Menu" },
  { name: "BBQ Rice", price: 110, category: "Rice Menu" },
  { name: "Schezwan Rice", price: 130, category: "Rice Menu" },
  { name: "Peri Peri Rice", price: 130, category: "Rice Menu" },
  { name: "Signature Own Akka Fried Rice", price: 130, category: "Rice Menu" },

  // Noodles Menu
  { name: "Chicken Noodles", price: 90, category: "Noodles Menu" },
  { name: "BBQ Noodles", price: 110, category: "Noodles Menu" },
  { name: "Schezwan Noodles", price: 130, category: "Noodles Menu" },
  { name: "Peri Peri Noodles", price: 130, category: "Noodles Menu" },
  { name: "Signature Own Akka Fried Noodles", price: 130, category: "Noodles Menu" },

  // Malaysian Special
  { name: "Nasi Goreng Special Masala", price: 110, category: "Malaysian Special" },
  { name: "Mie Goreng Special Masala", price: 110, category: "Malaysian Special" },
  { name: "Mie Hoon Goreng Special Masala", price: 110, category: "Malaysian Special" },
  { name: "Dry Imported Nethili Fish", price: 150, category: "Malaysian Special" },
  { name: "Nasi Goreng Imported Nethili Fish", price: 150, category: "Malaysian Special" },
  { name: "Mie Goreng Imported Nethili Fish", price: 150, category: "Malaysian Special" },
  { name: "Mie Hoon Goreng Imported Nethili Fish", price: 150, category: "Malaysian Special" },

  // Singapore Side Dish
  { name: "Sweet and Hot Chicken", price: 150, category: "Singapore Side Dish" },
  { name: "Chicken Stick", price: 140, category: "Singapore Side Dish" },
  { name: "Imported Nethili Salty Fry", price: 160, category: "Singapore Side Dish" },

  // Frozen Snacks
  { name: "Chicken Nuggets (5 pcs)", price: 99, category: "Frozen Snacks" },
  { name: "Prawn Nuggets (5 pcs)", price: 99, category: "Frozen Snacks" },
  { name: "Fish Fingers (5 pcs)", price: 110, category: "Frozen Snacks" },
  { name: "Cheese Balls (5 pcs)", price: 69, category: "Frozen Snacks" },
  { name: "Crab Lollipop (5 pcs)", price: 110, category: "Frozen Snacks" },

  // Indian Gravy
  { name: "Pepper Chicken Gravy", price: 120, category: "Indian Gravy" },
  { name: "Pallipalayam Chicken Gravy", price: 130, category: "Indian Gravy" },
  { name: "Butter Chicken Gravy", price: 150, category: "Indian Gravy" },
  { name: "Hyderabad Chicken Gravy", price: 140, category: "Indian Gravy" },
  { name: "Chettinad Chicken Gravy", price: 140, category: "Indian Gravy" },
  { name: "Chicken Malai Gravy", price: 150, category: "Indian Gravy" },
  { name: "Kadai Chicken", price: 130, category: "Indian Gravy" },

  // Egg Special
  { name: "Hot Pepper Egg", price: 80, category: "Egg Special" },
  { name: "Egg Masala", price: 80, category: "Egg Special" },
  { name: "Egg Bujji Masala", price: 100, category: "Egg Special" },
  { name: "Egg Onion Pepper Fry", price: 70, category: "Egg Special" },
  { name: "Hot Egg Chilli", price: 80, category: "Egg Special" },

  // Indian Side Dish
  { name: "Boneless Monica Chicken", price: 150, category: "Indian Side Dish" },
  { name: "Coconut Kerala Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Hot and Pepper Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Pallipalayam Special Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Chicken Malai", price: 160, category: "Indian Side Dish" },
  { name: "Pepper Chicken", price: 120, category: "Indian Side Dish" },
  { name: "Peri Peri Chicken", price: 120, category: "Indian Side Dish" },
  { name: "Sezwaan Chicken", price: 120, category: "Indian Side Dish" },
  { name: "Lemon Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Honey Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Salt and Dry Chicken", price: 120, category: "Indian Side Dish" },
  { name: "Garlic Chicken", price: 130, category: "Indian Side Dish" },
  { name: "Hot Chilli Chicken", price: 120, category: "Indian Side Dish" },
  { name: "Chicken Varuval", price: 100, category: "Indian Side Dish" },
  { name: "Hot Pepper", price: 100, category: "Indian Side Dish" },
  { name: "Chicken Manjurian", price: 110, category: "Indian Side Dish" },
  { name: "Chicken Chukka", price: 110, category: "Indian Side Dish" },
  { name: "Kerala Chicken Dry", price: 110, category: "Indian Side Dish" },

  // Parotta Menu
  { name: "Parotta", price: 15, category: "Parotta Menu" },
  { name: "Murtaba", price: 120, category: "Parotta Menu" },
  { name: "Chocolate Parotta", price: 60, category: "Parotta Menu" },
  { name: "Milo Parotta", price: 99, category: "Parotta Menu" },
  { name: "Banana Parotta", price: 49, category: "Parotta Menu" },
  { name: "Chettinad Parotta", price: 49, category: "Parotta Menu" },
  { name: "Egg Stuffing Parotta", price: 59, category: "Parotta Menu" },
  { name: "Cheese Parotta", price: 49, category: "Parotta Menu" },
  { name: "Garlic Cheese Parotta", price: 49, category: "Parotta Menu" },
  { name: "Kothu Parotta", price: 79, category: "Parotta Menu" },
  { name: "Flaster Parotta", price: 29, category: "Parotta Menu" },
  { name: "Chicken Kothu Parotta", price: 90, category: "Parotta Menu" }
];

try {
  for (const food of foods) {
    await addDoc(collection(db, "foods"), food);
  }

  alert("Menu Uploaded Successfully!");
} catch (error) {
  console.error(error);
  alert("Upload Failed");
}


};

return ( <section
   id="admin"
   className="min-h-screen bg-red-950 text-white py-16"
 > <h1 className="text-5xl font-bold text-center text-yellow-400 mb-10">
Admin Panel </h1>


  <div className="max-w-md mx-auto space-y-4">
    <input
      type="text"
      placeholder="Food Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="w-full p-3 rounded-lg bg-white text-black"
    />

    <input
      type="number"
      placeholder="Price"
      value={price}
      onChange={(e) => setPrice(e.target.value)}
      className="w-full p-3 rounded-lg bg-white text-black"
    />

    <input
      type="text"
      placeholder="Category"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      className="w-full p-3 rounded-lg bg-white text-black"
    />

    <button
      onClick={addFood}
      className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold"
    >
      Add Food
    </button>

    <button
      onClick={addAllFoods}
      className="w-full bg-green-600 text-white py-3 rounded-lg font-bold"
    >
      Upload Menu
    </button>
  </div>
</section>

);
}

export default Admin;
