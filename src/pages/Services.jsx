function Services() {
  const services = [
    {
      number: "01",
      title: "Sunday Worship",
      subtitle: "Worship • Word • Fellowship",
      icon: "✝",
      description:
        "Come together as a church family to worship God, hear His Word and experience meaningful fellowship.",
      time: "Sunday",
    },
    {
      number: "02",
      title: "Early Morning Prayer",
      subtitle: "Start Your Day With God",
      icon: "🙏",
      description:
        "Begin the day in God's presence through prayer, thanksgiving and spiritual encouragement.",
      time: "5:00 AM – 6:00 AM",
    },
    {
      number: "03",
      title: "Evening Prayer",
      subtitle: "Seek God Together",
      icon: "🕊️",
      description:
        "A dedicated time to come together in prayer, intercession and worship.",
      time: "7:00 PM – 8:00 PM",
    },
    {
      number: "04",
      title: "Fasting Prayer",
      subtitle: "Prayer • Fasting • Faith",
      icon: "🔥",
      description:
        "A special time of prayer and fasting as we seek God's direction and strengthen our faith.",
      time: "Saturday • 8:00 AM – 10:00 AM",
    },
    {
      number: "05",
      title: "Women's Prayer",
      subtitle: "Women • Prayer • Fellowship",
      icon: "♡",
      description:
        "A special gathering for women to pray together, encourage one another and grow in faith.",
      time: "Monday",
    },
    {
      number: "06",
      title: "Care Cell Prayer",
      subtitle: "Connect • Pray • Care",
      icon: "🤝",
      description:
        "Small-group fellowship where families and members connect, pray together and care for one another.",
      time: "Wednesday",
    },
    {
      number: "07",
      title: "Youth Meeting",
      subtitle: "Faith • Friendship • Purpose",
      icon: "★",
      description:
        "A vibrant gathering helping young people grow in Christ, build strong friendships and discover their purpose.",
      time: "Sunday",
    },
  ];

  return (
    <main className="bg-black text-white">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-6 py-28 md:py-36">

        {/* Background glow */}
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-700/10 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-red-700/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">
            <span className="h-[2px] w-12 bg-red-600" />

            <p className="text-xs font-bold uppercase tracking-[0.5em] text-red-500">
              Worship With Us
            </p>

            <span className="h-[2px] w-12 bg-red-600" />
          </div>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            Our
            <span className="text-red-600"> Services</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Join us as we worship, pray, grow in faith and build
            meaningful fellowship together as one church family.
          </p>

        </div>
      </section>


      {/* ================= SERVICE CARDS ================= */}
      <section className="px-6 pb-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (
              <div
                key={service.number}
                className="group relative overflow-hidden border border-white/10 bg-[#080808] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-red-600 hover:shadow-[0_20px_60px_rgba(220,0,0,0.12)]"
              >

                {/* Number */}
                <div className="absolute right-5 top-2 text-7xl font-black text-white/[0.035]">
                  {service.number}
                </div>

                {/* Red top line */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-red-600 transition-all duration-500 group-hover:w-full" />

                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center bg-red-600 text-2xl">
                  {service.icon}
                </div>

                {/* Content */}
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
                  {service.subtitle}
                </p>

                <h2 className="mt-3 text-2xl font-black">
                  {service.title}
                </h2>

                <p className="mt-5 min-h-[90px] leading-7 text-gray-400">
                  {service.description}
                </p>

                {/* Time */}
                <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="text-red-500">◷</span>

                  <span className="text-sm font-semibold text-white">
                    {service.time}
                  </span>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>


      {/* ================= CTA ================= */}
      <section className="border-t border-white/10 bg-red-600 px-6 py-20">

        <div className="mx-auto max-w-5xl text-center">

          <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/80">
            You Are Welcome
          </p>

          <h2 className="mt-4 text-4xl font-black md:text-5xl">
            Come Worship With Us
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/80">
            Whether you are joining us for the first time or are already
            part of our church family, there is always a place for you at
            ELAG Church.
          </p>

          <button
            onClick={() => (window.location.href = "/contact")}
            className="mt-8 bg-black px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-black"
          >
            Contact Us →
          </button>

        </div>

      </section>

    </main>
  );
}

export default Services;