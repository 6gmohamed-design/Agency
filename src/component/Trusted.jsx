import React from 'react'
import { motion } from 'framer-motion'
import { company_logos } from '../assets/assets.js'

const Trusted = ({ theme }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`min-w-full ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} py-5`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center"
      >
        <p className="lg:text-5xl md:text-4xl text-3xl font-bold text-gray-500">
          trusted by leading companies
        </p>
      </motion.div>

      <div className="flex items-center justify-center gap-5 min-[300px]:flex-wrap mt-10">
        {company_logos.map((logo, index) => (
          <motion.img
            key={index}
            src={logo}
            alt={`Company logo ${index}`}
            className="w-20 h-20 object-contain mx-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default Trusted