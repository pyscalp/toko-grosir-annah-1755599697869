import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

const ContactPage = () => {
  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Hubungi Toko Grosir Annah"
        subtitle="Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui berbagai saluran yang tersedia."
        imageSrc="/images/contact-us.svg"
      />

      <section className="container mx-auto py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 rounded-lg shadow-md border-t-4 border-primary"
          >
            <h2 className="text-3xl font-bold text-primary mb-6">Informasi Kontak</h2>
            <ul className="space-y-6 text-lg text-gray-700">
              <li className="flex items-start gap-4">
                <Mail size={28} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">Email</h3>
                  <p>info@tokogrosirannah.com</p>
                  <p>support@tokogrosirannah.com</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone size={28} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">Telepon</h3>
                  <p>+62 812-3456-7890 (Layanan Pelanggan)</p>
                  <p>+62 21-7654-3210 (Kantor Pusat)</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin size={28} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">Alamat</h3>
                  <p>Jl. Raya Grosir No. 123,</p>
                  <p>Kel. Pusat Niaga, Kec. Bisnis Maju,</p>
                  <p>Kota Niaga, Provinsi Makmur, Indonesia 12345</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock size={28} className="text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-xl">Jam Operasional</h3>
                  <p>Senin - Jumat: 08:00 - 17:00 WIB</p>
                  <p>Sabtu: 08:00 - 14:00 WIB</p>
                  <p>Minggu & Hari Libur Nasional: Tutup</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 rounded-lg shadow-md border-t-4 border-secondary"
          >
            <h2 className="text-3xl font-bold text-secondary mb-6">Kirim Pesan Kepada Kami</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 text-lg font-semibold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 text-lg font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Masukkan alamat email Anda"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-gray-700 text-lg font-semibold mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Subjek pesan Anda"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 text-lg font-semibold mb-2">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="5"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-accent text-white text-xl font-semibold py-3 px-6 rounded-md shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="bg-primary text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            Temukan Kami di Peta
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gray-200 h-64 md:h-96 rounded-lg overflow-hidden shadow-xl flex items-center justify-center text-gray-700 text-2xl font-semibold"
          >
            {/* Placeholder for an embedded map */}
            <p>Peta Lokasi Akan Tampil Di Sini</p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage