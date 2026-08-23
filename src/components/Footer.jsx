function Footer() {
  return (
    <footer className="bg-black text-white">

      {/* ================= PRAYER BANNER ================= */}
      <section className="border-t border-red-900 bg-red-700 px-6 py-8 text-center">

        <h2 className="text-xl font-semibold md:text-3xl">
          Need Prayer Help?
          <span className="font-bold">
            {" "}Call our Prayer Team at 99760 48010
          </span>
        </h2>

        <p className="mt-2 text-sm text-red-100">
          We are here to pray with you and stand with you.
        </p>

      </section>


      {/* ================= MAIN FOOTER ================= */}
      <section className="px-6 py-16">

        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">


          {/* ================= CHURCH BRAND ================= */}
          <div>

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-red-600 bg-white p-1">

                <img
                  src="/src/assets/images/church-logo.jpeg"
                  alt="ELAG Church"
                  className="h-full w-full rounded-full object-cover"
                />

              </div>

              <div>

                <h3 className="text-2xl font-black">
                  ELAG
                  <span className="text-red-600">
                    {" "}CHURCH
                  </span>
                </h3>

                <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
                  Assemblies of God
                </p>

              </div>

            </div>


            <p className="mt-7 max-w-sm leading-7 text-gray-400">
              A place of faith, prayer, fellowship and God's love.
              Come and worship with us and experience the presence
              of God.
            </p>


            <div className="mt-7">

              <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-500">
                Follow Us
              </p>


              <div className="mt-4 flex gap-3">

                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-sm font-bold transition hover:border-red-600 hover:bg-red-600"
                >
                  f
                </a>

                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-sm font-bold transition hover:border-red-600 hover:bg-red-600"
                >
                  ▶
                </a>

                <a
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-sm font-bold transition hover:border-red-600 hover:bg-red-600"
                >
                  ◎
                </a>

              </div>

            </div>

          </div>


          {/* ================= QUICK LINKS ================= */}
          <div>

            <h3 className="relative inline-block text-xl font-bold">
              Quick Links

              <span className="absolute -bottom-3 left-0 h-[2px] w-10 bg-red-600" />
            </h3>


            <ul className="mt-8 space-y-4 text-gray-400">

              <li>
                <a
                  href="/"
                  className="transition hover:text-red-500"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="transition hover:text-red-500"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#ministries"
                  className="transition hover:text-red-500"
                >
                  Ministries
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="transition hover:text-red-500"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#events"
                  className="transition hover:text-red-500"
                >
                  Events
                </a>
              </li>

              <li>
                <a
                  href="#sermons"
                  className="transition hover:text-red-500"
                >
                  Sermons
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:text-red-500"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>


          {/* ================= CHURCH INFORMATION ================= */}
          <div>

            <h3 className="relative inline-block text-xl font-bold">
              Church Information

              <span className="absolute -bottom-3 left-0 h-[2px] w-10 bg-red-600" />
            </h3>


            <ul className="mt-8 space-y-5 text-gray-400">

              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-red-500">
                  Location
                </span>

                <span className="mt-1 block">
                  Karamanaikuppam
                </span>
              </li>


              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-red-500">
                  Phone
                </span>

                <span className="mt-1 block">
                  99760 48010
                </span>
              </li>


              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-red-500">
                  Prayer Support
                </span>

                <span className="mt-1 block">
                  Available 24/7
                </span>
              </li>


              <li>
                <span className="block text-xs font-bold uppercase tracking-wider text-red-500">
                  Church
                </span>

                <span className="mt-1 block">
                  Assemblies of God
                </span>
              </li>

            </ul>

          </div>


          {/* ================= CONTACT ================= */}
          <div>

            <h3 className="relative inline-block text-xl font-bold">
              Visit Us

              <span className="absolute -bottom-3 left-0 h-[2px] w-10 bg-red-600" />
            </h3>


            <div className="mt-8 space-y-6 text-gray-400">

              <div className="flex gap-4">

                <span className="text-xl text-red-600">
                  📍
                </span>

                <p className="leading-7">
                  Karamanaikuppam
                </p>

              </div>


              <div className="flex gap-4">

                <span className="text-xl text-red-600">
                  ☎
                </span>

                <p>
                  99760 48010
                </p>

              </div>


              <div className="flex gap-4">

                <span className="text-xl text-red-600">
                  ✉
                </span>

                <p>
                  Prayer Support
                </p>

              </div>


              <a
                href="#contact"
                className="inline-block bg-red-600 px-7 py-3 text-sm font-bold uppercase tracking-wider transition hover:bg-white hover:text-black"
              >
                Contact Us →
              </a>

            </div>

          </div>

        </div>

      </section>


      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-gray-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-gray-500 md:flex-row">

          <p>
            © 2026
            <span className="font-semibold text-white">
              {" "}ELAG Church
            </span>
            . All Rights Reserved.
          </p>

          <p>
            Assemblies of God
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;