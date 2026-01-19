const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center px-4 pt-28">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - AVATAR WITH STAR BACKGROUND */}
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

        {/* RIGHT SIDE - CONTENT */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About{" "}
            <span
              className="bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500
              bg-clip-text text-transparent animate-gradient"
            >
              Me
            </span>
          </h2>

          <p className="text-gray-700 dark:text-gray-300 max-w-xl">
            I am Shafaqat Ali, a passionate and experienced web developer who
            loves building modern, responsive, and user-friendly web
            applications. I focus on clean UI, performance, and best
            development practices using modern tools and frameworks.
          </p>

          {/* STATS */}
          <div className="flex justify-center md:justify-start gap-8 mt-6">
            <div>
              <h3 className="text-2xl font-bold text-orange-500">5+</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Education
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-500">10+</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Experience
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-500">100+</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Projects
              </p>
            </div>
          </div>

          {/* BUTTON */}
          <button
            className="mt-8 px-6 py-3 rounded-lg font-semibold text-white
            bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500
            bg-[length:200%_100%] bg-left hover:bg-right
            transition-all duration-500
            shadow-lg shadow-orange-500/40 hover:scale-105"
          >
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
};

export default About;
