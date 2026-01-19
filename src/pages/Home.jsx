import {
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaGithub,
  FaDownload,
  FaEnvelope,
} from "react-icons/fa";

const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-28">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold">
            Hi I am{" "}
            <span className="relative inline-block bg-gradient-to-r from-[#FF5700] via-[#FFA500] to-[#FF7F00] bg-clip-text text-transparent animate-gradient">
              Shafaqat Ali
            </span>
          </h1>

          <p className="mt-5 text-gray-700 dark:text-gray-300 max-w-xl">
            I am a passionate web developer focused on building modern,
            responsive and user-friendly applications using React and
            Tailwind CSS. I love creating clean UI and smooth user
            experiences.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center md:justify-start">
            {/* Download CV */}
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white rounded-lg 
              bg-gradient-to-r from-[#FF5700] via-[#FFA500] to-[#FF7F00]
              bg-[length:200%_100%] bg-left hover:bg-right transition-all duration-500"
            >
              <FaDownload />
              Download CV
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-lg 
              border-2 border-[#FF5700] text-[#FF5700]
              hover:bg-[#FF5700] hover:text-white transition-all duration-300"
            >
              <FaEnvelope />
              Contact Me
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex justify-center md:justify-start gap-6 mt-6 text-2xl">
            <a href="#" className="text-pink-500 transition">
              <FaInstagram />
            </a>

            <a href="#" className="text-red-600 transition">
              <FaYoutube />
            </a>

            <a href="#" className="hover:text-black dark:hover:text-white transition">
              <FaTiktok />
            </a>

            <a href="#" className="text-gray-800 dark:text-gray-200 transition">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* RIGHT AVATAR */}
        <div className="flex justify-center">
          <div className="w-60 h-60 md:w-72 md:h-72 rounded-full overflow-hidden shadow-lg shadow-gray-400/40 dark:shadow-gray-700/50">
            <img
              src="data:image/jpeg;base64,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"
              alt="image "
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;
