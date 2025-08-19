import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import ProductCard from '../components/ProductCard'

const GalleryPage = () => {
  const products = [
    { name: "Minuman Kemasan", image: "/images/product-1.svg" },
    { name: "Snack & Makanan Ringan", image: "/images/product-2.svg" },
    { name: "Kebutuhan Rumah Tangga", image: "/images/product-3.svg" },
    { name: "Produk Kebersihan", image: "/images/product-4.svg" },
    { name: "Alat Tulis Kantor", image: "/images/product-5.svg" },
    { name: "Perlengkapan Dapur", image: "/images/product-6.svg" },
    { name: "Produk Kecantikan & Kesehatan", image: "/images/product-7.svg" },
    { name: "Mainan Anak", image: "/images/product-8.svg" },
  ]

  return (
    <div className="bg-gray-50">
      <HeroSection
        title="Galeri Produk Toko Grosir Annah"
        subtitle="Jelajahi beragam pilihan produk berkualitas tinggi kami, tersedia dalam jumlah grosir untuk memenuhi kebutuhan bisnis Anda."
        imageSrc="/images/gallery-products.svg"
      />

      <section className="container mx-auto py-16 px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-primary mb-12"
        >
          Koleksi Produk Unggulan Kami
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} name={product.name} image={product.image} />
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-xl text-gray-700">
            Tidak menemukan produk yang Anda cari? <Link to="/contact" className="text-accent hover:underline font-semibold">Hubungi kami</Link> untuk permintaan khusus!
          </p>
        </motion.div>
      </section>
    </div>
  )
}

export default GalleryPage