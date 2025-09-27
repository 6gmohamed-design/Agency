import React from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { motion } from 'framer-motion'

const Contact = ({ theme, setTheme }) => {
  const isDark = theme === 'dark'

  const handleSubmit = (e) => {
    e.preventDefault()

    const name = e.target.name.value.trim()
    const email = e.target.email.value.trim()
    const message = e.target.message.value.trim()

    if (!name || !email || !message) {
      toast.error('Please fill in all fields!')
      return
    }

    toast.success('Message sent successfully!')
    setTimeout(() => {
      e.target.submit()
    }, 2500)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-w-full overflow-hidden container-fluid min-[300px]:max-w-[80%] mx-auto min-h-full transition-colors duration-500"
      style={{
        color: isDark ? '#FFFFFF' : '#1F2937',
        backgroundColor: isDark ? '#111827' : '#F9FAFB',
      }}
      id="contact"
    >
      <div className="container-fluid min-[300px]:max-w-[80%] mx-auto py-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3 text-center mb-10"
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600">
            Reach Out To Us
          </h2>
          <p className="text-gray-500 max-w-xl text-xl">
            Fill out the form below to get in touch with us.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 sm:grid-cols-1"
          action="https://formsubmit.co/6gmohamed@gmail.com"
          method="POST"
          onSubmit={handleSubmit}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex flex-col gap-2"
          >
            <label htmlFor="name" className="text-lg font-medium">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="flex flex-col gap-2"
          >
            <label htmlFor="email" className="text-lg font-medium">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your email"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300"
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.01 }}
            className="flex flex-col gap-2 md:col-span-2"
          >
            <label htmlFor="message" className="text-lg font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              placeholder="Your message"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all duration-300 resize-none"
            ></textarea>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="md:col-span-2 flex justify-center"
          >
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-pink-500 text-2xl text-white px-8 py-3 rounded-full font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              Send Message
            </button>
          </motion.div>
        </motion.form>

        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          theme={isDark ? 'dark' : 'light'}
        />
      </div>
    </motion.div>
  )
}

export default Contact