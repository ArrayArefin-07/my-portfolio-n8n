import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 px-10 max-w-7xl mx-auto">
      <div className="text-2xl font-bold tracking-tighter">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-500">
          n8n
        </span>
        <span className="text-white">Wizard</span>
      </div>
      
      <div className="space-x-6 text-sm font-medium text-gray-300">
        <Link href="/" className="hover:text-white transition">Work</Link>
        <Link href="#about" className="hover:text-white transition">About</Link>
        <Link href="#contact" className="px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition font-bold">
          Hire Me
        </Link>
      </div>
    </nav>
  );
}