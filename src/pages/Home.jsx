function Home() {
return ( <div className="min-h-screen bg-red-950 text-white font-serif">


  {/* Navbar */}
  <nav className="flex justify-between items-center p-6 sticky top-0 bg-red-950/95 backdrop-blur-md z-50">
    <h1 className="text-4xl font-bold text-yellow-400 tracking-widest animate-pulse">
      TAKE AWAY
    </h1>

    <div className="space-x-6 text-lg">
      <a
        href="#"
        className="hover:text-yellow-400 transition duration-300"
      >
        Home
      </a>

      <a
        href="#menu"
        className="hover:text-yellow-400 transition duration-300"
      >
        Menu
      </a>

      <a
        href="#about"
        className="hover:text-yellow-400 transition duration-300"
      >
        About
      </a>

      <a
        href="#contact"
        className="hover:text-yellow-400 transition duration-300"
      >
        Contact
      </a>
    </div>
  </nav>

  {/* Hero Section */}
  <section className="text-center py-20">
    <h2 className="text-6xl font-bold text-yellow-400">
      Taste of Malaysia & Singapore
    </h2>

    <p className="mt-6 text-xl text-gray-300">
      Authentic Food • Fresh Ingredients • Fast Service
    </p>

    <a
      href="#menu"
      className="inline-block mt-10 bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold transition-all duration-500 hover:bg-yellow-400 hover:scale-110"
    >
      Explore Menu
    </a>

    <div className="text-5xl mt-8">
      🍜 🍛 🥘 🍗
    </div>
  </section>

  {/* Typewriter Quote */}
  <section className="text-center py-8">
    <p className="typewriter text-2xl md:text-3xl text-yellow-400">
      Authentic Taste • Fresh Ingredients • Unforgettable Experience
    </p>
  </section>
  {/* Special Offer Banner */}
<section className="py-10 px-4">
  <h2 className="text-4xl font-bold text-center text-yellow-400 mb-6">
    🎉 Today's Special Offer
  </h2>

  <div className="flex justify-center">
    <img
      src="/biryani.jpg"
      alt="Special Offer"
      className="w-80 md:w-[450px] rounded-2xl shadow-2xl border-4 border-yellow-500"
    />
  </div>
</section>
  
  

  {/* Why Choose Us */}
  <section className="py-16 px-8 text-center">
    <h2 className="text-4xl font-bold mb-10 text-yellow-400">
      Why Choose Us?
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-white/10 backdrop-blur-md border border-yellow-500/30 p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/30">
        <h3 className="text-2xl font-bold">
          Authentic Taste
        </h3>

        <p className="mt-3 text-gray-300">
          Traditional Malaysian & Singapore recipes.
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-md border border-yellow-500/30 p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/30">
        <h3 className="text-2xl font-bold">
          Fresh Ingredients
        </h3>

        <p className="mt-3 text-gray-300">
          Prepared daily using quality ingredients.
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-md border border-yellow-500/30 p-6 rounded-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-500/30">
        <h3 className="text-2xl font-bold">
          Fast Service
        </h3>

        <p className="mt-3 text-gray-300">
          Quick takeaway and friendly service.
        </p>
      </div>

    </div>
  </section>


  {/* Restaurant Stats */}
  <section className="py-16 bg-black/20">
    <div className="grid grid-cols-3 gap-6 text-center">

      <div>
        <h3 className="text-4xl font-bold text-yellow-400">
          50+
        </h3>
        <p>Signature Dishes</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-yellow-400">
          1000+
        </h3>
        <p>Happy Customers</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold text-yellow-400">
          5★
        </h3>
        <p>Customer Rating</p>
      </div>

    </div>
  </section>

</div>
);
}

export default Home;

