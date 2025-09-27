import React, { useState } from 'react'
import { motion } from 'framer-motion'
import assets from '../assets/assets.js'

const Services = ({ theme, setTheme }) => {
  const [hoverSide, setHoverSide] = useState(null)

  const ourservice = [
    {
      title: 'Ad Management',
      description:
        'We provide comprehensive digital marketing services to help businesses grow and succeed in the online world. Our team of experts offers a range of services, including SEO, PPC, social media marketing, and content marketing, to help you reach your target audience and achieve your marketing goals.',
      icon: assets.ads_icon,
    },
    {
      title: 'Digital Marketing',
      description:
        'We provide comprehensive digital marketing services to help businesses grow and succeed in the online world. Our team of experts offers a range of services, including SEO, PPC, social media marketing, and content marketing, to help you reach your target audience and achieve your marketing goals.',
      icon: assets.marketing_icon,
    },
    {
      title: 'Content Marketing',
      description:
        'We provide comprehensive digital marketing services to help businesses grow and succeed in the online world. Our team of experts offers a range of services, including SEO, PPC, social media marketing, and content marketing, to help you reach your target audience and achieve your marketing goals.',
      icon: assets.content_icon,
    },
    {
      title: 'Social Media Marketing',
      description:
        'We provide comprehensive digital marketing services to help businesses grow and succeed in the online world. Our team of experts offers a range of services, including SEO, PPC, social media marketing, and content marketing, to help you reach your target audience and achieve your marketing goals.',
      icon: assets.social_icon,
    },
  ]

  const getBorderClass = (side) => {
    switch (side) {
      case 'left':
        return 'border-l-4 border-[#FF5722]'
      case 'right':
        return 'border-r-4 border-[#FF5722]'
      case 'center':
        return 'border-4 border-[#FF5722]'
      default:
        return ''
    }
  }

  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - box.left
    const width = box.width

    if (x < width / 3) {
      setHoverSide('left')
    } else if (x > (2 * width) / 3) {
      setHoverSide('right')
    } else {
      setHoverSide('center')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`min-w-full mx-auto shadow-2xl`}
      style={{
        backgroundColor: theme === 'dark' ? '#1E1E1E' : '#FFFFFF',
        color: theme === 'dark' ? '#FFFFFF' : '#000000',
      }}
      id="services"
    >
      <div className="container-fluid max-w-[80%] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center py-10"
        >
          <h1 className="text-3xl font-extrabold tracking-wider text-[#FF5722] drop-shadow-md">
            How We Can Help You
          </h1>
          <p className="text-lg font-semibold tracking-wide text-gray-600 dark:text-gray-300 italic mt-2">
            Our team of experts offers a range of services...
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5 lg:gap-10">
          {ourservice.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              whileHover={{ scale: 1.03 }}
            >
              <div
                className={`flex justify-center items-start gap-5 my-5 rounded-2xl p-5 transition-all duration-300 cursor-pointer shadow-2xl ${getBorderClass(hoverSide)}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setHoverSide(null)}
              >
                <motion.img
                  src={item.icon}
                  alt=""
                  className="w-24 h-24 rounded-full border-8 border-gray-700"
                  whileHover={{ rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                />
                <div>
                  <h1 className="text-xl font-bold tracking-wide text-blue-600 hover:text-[#FF5722] transition-colors duration-300 lg:text-[22px]">
                    {item.title}
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed hover:text-indigo-500 transition-all duration-300 lg:text-[22px]">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Services