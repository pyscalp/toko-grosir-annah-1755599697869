import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import { Check } from 'lucide-react'

const AboutPage = () => {
  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Tentang Toko Grosir Annah"
        subtitle="Dedikasi kami untuk menyediakan produk grosir terbaik dan layanan yang tak tertandingi."
        imageSrc="/images/about-us.svg"
      />

      <section className="container mx-auto py-16 px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">
              Kisah Kami: Berawal dari Komitmen
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Toko Grosir Annah didirikan dengan satu visi sederhana: menjadi jembatan bagi para pelaku usaha kecil dan menengah untuk mendapatkan akses mudah ke produk-produk berkualitas dengan harga grosir yang kompetitif. Kami memahami tantangan dalam mengelola stok dan mencari pemasok yang dapat diandalkan, dan dari situlah komitmen kami lahir.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Sejak awal, kami telah berinvestasi dalam membangun jaringan pemasok yang kuat dan sistem logistik yang efisien. Ini memungkinkan kami untuk menawarkan beragam produk, mulai dari kebutuhan pokok hingga barang-barang khusus, semuanya dengan jaminan kualitas dan ketersediaan. Kami percaya bahwa kesuksesan pelanggan adalah kesuksesan kami.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:w-1/2 flex justify-center"
          >
            <img
              src="/images/about-us.svg"
              alt="About Us Illustration"
              className="max-w-full h-auto rounded-lg shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-secondary text-white py-16 px-4">
        <div className="container mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mb-10"
          >
            Visi & Misi Kami
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-primary p-8 rounded-lg shadow-md border-b-4 border-accent"
            >
              <h3 className="text-3xl font-semibold mb-4 flex items-center justify-center gap-2">
                <Check size={32} className="text-accent" /> Visi
              </h3>
              <p className="text-lg opacity-90">
                Menjadi distributor grosir terkemuka di Indonesia yang dikenal karena keandalan, kualitas produk, dan layanan pelanggan yang luar biasa.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-primary p-8 rounded-lg shadow-md border-b-4 border-accent"
            >
              <h3 className="text-3xl font-semibold mb-4 flex items-center justify-center gap-2">
                <Check size={32} className="text-accent" /> Misi
              </h3>
              <ul className="text-lg opacity-90 list-disc list-inside text-left mx-auto max-w-md">
                <li>Menyediakan beragam produk grosir berkualitas tinggi.</li>
                <li>Menawarkan harga yang kompetitif dan transparan.</li>
                <li>Membangun hubungan jangka panjang dengan pelanggan.</li>
                <li>Memberikan pengalaman belanja yang mudah dan efisien.</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage