import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Menu() {
const [foods, setFoods] = useState([]);

useEffect(() => {
const fetchFoods = async () => {
const querySnapshot = await getDocs(
collection(db, "foods")
);


  const foodList = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  setFoods(foodList);
};

fetchFoods();


}, []);

return ( <div
   id="menu"
   className="min-h-screen bg-red-900 text-white p-8 font-serif"
 > <h1 className="text-5xl font-bold text-center text-yellow-400 tracking-widest mb-10">
Our Menu </h1>

  {/* Special Offer Banner */}
  <div className="mt-8 mb-12 text-center">
    <h2 className="text-3xl font-bold text-yellow-400 mb-6">
      🌟 Today's Special Offer 🌟
    </h2>

    <a
      href="https://wa.me/916382142342"
      target="_blank"
      rel="noreferrer"
    >
      <img
        src="/biryani.jpg"
        alt="Special Basmati Biryani"
        className="
          w-full
          max-w-2xl
          mx-auto
          rounded-2xl
          shadow-2xl
          border-4
          border-yellow-500
          transition-all
          duration-500
          hover:scale-105
        "
      />
    </a>
  </div>

  {/* Menu Items */}
  <div className="grid md:grid-cols-3 gap-8">
    {foods.map((food) => (
      <div
        key={food.id}
        className="
          bg-white/10
          backdrop-blur-md
          border
          border-yellow-500/30
          p-6
          rounded-2xl
          transition-all
          duration-500
          hover:scale-105
          hover:-translate-y-3
          hover:shadow-2xl
          hover:shadow-yellow-500/30
          cursor-pointer
        "
      >
        <h2 className="text-2xl font-bold text-yellow-400">
          {food.name}
        </h2>

        <p className="mt-3 text-xl">
          ₹{food.price}
        </p>

        <p className="mt-2 text-gray-300">
          {food.category}
        </p>
      </div>
    ))}
  </div>
</div>


);
}

export default Menu;
