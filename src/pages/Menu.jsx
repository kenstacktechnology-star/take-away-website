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
const querySnapshot = await getDocs(collection(db, "foods"));


const foodList = querySnapshot.docs.map((docItem) => ({
  id: docItem.id,
  ...docItem.data(),
}));

setFoods(foodList);


};

const filteredFoods = foods.filter((food) =>
food.name.toLowerCase().includes(search.toLowerCase())
);

const groupedFoods = filteredFoods.reduce((groups, food) => {
const category = food.category || "Others";


if (!groups[category]) {
  groups[category] = [];
}

groups[category].push(food);

return groups;


}, {});

return ( <div
   id="menu"
   className="min-h-screen bg-red-900 text-white p-8"
 > <h1 className="text-5xl font-bold text-center text-yellow-400 mb-8">
Our Menu </h1>


  <div className="flex justify-center mb-10">
    <input
      type="text"
      placeholder="Search Food..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="p-3 rounded-lg bg-red-800 text-white placeholder-gray-300 w-80"
    />
  </div>

  <div className="space-y-12">
    {Object.entries(groupedFoods).map(([category, items]) => (
      <div key={category}>
        <h2 className="text-3xl font-bold text-yellow-400 mb-6 border-b-2 border-yellow-500 pb-2">
          {category}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((food) => (
            <div
              key={food.id}
              className="bg-red-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300 border border-yellow-500/30"
            >
              <h3 className="text-xl font-bold">
                {food.name}
              </h3>

              <p className="mt-3 text-yellow-400 text-lg font-semibold">
                ₹{food.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</div>


);
}

export default Menu;
