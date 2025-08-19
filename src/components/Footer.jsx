import React from 'react'
import { Mail, Phone, MapPin, Clock, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-secondary text-white p-8 mt-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-2xl font-bold mb-4 flex items-center gap-2">
            <ShoppingCart className="text-accent" size={28} />
            Toko Grosir Annah
          </Link>
          <p className="text-gray-300">
            Mitra terpercaya Anda untuk kebutuhan grosir berkualitas dengan harga terbaik. Kami berkomitmen untuk menyediakan produk unggulan dan layanan prima.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-accent">Tautan Cepat</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors duration-300">Beranda</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors duration-300">Tentang Kami</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors duration-300">Layanan</Link></li>
            <li><Link to="/gallery" className="hover:text-accent transition-colors duration-300">Galeri Produk</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors duration-300">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-accent">Hubungi Kami</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Mail size={20} className="text-accent" />
              <span>info@tokogrosirannah.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} className="text-accent" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={20} className="text-accent" />
              <span>Jl. Raya Grosir No. 123, Kota Niaga, Indonesia</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={20} className="text-accent" />
              <span>Senin - Sabtu: 08:00 - 17:00 WIB</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
        &copy; {new Date().getFullYear()} Toko Grosir Annah. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer