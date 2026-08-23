function Home() {
  return (
    <main>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-96px)] items-center overflow-hidden bg-black"
      >

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/src/assets/images/church-hero.jpg')",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Red Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-red-950/30" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32">

          <div className="max-w-4xl">

            {/* Small Heading */}
            <div className="mb-7 flex items-center gap-4">

              <span className="h-[2px] w-12 bg-red-600" />

              <p className="text-sm font-semibold uppercase tracking-[0.45em] text-red-500">
                Assemblies of God
              </p>

            </div>

            {/* Main Heading */}
            <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">

              Welcome to

              <span className="mt-2 block text-red-600">
                ELAG Church
              </span>

            </h1>

            {/* Description */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200 md:text-xl">
              A place of faith, fellowship, prayer and God's love.
              Come worship with us and experience the transforming
              presence of God.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <a
                href="#sermons"
                className="group flex items-center justify-center gap-3 bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-red-700"
              >
                Watch Sermons
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#prayer"
                className="group flex items-center justify-center gap-3 border border-white/50 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm transition duration-300 hover:border-red-600 hover:bg-red-600"
              >
                Prayer Request
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-gray-400 md:flex">

          <span>Scroll</span>

          <div className="h-10 w-[1px] bg-red-600" />

        </div>

      </section>


      {/* ================= PROMISE VERSE ================= */}
      <section className="bg-red-700 px-6 py-16 text-center text-white">

        <div className="mx-auto max-w-4xl">

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-red-200">
            2026 Promise Verse
          </p>

          <h2 className="mt-5 text-2xl font-semibold leading-relaxed md:text-4xl">
            "எழும்பிப் பிரகாசி, உன் ஒளி வந்து,
            கர்த்தருடைய மகிமை உன் மேல் உதித்தது."
          </h2>

          <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-red-100">
            Isaiah 60:1
          </p>

        </div>

      </section>


      {/* ================= WELCOME ================= */}
      <section
        id="about"
        className="bg-white px-6 py-24 text-black"
      >

        <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2 md:items-center">

          <div>

            <div className="mb-5 flex items-center gap-4">

              <span className="h-[2px] w-10 bg-red-600" />

              <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-600">
                Welcome
              </p>

            </div>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              A Church Built on
              <span className="block text-red-600">
                Faith & Love
              </span>
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Niththiya Vaarthai A.G. Church is a place where
              people come together to worship God, grow in faith,
              serve one another and share His love with the community.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block bg-black px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
            >
              Discover Our Church →
            </a>

          </div>

          <div className="relative">

            <div className="aspect-[4/3] overflow-hidden bg-gray-200">
              <img
                src="/src/assets/images/church-hero.jpg"
                alt="ELAG Church"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-6 hidden bg-red-600 px-8 py-6 text-white md:block">
              <p className="text-3xl font-black">24/7</p>
              <p className="text-xs font-semibold uppercase tracking-widest">
                Prayer Support
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}
      {/* ================= SERVICES ================= */}
<div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

  {/* 01 — EARLY MORNING PRAYER */}
  <div className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.03]">
      01
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Daily
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Early Morning Prayer
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 text-xl text-red-500">
        ✦
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Prayer Time
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          5:00 AM – 6:00 AM
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        Begin your day in the presence of God through prayer and fellowship.
      </p>
    </div>

  </div>


  {/* 02 — EVENING PRAYER */}
  <div className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.03]">
      02
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Evening
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Evening Prayer
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 text-xl text-red-500">
        ✦
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Prayer Time
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          7:00 PM – 8:00 PM
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        Join us in the evening for prayer, worship and God's presence.
      </p>
    </div>

  </div>


  {/* 03 — SATURDAY FASTING PRAYER */}
  <div className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.03]">
      03
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Saturday
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Fasting Prayer
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 text-xl text-red-500">
        ✦
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Prayer Time
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          8:00 AM – 10:00 AM
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        A dedicated time of fasting, prayer and seeking God's direction.
      </p>
    </div>

  </div>


  {/* 04 — WOMEN'S PRAYER */}
  <div className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.03]">
      04
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Monday
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Women's Prayer
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 text-xl text-red-500">
        ♡
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Women's Fellowship
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          Monday
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        A special time for women to come together in prayer and fellowship.
      </p>
    </div>

  </div>


  {/* 05 — CARE CELL PRAYER */}
  <div className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-white/[0.03]">
      05
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Wednesday
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Care Cell Prayer
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 text-xl text-red-500">
        ✦
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Care Cell
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          Wednesday
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        Connecting together in prayer, encouragement and caring for one another.
      </p>
    </div>

  </div>


  {/* 06 — YOUTH MEETING */}
  <div className="group relative overflow-hidden border border-red-600/40 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.2)]">

    <span className="absolute right-6 top-3 text-7xl font-black text-red-600/[0.05]">
      06
    </span>

    <div className="h-1 w-12 bg-red-600 transition-all duration-500 group-hover:w-24" />

    <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
      Sunday
    </p>

    <h3 className="mt-3 text-2xl font-black text-white">
      Youth Meeting
    </h3>

    <div className="mt-7 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-xl text-white">
        ★
      </div>

      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500">
          Youth Fellowship
        </p>

        <p className="mt-1 text-lg font-bold text-white">
          Sunday
        </p>
      </div>
    </div>

    <div className="mt-8 border-t border-white/10 pt-5">
      <p className="text-sm leading-6 text-gray-500">
        A vibrant gathering for young people to grow in faith, friendship and purpose.
      </p>
    </div>

  </div>

</div>

      {/* ================= PRAYER ================= */}
      <section
        id="prayer"
        className="bg-red-700 px-6 py-24 text-center text-white"
      >

        <div className="mx-auto max-w-4xl">

          <p className="text-sm font-bold uppercase tracking-[0.35em] text-red-200">
            Need Prayer?
          </p>

          <h2 className="mt-5 text-4xl font-black md:text-6xl">
            We Are Here to Pray With You
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-red-100">
            Whatever you are going through, you don't have to
            face it alone. Share your prayer request with us.
          </p>

          <a
            href="#contact"
            className="mt-9 inline-block bg-black px-9 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            Send Prayer Request →
          </a>

        </div>

      </section>

    </main>
  );
}

export default Home;