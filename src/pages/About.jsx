function About() {
return (
<div
id="about"
className="min-h-screen bg-red-950 text-white py-16 px-8"
style={{ fontFamily: "Times New Roman, serif" }}
> <h1 className="text-5xl font-bold text-center text-yellow-400">
About Us </h1>

  <p className="text-center text-xl text-gray-300 mt-8 max-w-4xl mx-auto leading-8">
    Take Away Restaurant brings the authentic taste of
    Malaysia and Singapore to Madurai. We are dedicated
    to providing our customers with delicious meals,
    exceptional service, and a memorable dining
    experience. Every dish is prepared using fresh
    ingredients and traditional recipes to ensure the
    highest quality and authentic flavor.
  </p>

  <section className="mt-20">
    <h2 className="text-4xl font-bold text-center text-yellow-400">
      Customer Reviews
    </h2>

    <div className="grid md:grid-cols-3 gap-6 mt-10">
      <div className="bg-red-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300">
        <p className="text-2xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Amazing food and excellent service. Highly
          recommended!
        </p>
      </div>

      <div className="bg-red-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300">
        <p className="text-2xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Best Malaysian dishes in Madurai. Loved the
          taste and quality.
        </p>
      </div>

      <div className="bg-red-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300">
        <p className="text-2xl">⭐⭐⭐⭐⭐</p>
        <p className="mt-4">
          Great ambience, fresh food, and friendly
          staff.
        </p>
      </div>
    </div>
  </section>
</div>

);
}

export default About;
