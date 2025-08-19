import React from 'react'
import { motion } from 'framer-motion'
import { Package } from 'lucide-react'

const ProductCard = ({ name, image }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer border border-gray-200"
    >
      <div className="p-4 flex justify-center items-center h-48 bg-gray-50">
        {image ? (
          <img src={image} alt={name} className="max-h-full max-w-full object-contain" />
        ) : (
          <Package size={64} className="text-gray-400" />
        )}
      </div>
      <div className="p-4 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{name}</h3>
        <p className="text-primary font-bold">Harga Grosir Terbaik</p>
      </div>
    </motion.div>
  )
}

export default ProductCard