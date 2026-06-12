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
  </div>
</section>

);
}

export default Admin;
