import React from 'react'
import { motion } from 'framer-motion'
import assets from '../assets/assets.js'

const Hero = ({ theme, setTheme }) => {
  const isDark = theme === 'dark'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-w-full py-5 mt-10"
      style={{
        backgroundColor: isDark ? '#000000' : '#FFFFFF',
      
      }}
      id="home"
    >
      <div className="max-w-[80%] mx-auto my-10 flex flex-col gap-5 items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
          className="flex items-center h-16 gap-2 my-2 rounded-2xl bg-gray-200 p-2 hover:bg-gray-300 cursor-pointer hover:text-gray-700 transition-all duration-300"
        >
          <img src={assets.group_profile} alt="" />
          <span className="text-gray-500">trusted by 10k+ people</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-indigo-400 text-5xl font-bold w-full text-center my-5"
        >
          turning imagination into{' '}
          <span className="text-blue-500 font-bold">digital </span>impact
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7 }}
          className="my-5 mx-auto w-4/6 lg:w-3/6 text-3xl leading-10 text-gray-500 font-bold"
        >
          <p className="text-gray-500 text-center text-lg font-semibold leading-7 tracking-wider">
            creating meaningful impact with AI and turning ideas into reality with interactive AI
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="flex items-center gap-2 relative z-10 transition-all duration-300"
        >
          <motion.img
            src={assets.hero_img}
            alt="hero_img"
            className="min-w-full"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200 }}
          />
          <motion.img
            src={assets.bgImage1}
            alt="bgImage1"
            className="min-w-full absolute bottom-0 right-0 z-0 pointer-events-none"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Hero