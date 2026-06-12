function Contact() {
return (
<section
id="contact"
className="bg-red-900 text-white py-16 px-6 text-center"
style={{ fontFamily: "Times New Roman, serif" }}
> <h2 className="text-6xl font-bold text-yellow-400 mb-10">
Contact Us </h2>


  <div className="max-w-4xl mx-auto space-y-6 text-2xl">

    <p>
      📍 Anna Nagar Near Golcha Complex,
      HIG Colony 2nd Street, Madurai
    </p>

    <p className="text-yellow-400 font-bold">
      📞 +91 6382142342
    </p>

    <p className="text-yellow-400 font-bold">
      📞 +91 7639338823
    </p>

    <p>
      📸 Instagram:
      <a
        href="https://www.instagram.com/take__away001/"
        target="_blank"
        rel="noreferrer"
        className="text-pink-400 hover:text-pink-300 ml-2 font-bold"
      >
        @take__away001
      </a>
    </p>

    {/* Buttons */}
    <div className="flex flex-wrap justify-center gap-6 mt-10">

      <a
        href="https://wa.me/916382142342"
        target="_blank"
        rel="noreferrer"
        className="
          bg-green-500
          hover:bg-green-600
          text-white
          px-8
          py-4
          rounded-xl
          font-bold
          transition
          duration-300
        "
      >
        Order on WhatsApp 💬
      </a>

      <a
        href="https://www.instagram.com/take__away001/"
        target="_blank"
        rel="noreferrer"
        className="
          bg-pink-600
          hover:bg-pink-700
          text-white
          px-8
          py-4
          rounded-xl
          font-bold
          transition
          duration-300
        "
      >
        📸 Instagram
      </a>

      <a
        href="https://maps.app.goo.gl/hAw9ho6qdeNpf5Xf8"
        target="_blank"
        rel="noreferrer"
        className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          px-8
          py-4
          rounded-xl
          font-bold
          transition
          duration-300
        "
      >
        📍 Open in Google Maps
      </a>

    </div>

    <div className="mt-12">
      <p className="text-3xl">
        ⏰ Open Daily
      </p>

      <p className="text-2xl mt-2">
        10:00 AM – 11:00 PM
      </p>
    </div>

  </div>
</section>


);
}

export default Contact;
