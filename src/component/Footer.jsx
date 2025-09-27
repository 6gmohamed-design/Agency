import { motion } from 'framer-motion'
import assets from '../assets/assets.js'

const Footer = ({ theme, setTheme }) => {
  const isDark = theme === 'dark'

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="py-6 bg-gradient-to-r from-gray-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"
      style={{ background: isDark ? '#1E1E1E' : '#FFFFFF' }}
    >
      <div className="container-fluid mx-auto max-w-[80%] flex flex-col md:flex-row justify-between items-center gap-4 px-4">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-gray-600 dark:text-gray-300 lg:text-2xl"
        >
          © 2025 <span className="font-semibold text-orange-500">Agency Ai</span>. All rights reserved.
        </motion.p>

        <div className="flex gap-4">
          {[assets.facebook_icon, assets.twitter_icon, assets.instagram_icon, assets.linkedin_icon].map((icon, index) => (
            <motion.a
              key={index}
              href="#"
              aria-label={`Social ${index}`}
              animate={{ rotate: [0, 360] }}
              transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
              className="w-6 h-6"
            >
              <motion.img
                src={icon}
                alt="Social Icon"
                whileHover={{ scale: 1.2 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-full h-full"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer