"use client";
import Image from "next/image";
import Link from "next/link";

export default function NatureWonders() {
  return (
    <main className="bg-gradient-to-b from-green-900 via-emerald-800 to-cyan-900 text-white">
      {/* Navbar */}
      <header className="bg-black/30 backdrop-blur-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-extrabold italic text-green-300 animate-pulse">
            🌿 Nature Wonders
          </h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-green-300">Home</Link></li>
            <li><Link href="#about" className="hover:text-green-300">About</Link></li>
            <li><Link href="#contact" className="hover:text-green-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image
          src="/nature.jpg" // apni image ka naam
          alt="Nature Image"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-50"
        />
        <div className="bg-black/50 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-green-300 animate-pulse">
            Feel the Wonders of Nature
          </h2>
          <p className="text-xl italic text-gray-200">
            Every leaf, every drop, every breeze tells a story of peace.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-green-300 mb-8">About Me</h2>
        <p className="text-lg italic text-gray-300 max-w-3xl mx-auto leading-relaxed">
          I’m <span className="text-lime-400 font-semibold">Samra Manak</span>,  
          a dreamer who loves the calmness of nature — the whisper of the wind,  
          the sound of rain, and the colors of sunrise. Nature is my comfort zone 🌸.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-green-300 mb-8">Contact Me</h2>
        <p className="text-lg italic text-gray-300 max-w-2xl mx-auto mb-12">
          Let’s connect through the beauty of nature and share a peaceful thought.
        </p>
        <div className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg space-y-4">
          <p className="text-lime-300 font-semibold">📞 </p>
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md bg-black/50 text-white"></textarea>
          <button className="bg-green-500 text-black w-full py-3 rounded-full hover:bg-green-600 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-green-300">
        <p className="italic">© 2025 Nature Wonders by Samra Manak 🍃</p>
      </footer>
    </main>
  );
}
