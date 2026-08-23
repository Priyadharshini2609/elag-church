function Prayer() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-red-700/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-[2px] w-12 bg-red-600" />

            <p className="text-xs font-bold uppercase tracking-[0.5em] text-red-500">
              We Are Here To Pray With You
            </p>

            <span className="h-[2px] w-12 bg-red-600" />
          </div>

          <h1 className="text-5xl font-black md:text-7xl">
            Prayer
            <span className="text-red-600"> Request</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl leading-8 text-gray-400">
            Whatever you are going through, you don't have to face it alone.
            Share your prayer request with us and our prayer team will
            stand with you in prayer.
          </p>

        </div>
      </section>


      {/* FORM */}
      <section className="border-t border-white/10 bg-[#070707] px-6 py-24">

        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">

          {/* LEFT */}
          <div className="flex flex-col justify-center">

            <div className="flex h-20 w-20 items-center justify-center bg-red-600 text-3xl">
              🙏
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.4em] text-red-500">
              Prayer Changes Things
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              You Can
              <span className="text-red-600"> Pray With Us</span>
            </h2>

            <p className="mt-6 leading-8 text-gray-400">
              Whether you are praying for yourself, your family,
              your health, your future or a difficult situation,
              we would be honoured to pray alongside you.
            </p>

            <div className="mt-10 border-l-2 border-red-600 pl-6">
              <p className="text-lg font-semibold italic text-gray-300">
                "Call to me and I will answer you."
              </p>

              <p className="mt-3 text-xs font-bold uppercase tracking-widest text-red-500">
                Jeremiah 33:3
              </p>
            </div>

          </div>


          {/* FORM */}
          <div className="border border-white/10 bg-black p-8 md:p-10">

            <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">
              Submit Your Request
            </p>

            <h3 className="mt-3 text-3xl font-black">
              How Can We Pray For You?
            </h3>

            <form
              className="mt-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Your prayer request has been received. We will pray for you.");
              }}
            >

              {/* NAME */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Your name"
                  className="w-full border border-white/10 bg-[#080808] px-5 py-4 text-white outline-none placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* PHONE */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Phone Number
                </label>

                <input
                  type="tel"
                  placeholder="Your phone number"
                  className="w-full border border-white/10 bg-[#080808] px-5 py-4 text-white outline-none placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* PRAYER REQUEST */}
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                  Prayer Request
                </label>

                <textarea
                  rows="6"
                  required
                  placeholder="Please share your prayer request..."
                  className="w-full resize-none border border-white/10 bg-[#080808] px-5 py-4 text-white outline-none placeholder:text-gray-700 focus:border-red-600"
                />
              </div>


              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700"
              >
                🙏 Submit Prayer Request
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* BOTTOM CTA */}
      <section className="bg-red-600 px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <h2 className="text-4xl font-black md:text-5xl">
            Need Immediate Prayer?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/80">
            You can also reach our prayer support team directly.
          </p>

          <a
            href="tel:9976048010"
            className="mt-8 inline-block bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
          >
            Call Prayer Support →
          </a>

        </div>

      </section>

    </main>
  );
}

export default Prayer;