import { useState } from "react";

function Sermons() {
  const [activeCategory, setActiveCategory] = useState("All");

  const sermons = [
    {
      number: "01",
      category: "Faith",
      title: "Faith That Moves Mountains",
      speaker: "ELAG Church",
      date: "Sunday Service",
      duration: "42 min",
      icon: "▶",
    },
    {
      number: "02",
      category: "Prayer",
      title: "The Power of Prayer",
      speaker: "ELAG Church",
      date: "Prayer Service",
      duration: "38 min",
      icon: "🙏",
    },
    {
      number: "03",
      category: "Youth",
      title: "Created With Purpose",
      speaker: "Youth Ministry",
      date: "Youth Meeting",
      duration: "35 min",
      icon: "★",
    },
    {
      number: "04",
      category: "Family",
      title: "Building A Godly Family",
      speaker: "ELAG Church",
      date: "Family Service",
      duration: "45 min",
      icon: "♡",
    },
    {
      number: "05",
      category: "Hope",
      title: "Hope In The Storm",
      speaker: "ELAG Church",
      date: "Sunday Service",
      duration: "40 min",
      icon: "✦",
    },
    {
      number: "06",
      category: "Faith",
      title: "Walking By Faith",
      speaker: "ELAG Church",
      date: "Sunday Service",
      duration: "43 min",
      icon: "✝",
    },
  ];

  const categories = ["All", "Faith", "Prayer", "Youth", "Family", "Hope"];

  const filteredSermons =
    activeCategory === "All"
      ? sermons
      : sermons.filter((sermon) => sermon.category === activeCategory);

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-red-700/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-[2px] w-12 bg-red-600" />

            <p className="text-xs font-bold uppercase tracking-[0.5em] text-red-500">
              Watch • Listen • Grow
            </p>

            <span className="h-[2px] w-12 bg-red-600" />

          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Messages That
            <span className="text-red-600"> Inspire</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Discover messages from ELAG Church and be encouraged,
            strengthened and transformed through God's Word.
          </p>

        </div>

      </section>


      {/* ================= FEATURED SERMON ================= */}
      <section className="px-6 pb-24">

        <div className="mx-auto max-w-7xl">

          <div className="relative overflow-hidden border border-red-600/30 bg-[#090909]">

            {/* Background number */}
            <div className="pointer-events-none absolute -right-5 -top-10 text-[180px] font-black text-white/[0.02]">
              01
            </div>

            <div className="grid md:grid-cols-2">

              {/* Video Placeholder */}
              <div className="relative flex min-h-[350px] items-center justify-center bg-[#111111]">

                <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-black" />

                <button
                  className="relative flex h-24 w-24 items-center justify-center rounded-full bg-red-600 text-3xl text-white shadow-[0_0_50px_rgba(220,0,0,0.35)] transition hover:scale-110 hover:bg-red-700"
                >
                  ▶
                </button>

                <div className="absolute bottom-6 left-6">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                    Featured Message
                  </p>

                </div>

              </div>


              {/* Content */}
              <div className="flex flex-col justify-center p-9 md:p-14">

                <p className="text-xs font-bold uppercase tracking-[0.35em] text-red-500">
                  Featured Sermon
                </p>

                <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
                  Faith That
                  <span className="text-red-600"> Moves Mountains</span>
                </h2>

                <p className="mt-6 leading-8 text-gray-400">
                  A powerful message about trusting God even when
                  circumstances seem impossible. Be encouraged to
                  walk forward in faith.
                </p>

                <div className="mt-7 flex flex-wrap gap-4 text-sm text-gray-500">

                  <span>ELAG Church</span>

                  <span className="text-red-600">•</span>

                  <span>Sunday Service</span>

                  <span className="text-red-600">•</span>

                  <span>42 min</span>

                </div>

                <div className="mt-9 flex flex-wrap gap-4">

                  <button className="bg-red-600 px-7 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-red-700">
                    ▶ Watch Sermon
                  </button>

                  <button className="border border-white/20 px-7 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:border-red-600 hover:text-red-500">
                    ♫ Listen
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CATEGORY FILTER ================= */}
      <section className="border-y border-white/10 bg-[#070707] px-6 py-8">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3">

          {categories.map((category) => (

            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition ${
                activeCategory === category
                  ? "bg-red-600 text-white"
                  : "border border-white/10 text-gray-400 hover:border-red-600 hover:text-white"
              }`}
            >
              {category}
            </button>

          ))}

        </div>

      </section>


      {/* ================= SERMON LIBRARY ================= */}
      <section className="px-6 py-28">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.4em] text-red-500">
                Sermon Library
              </p>

              <h2 className="mt-3 text-4xl font-black md:text-5xl">
                Explore Messages
              </h2>

            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              Find messages that speak to your heart and help you
              grow deeper in your relationship with God.
            </p>

          </div>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {filteredSermons.map((sermon) => (

              <article
                key={sermon.number}
                className="group relative overflow-hidden border border-white/10 bg-[#090909] transition-all duration-500 hover:-translate-y-2 hover:border-red-600"
              >

                {/* Thumbnail */}
                <div className="relative flex h-52 items-center justify-center bg-[#111111]">

                  <span className="absolute right-4 top-2 text-7xl font-black text-white/[0.03]">
                    {sermon.number}
                  </span>

                  <button className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-xl transition group-hover:scale-110">
                    ▶
                  </button>

                  <span className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 text-xs font-bold text-white">
                    {sermon.duration}
                  </span>

                </div>


                {/* Content */}
                <div className="p-7">

                  <div className="flex items-center justify-between">

                    <span className="text-xs font-bold uppercase tracking-widest text-red-500">
                      {sermon.category}
                    </span>

                    <span className="text-xl text-gray-600">
                      {sermon.icon}
                    </span>

                  </div>

                  <h3 className="mt-4 text-2xl font-black">
                    {sermon.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-500">
                    {sermon.speaker}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">

                    <div className="flex items-center justify-between">

                      <span className="text-xs uppercase tracking-wider text-gray-600">
                        {sermon.date}
                      </span>

                      <button className="text-xs font-bold uppercase tracking-widest text-red-500 transition hover:text-white">
                        Watch →
                      </button>

                    </div>

                  </div>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* ================= SCRIPTURE CTA ================= */}
      <section className="relative overflow-hidden border-t border-white/10 bg-red-600 px-6 py-24">

        <div className="absolute right-0 top-0 text-[200px] font-black text-black/10">
          ✝
        </div>

        <div className="relative mx-auto max-w-4xl text-center">

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/80">
            God's Word
          </p>

          <blockquote className="mt-6 text-3xl font-black leading-tight md:text-5xl">
            “Your word is a lamp for my feet,
            a light on my path.”
          </blockquote>

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-white/70">
            Psalm 119:105
          </p>

        </div>

      </section>

    </main>
  );
}

export default Sermons;