import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import assets from '../assets/assets.js'
import Hero from './Hero'
import Trusted from './Trusted'
import Services from './Services'
import Contact from './Contact'
import Ourwork from './Ourwork'
import Footer from './Footer'

const Nav_bar = () => {
  const [theme, setTheme] = useState()
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    setTheme(localStorage.getItem('theme'))
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#our_work' },
    { label: 'Contact Us', href: '#contact' },
  ]

  return (
    <>
      <motion.div
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`min-w-full mx-auto shadow-2xl fixed top-0 left-0 mb-5 z-50 ${
          theme === 'dark' ? 'bg-gray-800' : 'bg-white'
        }`}
      >
        <div className="text-xl txt-center tracking-wider font-bold z-50 my-2 container-fluid flex justify-between items-center gap-5 md:max-w-[90%] lg:text-xl mx-auto px-10 h-16 rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-102">
          <div>
            <img
              src={theme === 'light' ? assets.logo_dark : assets.logo}
              alt=""
              className={menu ? 'z-5000 fixed' : ''}
            />
          </div>

          <div className="flex gap-6 items-center">
            <ul className="md:flex md:gap-5 font-bold min-[300px]:hidden">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <a
                    href={link.href}
                    className="mx-2 text-2xl hover:border-b-2 hover:border-[#FF5722] hover:text-[#FF5722]"
                    style={{
                      color: theme === 'dark' ? '#FFFFFF' : '#000000',
                    }}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="md:flex gap-5 items-center">
            <div className="cursor-pointer">
              {theme === 'dark' ? (
                <img
                  src={assets.sun_icon}
                  alt="moon"
                  onClick={() => {
                    localStorage.setItem('theme', 'light')
                    setTheme('light')
                  }}
                />
              ) : (
                <img
                  src={assets.moon_icon}
                  alt="sun"
                  onClick={() => {
                    localStorage.setItem('theme', 'dark')
                    setTheme('dark')
                  }}
                />
              )}
            </div>
            <div className="cursor-pointer min-[300px]:hidden md:block">
              <button className="bg-[#FF5722] text-white px-5 py-2 rounded-full flex items-center gap-2">
                <a href="#contact">contact us</a>
                <img src={assets.arrow_icon} alt="" />
              </button>
            </div>
          </div>

          <div className="min-[300px]:block md:hidden lg:hidden">
            <div className="cursor-pointer absolute top-2 right-5 z-500 pb-2">
              {menu ? (
                <img
                  src={assets.close_icon}
                  onClick={() => setMenu(false)}
                  alt=""
                  className="w-15 h-15"
                />
              ) : (
                <img
                  src={assets.menu_icon}
                  onClick={() => setMenu(true)}
                  alt=""
                  className="w-15 h-15"
                />
              )}
            </div>

            {menu && (
              <motion.div
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute top-0 right-0 min-w-[100%] bg-blue-500 z-100 flex flex-col gap-5 items-center min-h-screen"
              >
                <ul className="flex flex-col gap-5 items-center py-10 justify-center tracking-wider transform translate-y-10">
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      <a
                        href={link.href}
                        className="text-[#FFFFFF] hover:border-b-2 hover:border-[#FF5722] hover:text-[#FF5722]"
                        onClick={() => setMenu(false)}
                        style={{
                          color: theme === 'dark' ? '#FFFFFF' : '#000000',
                        }}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Sections */}
      <Hero theme={theme} setTheme={setTheme} />
      <Trusted theme={theme} setTheme={setTheme} />
      <Services theme={theme} setTheme={setTheme} />
      <Ourwork theme={theme} setTheme={setTheme} />
      <Contact theme={theme} setTheme={setTheme} />
      <Footer theme={theme} setTheme={setTheme} />
    </>
  )
}

export default Nav_bar