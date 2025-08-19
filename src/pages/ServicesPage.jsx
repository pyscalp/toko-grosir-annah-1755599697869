import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import { Package, Truck, CreditCard, Users } from 'lucide-react'

const ServicesPage = () => {
  const services = [
    {
      icon: <Package size={64} className="text-accent mx-auto mb-4" />,
      title: "Penjualan Grosir Beragam Produk",
      description: "Kami menawarkan ribuan jenis produk dari berbagai kategori, mulai dari kebutuhan rumah tangga, makanan & minuman, hingga perlengkapan kantor. Semua tersedia dalam jumlah besar dengan harga grosir yang sangat kompetitif."
    },
    {
      icon: <Truck size={64} className="text-accent mx-auto mb-4" />,
      title: "Layanan Pengiriman Cepat & Aman",
      description: "Nikmati kemudahan pengiriman langsung ke lokasi bisnis Anda. Kami bekerja sama dengan mitra logistik terpercaya untuk memastikan pesanan Anda tiba dengan cepat, aman, dan dalam kondisi prima."
    },
    {
      icon: <CreditCard size={64} className="text-accent mx-auto mb-4" />,
      title: "Fleksibilitas Pembayaran",
      description: "Kami menyediakan berbagai pilihan metode pembayaran yang fleksibel untuk kenyamanan transaksi Anda, termasuk transfer bank, pembayaran digital, dan opsi pembayaran tempo untuk pelanggan setia."
    },
    {
      icon: <Users size={64} className="text-accent mx-auto mb-4" />,
      title: "Dukungan Pelanggan Profesional",
      description: "Tim layanan pelanggan kami siap membantu Anda dengan segala pertanyaan atau kebutuhan. Kami berkomitmen untuk memberikan respons cepat dan solusi terbaik untuk setiap masalah Anda."
    }
  ]

  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Layanan Unggulan Toko Grosir Annah"
        subtitle="Kami hadir untuk mendukung pertumbuhan bisnis Anda dengan solusi grosir yang komprehensif dan efisien."
        imageSrc="/images/service-wholesale.svg"
      />

      <section className="container mx-auto py-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-primary mb-12"
        >
          Bagaimana Kami Membantu Bisnis Anda
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-primary hover:border-accent transition-colors duration-300"
            >
              {service.icon}
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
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
            Siap Memulai Kemitraan?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8 opacity-90"
          >
            Kami berkomitmen untuk menjadi mitra grosir terbaik Anda. Hubungi kami untuk penawaran khusus dan konsultasi gratis.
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
              Jadwalkan Konsultasi
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage