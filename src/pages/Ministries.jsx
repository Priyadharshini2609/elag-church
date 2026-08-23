function Ministries() {
  return (
    <main>

      <section
        id="ministries"
        className="relative overflow-hidden bg-white px-6 py-28 md:py-36"
      >

        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-red-50 blur-3xl" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-red-50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* HEADER */}
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-5 flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 bg-red-600" />

              <p className="text-xs font-bold uppercase tracking-[0.45em] text-red-600">
                Serve • Grow • Connect
              </p>

              <span className="h-[1px] w-12 bg-red-600" />
            </div>

            <h1 className="text-4xl font-black tracking-tight text-black md:text-6xl">
              Our
              <span className="text-red-600"> Ministries</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
              There is a place for everyone at ELAG Church.
              Discover a ministry where you can grow in faith,
              build meaningful relationships and serve God's purpose.
            </p>

          </div>


          {/* MINISTRIES */}
          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {/* Prayer */}
            <MinistryCard
              number="01"
              icon="🙏"
              title="Prayer Ministry"
              description="A community committed to seeking God through prayer, intercession and spiritual fellowship."
            />

            {/* Women */}
            <MinistryCard
              number="02"
              icon="♡"
              title="Women's Ministry"
              description="Encouraging women to grow in faith, prayer, fellowship and their God-given purpose."
            />

            {/* Youth */}
            <MinistryCard
              number="03"
              icon="★"
              title="Youth Ministry"
              description="Helping young people discover their identity in Christ, build strong faith and live with purpose."
            />

            {/* Care Cell */}
            <MinistryCard
              number="04"
              icon="♡"
              title="Family & Care Cell"
              description="Small communities where people connect, pray together, encourage one another and care for each other."
            />

            {/* Worship */}
            <MinistryCard
              number="05"
              icon="♪"
              title="Worship Ministry"
              description="Using music and worship to create an atmosphere where people can encounter and glorify God."
            />

            {/* Outreach */}
            <MinistryCard
              number="06"
              icon="🌍"
              title="Outreach & Mission"
              description="Sharing the Gospel, serving our community and reaching people with the love of Christ."
            />

          </div>


          {/* BOTTOM */}
          <div className="mt-20 text-center">

            <div className="mx-auto h-[2px] w-16 bg-red-600" />

            <p className="mt-6 text-sm font-medium text-gray-500">
              Find your place. Build your faith. Serve with purpose.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}


/* ================= CARD ================= */

function MinistryCard({ number, icon, title, description }) {

  return (
    <div className="group relative overflow-hidden bg-black p-9 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

      <span className="absolute right-5 top-2 text-7xl font-black text-white/[0.04]">
        {number}
      </span>

      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white">
        {icon}
      </div>

      <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
        Ministry
      </p>

      <h2 className="mt-3 text-2xl font-black text-white">
        {title}
      </h2>

      <p className="mt-5 leading-7 text-gray-400">
        {description}
      </p>

      <div className="mt-8 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-red-500">
        <span className="h-[2px] w-8 bg-red-600 transition-all duration-500 group-hover:w-14" />
        Serve Together
      </div>

    </div>
  );
}

export default Ministries;