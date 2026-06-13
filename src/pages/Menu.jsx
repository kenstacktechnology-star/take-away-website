import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Menu() {
const [foods, setFoods] = useState([]);
const [search, setSearch] = useState("");

useEffect(() => {
fetchFoods();
}, []);

const fetchFoods = async () => {
const querySnapshot = await getDocs(
collection(db, "foods")
);


const foodList = querySnapshot.docs.map((docItem) => ({
  id: docItem.id,
  ...docItem.data(),
}));

setFoods(foodList);


};

const filteredFoods = foods.filter((food) =>
food.name.toLowerCase().includes(search.toLowerCase())
);

return ( <div
   id="menu"
   className="min-h-screen bg-red-900 text-white p-8"
 > <h1 className="text-4xl font-bold text-center text-yellow-400">
Our Menu </h1>


 <div className="flex justify-center gap-4 mt-8">
  <input
  type="text"
  placeholder="Search Food..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="p-3 rounded-lg bg-red-800 text-white placeholder-gray-300 w-80"
/>
  <button
    className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition"
  >
    🔍 Search Food
  </button>
</div>

  <div className="grid md:grid-cols-3 gap-6 mt-10">
    {filteredFoods.map((food) => (
      <div
        key={food.id}
        className="bg-red-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300"
      >
        <h2 className="text-2xl font-bold">
          {food.name}
        </h2>


        <p className="mt-2 text-lg">
          ₹{food.price}
        </p>

        <p className="text-gray-300">
          {food.category}
        </p>
      </div>
    ))}
  </div>
</div>
);
}

export default Menu;


