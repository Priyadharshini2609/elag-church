import churchHero from "../assets/images/church-hero.jpg";
import pastorImage from "../assets/images/pastor.jpg";

function About() {
  return (
    <main className="bg-white text-black">

      {/* ================= ABOUT HERO ================= */}
      <section className="relative overflow-hidden bg-black py-24 md:py-32">

        <div className="absolute right-0 top-0 h-full w-1/3 bg-red-700/10" />

        <div className="relative mx-auto max-w-7xl px-6">

          <div className="max-w-4xl">

            <div className="mb-6 flex items-center gap-4">
              <span className="h-[2px] w-12 bg-red-600" />

              <p className="text-sm font-bold uppercase tracking-[0.4em] text-red-500">
                Get To Know Us
              </p>
            </div>

            <h1 className="text-5xl font-black text-white md:text-7xl">
              About
              <span className="text-red-600"> ELAG Church</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-300">
              A church family committed to faith, prayer, worship,
              fellowship and sharing the love of Jesus Christ.
            </p>

          </div>

        </div>

      </section>


      {/* ================= OUR CHURCH ================= */}
      <section className="px-6 py-24 md:py-32">

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

          {/* LEFT CONTENT */}
          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-[2px] w-10 bg-red-600" />

              <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-600">
                Our Church
              </p>

            </div>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              A Church Built on
              <span className="block text-red-600">
                Faith & Love
              </span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Niththiya Vaarthai A.G. Church is a place where
              people come together to worship God, grow in faith,
              serve one another and share His love with the community.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              We believe the church is more than a building.
              It is a family where people can worship God,
              receive prayer, grow spiritually and serve others.
            </p>

            <p className="mt-5 leading-8 text-gray-600">
              Our desire is to see individuals and families
              experience God's presence and discover His purpose
              for their lives.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block bg-black px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-red-600"
            >
              Contact Us →
            </a>

          </div>


          {/* RIGHT IMAGE */}
          <div className="relative">

            <div className="overflow-hidden">

              <img
                src={churchHero}
                alt="ELAG Church"
                className="h-[450px] w-full object-cover"
              />

            </div>

            <div className="absolute -bottom-6 -left-6 bg-red-600 px-8 py-6 text-white">

              <p className="text-3xl font-black">
                24/7
              </p>

              <p className="text-xs font-bold uppercase tracking-widest">
                Prayer Support
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PASTOR ================= */}
      <section className="bg-gray-100 px-6 py-24 md:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <p className="text-sm font-bold uppercase tracking-[0.35em] text-red-600">
              Church Leadership
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Meet Our Pastor
            </h2>

            <div className="mx-auto mt-6 h-1 w-16 bg-red-600" />

          </div>


          <div className="mx-auto grid max-w-5xl overflow-hidden bg-white shadow-xl md:grid-cols-2">

            <div className="bg-black">

              <img
                src={pastorImage}
                alt="Pastor of ELAG Church"
                className="h-full min-h-[400px] w-full object-cover"
              />

            </div>


            <div className="flex flex-col justify-center p-10 md:p-14">

              <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-600">
                Senior Pastor
              </p>

              <h3 className="mt-4 text-3xl font-black md:text-4xl">
                Rev. A. Samuel
              </h3>

              <div className="mt-5 h-[2px] w-12 bg-red-600" />

              <p className="mt-7 leading-8 text-gray-600">
                Our pastor is committed to serving God and
                shepherding the church family with faith,
                dedication and love.
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                Through prayer, biblical teaching and pastoral
                care, our leadership seeks to encourage every
                believer to grow in their relationship with God.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= VISION & MISSION ================= */}
      <section className="bg-black px-6 py-24 text-white">

        <div className="mx-auto max-w-7xl">

          <div className="grid gap-8 md:grid-cols-2">

            <div className="border border-white/10 p-10 md:p-14">

              <span className="text-4xl text-red-600">
                ✝
              </span>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
                Our Vision
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Building a
                <span className="text-red-600">
                  {" "}Christ-Centered
                </span>
                {" "}Community
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                To see people transformed by the Gospel,
                growing in faith and becoming a blessing
                to their families and communities.
              </p>

            </div>


            <div className="border border-white/10 p-10 md:p-14">

              <span className="text-4xl text-red-600">
                ❤️
              </span>

              <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-red-500">
                Our Mission
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Sharing the
                <span className="text-red-600">
                  {" "}Love of Christ
                </span>
              </h3>

              <p className="mt-6 leading-8 text-gray-400">
                To proclaim the Gospel, encourage prayer and
                worship, disciple believers and serve people
                with compassion and love.
              </p>

            </div>

          </div>

        </div>

      </section>


          


      {/* ================= CTA ================= */}
      <section className="bg-red-700 px-6 py-20 text-center text-white">

        <h2 className="text-4xl font-black md:text-5xl">
          You Are Welcome Here
        </h2>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-red-100">
          Come and worship with us. We would love to welcome
          you and your family to ELAG Church.
        </p>

        <a
          href="/contact"
          className="mt-8 inline-block bg-black px-9 py-4 text-sm font-bold uppercase tracking-widest transition hover:bg-white hover:text-black"
        >
          Visit Us →
        </a>

      </section>

    </main>
  );
}

export default About;