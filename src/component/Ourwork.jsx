import React from 'react'
import { motion } from 'framer-motion'
import { teamData } from '../assets/assets.js'

const Ourwork = ({ theme, setTheme }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full overflow-hidden min-h-full"
      style={{
        color: theme === 'dark' ? '#FFFFFF' : '#000000',
        backgroundColor: theme === 'dark' ? '#111827' : '#FFFFFF',
      }}
    >
      <div className="container-fluid min-[300px]:max-w-[80%] mx-auto py-10" id="our_work">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-4xl font-extrabold text-center text-gradient bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text mb-4"
        >
          Meet the Team
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-gray-600 text-center max-w-2xl mx-auto mb-10"
        >
          Our team is made up of passionate and experienced professionals who are dedicated to delivering exceptional results for our clients.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
          {teamData.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-xl p-6 flex justify-center items-center text-center group"
              style={{
                backgroundColor: theme === 'dark' ? '#111827' : '#FFFFFF',
                border: theme === 'dark' ? '1px solid violet' : 'none',
              }}
            >
              <motion.div
                whileHover={{ rotate: 5 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="mb-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-full border-4 border-indigo-500 group-hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
              <div className="w-1/2 mx-2">
                <h2 className="text-xl font-semibold text-indigo-700 group-hover:text-pink-600 transition-colors duration-300">
                  {item.name}
                </h2>
                <p className="text-lg text-gray-500 w-full mt-2 capitalize tracking-wider">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Ourwork