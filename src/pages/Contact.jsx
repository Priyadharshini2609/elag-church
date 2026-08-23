function Contact() {
  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-red-700/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-[2px] w-12 bg-red-600" />

            <p className="text-xs font-bold uppercase tracking-[0.5em] text-red-500">
              We'd Love To Hear From You
            </p>

            <span className="h-[2px] w-12 bg-red-600" />

          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Let's
            <span className="text-red-600"> Connect</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Have a question, need prayer or want to know more about
            ELAG Church? We would love to connect with you.
          </p>

        </div>

      </section>


      {/* ================= CONTACT INFO ================= */}
      <section className="px-6 pb-28">

        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">

          {/* PHONE */}
          <a
            href="tel:9976048010"
            className="group border border-white/10 bg-[#090909] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600"
          >

            <div className="flex h-14 w-14 items-center justify-center bg-red-600 text-2xl">
              ☎
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
              Call Us
            </p>

            <h2 className="mt-3 text-2xl font-black">
              99760 48010
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              We're happy to help you.
            </p>

          </a>


          {/* PRAYER */}
          <a
            href="tel:9976048010"
            className="group border border-white/10 bg-[#090909] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600"
          >

            <div className="flex h-14 w-14 items-center justify-center bg-red-600 text-2xl">
              🙏
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
              Prayer Support
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Need Prayer?
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Share your prayer request with us.
            </p>

          </a>


          {/* LOCATION */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Karamanaikuppam"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-white/10 bg-[#090909] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600"
          >

            <div className="flex h-14 w-14 items-center justify-center bg-red-600 text-2xl">
              📍
            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
              Visit Us
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Karamanaikuppam
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Get directions to ELAG Church.
            </p>

          </a>

        </div>

      </section>


      {/* ================= FORM + LOCATION ================= */}
      <section className="border-t border-white/10 bg-[#070707] px-6 py-28">

        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">

          {/* ================= FORM ================= */}
          <div>

            <p className="text-xs font-bold uppercase tracking-[0.4em] text-red-500">
              Send A Message
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              How Can We
              <span className="text-red-600"> Help?</span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-gray-500">
              Whether you have a question, need prayer or simply want
              to connect with our church family, send us a message.
            </p>


            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! We will get back to you soon.");
              }}
              className="mt-10 space-y-5"
            >

              {/* NAME */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full border border-white/10 bg-black px-5 py-4 text-white outline-none transition placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* PHONE */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  required
                  className="w-full border border-white/10 bg-black px-5 py-4 text-white outline-none transition placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-white/10 bg-black px-5 py-4 text-white outline-none transition placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* MESSAGE */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="How can we help you?"
                  required
                  className="w-full resize-none border border-white/10 bg-black px-5 py-4 text-white outline-none transition placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700"
              >
                Send Message →
              </button>

            </form>

          </div>


          {/* ================= LOCATION ================= */}
          <div>

            <p className="text-xs font-bold uppercase tracking-[0.4em] text-red-500">
              Find Us
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Visit
              <span className="text-red-600"> ELAG</span>
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              We would love to welcome you and your family.
              Come worship with us and experience the joy of
              being part of our church family.
            </p>


            {/* MAP PLACEHOLDER */}
            <div className="mt-10 overflow-hidden border border-white/10 bg-[#111111]">

              <div className="flex min-h-[350px] flex-col items-center justify-center px-8 text-center">

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-3xl">
                  📍
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                  ELAG Church
                </p>

                <h3 className="mt-3 text-2xl font-black">
                  Karamanaikuppam
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
                  Click below to find the church location
                  and get directions.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Karamanaikuppam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 bg-red-600 px-7 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-red-700"
                >
                  Get Directions →
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PRAYER CTA ================= */}
      <section className="bg-red-600 px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-black text-2xl">
            🙏
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.4em] text-white/80">
            Prayer Support
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            You Don't Have To Pray Alone
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
            If you have a prayer request, our team would be honoured
            to stand with you in prayer.
          </p>

          <a
            href="tel:9976048010"
            className="mt-8 inline-block bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
          >
            Request Prayer →
          </a>

        </div>

      </section>

    </main>
  );
}

export default Contact;