function Events() {
  const events = [
    {
      number: "01",
      category: "Annual Celebration",
      title: "Christmas Celebration",
      icon: "✦",
      description:
        "Celebrate the birth of Jesus Christ with joyful worship, music, fellowship and a special Christmas gathering.",
      date: "December",
    },

    {
      number: "02",
      category: "Annual Celebration",
      title: "Easter Celebration",
      icon: "✝",
      description:
        "Celebrate the resurrection of Jesus Christ through worship, God's Word, fellowship and a joyful Easter service.",
      date: "Easter Sunday",
    },

    {
      number: "03",
      category: "Special Event",
      title: "New Year Celebration",
      icon: "★",
      description:
        "Begin the new year together in God's presence with thanksgiving, prayer, worship and hope for the year ahead.",
      date: "January 1",
    },

    {
      number: "04",
      category: "Kids Ministry",
      title: "VBS — Vacation Bible School",
      icon: "📖",
      description:
        "A special Bible-based program for children filled with God's Word, worship, activities, learning and joyful fellowship.",
      date: "Annual Event",
    },

    {
      number: "05",
      category: "Church Gathering",
      title: "Special Prayer Meetings",
      icon: "🙏",
      description:
        "Special gatherings dedicated to prayer, intercession and seeking God's guidance and blessings for individuals and families.",
      date: "Special Dates",
    },

    {
      number: "06",
      category: "Family Event",
      title: "Family Fellowship",
      icon: "♡",
      description:
        "A time for families and church members to come together, build relationships and enjoy meaningful fellowship.",
      date: "Special Dates",
    },
  ];

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-red-700/10 blur-3xl" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-700/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-[2px] w-12 bg-red-600" />

            <p className="text-xs font-bold uppercase tracking-[0.5em] text-red-500">
              Life Together
            </p>

            <span className="h-[2px] w-12 bg-red-600" />

          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Church
            <span className="text-red-600"> Events</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Celebrate, connect and grow together as a church family.
            Discover upcoming gatherings and special events at ELAG Church.
          </p>

        </div>

      </section>


      {/* ================= EVENTS ================= */}
      <section className="px-6 pb-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {events.map((event) => (

              <div
                key={event.number}
                className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.15)]"
              >

                {/* Number */}
                <span className="absolute right-5 top-2 text-7xl font-black text-white/[0.035]">
                  {event.number}
                </span>


                {/* Top Red Line */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-red-600 transition-all duration-500 group-hover:w-full" />


                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center bg-red-600 text-2xl">
                  {event.icon}
                </div>


                {/* Category */}
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                  {event.category}
                </p>


                {/* Title */}
                <h2 className="mt-3 text-2xl font-black">
                  {event.title}
                </h2>


                {/* Description */}
                <p className="mt-5 min-h-[110px] leading-7 text-gray-400">
                  {event.description}
                </p>


                {/* Date */}
                <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">

                  <span className="text-red-500">
                    ◷
                  </span>

                  <span className="text-sm font-semibold text-white">
                    {event.date}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= VBS HIGHLIGHT ================= */}
      <section className="border-t border-white/10 bg-[#080808] px-6 py-24">

        <div className="mx-auto max-w-6xl">

          <div className="grid items-center gap-12 md:grid-cols-2">

            {/* Left */}
            <div>

              <div className="mb-5 flex items-center gap-4">

                <span className="h-[2px] w-10 bg-red-600" />

                <p className="text-xs font-bold uppercase tracking-[0.4em] text-red-500">
                  For Our Little Ones
                </p>

              </div>

              <h2 className="text-4xl font-black md:text-5xl">
                Vacation Bible
                <span className="text-red-600"> School</span>
              </h2>

              <p className="mt-6 leading-8 text-gray-400">
                VBS is a special time for children to discover God's Word
                through Bible lessons, worship, activities, games,
                creativity and fellowship.
              </p>

              <p className="mt-4 leading-8 text-gray-400">
                Our goal is to help every child know God's love,
                grow in faith and enjoy learning about Jesus.
              </p>

              <button
                onClick={() => (window.location.href = "/contact")}
                className="mt-8 bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-red-700"
              >
                Learn More →
              </button>

            </div>


            {/* Right */}
            <div className="relative">

              <div className="border border-red-600/30 bg-black p-10">

                <div className="text-center">

                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-600 text-3xl">
                    📖
                  </div>

                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.35em] text-red-500">
                    VBS
                  </p>

                  <h3 className="mt-3 text-3xl font-black">
                    Vacation Bible School
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-gray-500">
                    Bible • Worship • Activities • Games • Fellowship
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="bg-red-600 px-6 py-20">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/80">
            Everyone Is Welcome
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Be Part Of Our Next Event
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
            Come together with us as we worship, celebrate,
            learn and grow as one church family.
          </p>

          <button
            onClick={() => (window.location.href = "/contact")}
            className="mt-8 bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            Contact ELAG Church →
          </button>

        </div>

      </section>

    </main>
  );
}

export default Events;