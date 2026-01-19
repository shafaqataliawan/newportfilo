import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen px-4 pt-28 pb-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - AVATAR */}
       <div className="flex justify-center relative">

          {/* Animated Star Glow */}
          <div
            className="absolute w-72 h-72 md:w-96 md:h-96
            bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500
            rounded-full blur-3xl opacity-40
            animate-gradient"
          ></div>

          {/* Rotating Ring */}
          <div
            className="absolute w-64 h-64 md:w-80 md:h-80
            border-2 border-orange-400/40 rounded-full
            animate-spin-slow"
          ></div>

          {/* Avatar */}
          <div
            className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden
            border-4 border-orange-500 shadow-xl shadow-orange-500/50
            animate-float"
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN_3i9HSeHJ4L0m-v42evx9ZLCNb1YomAQGw&s"
              alt="Shafaqat Ali"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg shadow-gray-400/30 dark:shadow-gray-700/50">
          {/* Heading */}
          <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-100">
            Get in Touch
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Let's discuss your project
          </p>

          <form className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="flex-1 px-4 py-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="flex-1 px-4 py-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <textarea
              rows="4"
              placeholder="Message"
              className="w-full px-4 py-2 border rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>

            {/* Gradient Button */}
            <button
              type="submit"
              className=" w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white rounded-lg 
              bg-gradient-to-r from-[#FF5700] via-[#FFA500] to-[#FF7F00]
              bg-[length:200%_100%] bg-left hover:bg-right transition-all duration-500"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
