import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import { Link } from 'react-router-dom'
import { Package, Truck, Users } from 'lucide-react'

const HomePage = () => {
  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Toko Grosir Annah: Kebutuhan Grosir Anda, Solusi Kami"
        subtitle="Menyediakan berbagai produk berkualitas tinggi dengan harga grosir terbaik untuk bisnis Anda. Belanja mudah, untung berlipat!"
        ctaText="Lihat Produk Kami"
        ctaLink="/gallery"
        imageSrc="/images/hero-banner.svg"
      />

      <section className="container mx-auto py-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-primary mb-12"
        >
          Mengapa Memilih Kami?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-accent"
          >
            <Package size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Produk Lengkap & Berkualitas</h3>
            <p className="text-gray-600">
              Kami menyediakan beragam kategori produk, mulai dari kebutuhan rumah tangga, makanan, hingga perlengkapan kantor, semua dengan kualitas terjamin.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-accent"
          >
            <Truck size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Pengiriman Cepat & Aman</h3>
            <p className="text-gray-600">
              Dengan sistem logistik yang efisien, pesanan Anda akan sampai dengan cepat dan aman di tujuan, siap untuk segera Anda jual kembali.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-accent"
          >
            <Users size={64} className="text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Layanan Pelanggan Prima</h3>
            <p className="text-gray-600">
              Tim kami siap membantu Anda dengan ramah dan profesional. Kepuasan pelanggan adalah prioritas utama kami.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-secondary text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-6"
          >
            Siap Mengembangkan Bisnis Anda?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90"
          >
            Bergabunglah dengan ribuan pelanggan yang telah merasakan manfaat berbelanja grosir di Toko Grosir Annah.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-accent text-white text-xl font-semibold py-4 px-10 rounded-full shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              Hubungi Kami Sekarang!
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage