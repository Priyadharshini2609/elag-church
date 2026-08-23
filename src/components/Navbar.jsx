import churchLogo from "../assets/images/church-logo.jpeg";
import { Link } from "react-router-dom";
import { useState } from "react";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="w-full">

      {/* ================= TOP INFORMATION BAR ================= */}
      <div className="m-0 bg-red-700 p-0 text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">

          {/* Contact Information */}
          <div className="flex items-center gap-10 text-base font-semibold">

            <span className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-lg">☎</span>
              <span>99760 48010</span>
            </span>

            <span className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-lg">✉</span>
              <span>Prayer Support</span>
            </span>

            <span className="flex items-center gap-3 whitespace-nowrap">
              <span className="text-lg">📍</span>
              <span>Karamanaikuppam</span>
            </span>

          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-7 text-lg font-bold">

            <span className="cursor-pointer transition hover:text-black">
              f
            </span>

            <span className="cursor-pointer transition hover:text-black">
              ▶
            </span>

            <span className="cursor-pointer transition hover:text-black">
              ◎
            </span>

          </div>

        </div>
      </div>


      {/* ================= MAIN NAVBAR ================= */}
      <nav className="m-0 border-0 bg-black p-0 text-white">

        <div className="mx-auto flex h-28 max-w-7xl items-center justify-between px-6">

          {/* LOGO + BRAND */}
          <a
            href="#home"
            className="flex items-center gap-5"
          >

            <img
              src={churchLogo}
              alt="ELAG Church Logo"
              className="h-20 w-20 rounded-full object-cover ring-2 ring-red-600"
            />

            <div>

              <h1 className="text-3xl font-bold tracking-wide">
                ELAG <span className="text-red-500">CHURCH</span>
              </h1>

              <p className="mt-1 text-sm uppercase tracking-[0.3em] text-gray-400">
                Assemblies of God
              </p>

            </div>

          </a>


          {/* NAVIGATION */}
          <div className="hidden items-center gap-9 lg:flex">

            <a
              href="/"
              className="relative py-4 text-base font-semibold text-white"
            >
              Home

              <span className="absolute bottom-0 left-0 h-[3px] w-full bg-red-600" />
            </a>

            <a
              href="/about"
              className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
            >
              About
            </a>

            <a
              href="/ministries"
              className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
            >
              Ministries
            </a>

            <Link
  to="/services"
  className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
>
  Services
</Link>

            <Link
  to="/events"
  className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
>
  Events
</Link>

            <Link
  to="/sermons"
  className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
>
  Sermons
</Link>

           <Link
  to="/contact"
  className="py-4 text-base font-semibold text-gray-300 transition hover:text-red-500"
>
  Contact
</Link>

            {/* Prayer Button */}
            <Link
  to="/prayer"
  className="bg-red-600 px-9 py-4 text-base font-bold uppercase tracking-wider transition hover:bg-red-700"
>
  Prayer
</Link>

          </div>


          {/* MOBILE BUTTON */}
          <button
  onClick={() => setIsOpen(!isOpen)}
  className="rounded border border-white/30 px-5 py-3 text-base lg:hidden"
>
  Menu
</button>
{isOpen && (
  <div className="bg-black px-6 py-4 lg:hidden">
    <div className="flex flex-col gap-4">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/ministries">Ministries</Link>
      <Link to="/services">Services</Link>
      <Link to="/events">Events</Link>
      <Link to="/sermons">Sermons</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/prayer">Prayer</Link>
    </div>
  </div>
)}

        </div>

      </nav>

    </header>
  );
}

export default Navbar;