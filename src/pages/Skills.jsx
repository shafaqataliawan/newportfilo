import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
} from "react-icons/fa";

const skills = [
  { name: "MERN Stack", icon: <FaReact />, color: "#61DBFB", percent: 85 },
  { name: "React JS", icon: <FaReact />, color: "#61DBFB", percent: 90 },
  { name: "Node JS", icon: <FaNodeJs />, color: "#339933", percent: 80 },
  { name: "MongoDB", icon: <FaDatabase />, color: "#47A248", percent: 75 },
  { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26", percent: 95 },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#264DE4", percent: 90 },
  { name: "JavaScript", icon: <FaJs />, color: "#F7DF1E", percent: 88 },
  { name: "Git & GitHub", icon: <FaGithub />, color: "#181717", percent: 85 },
];

const Skills = () => {
  return (
    <section id="skill" className="min-h-screen px-4 pt-28 pb-20">
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          My{" "}
          <span className="relative inline-block bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent animate-gradient">
            Skill
          </span>
        </h2>

        {/* PARAGRAPH */}
        <p className="text-center mt-4 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Below are the technologies and tools I work with regularly to build
          modern, scalable, and high-performance web applications.
        </p>

        {/* SKILL CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-black rounded-xl p-6 shadow-lg shadow-gray-400/30 dark:shadow-gray-700/50 hover:-translate-y-2 transition"
            >
              {/* ICON & NAME */}
              <div className="flex items-center gap-3 text-xl font-semibold">
                <span className="text-3xl" style={{ color: skill.color }}>
                  {skill.icon}
                </span>
                <span>{skill.name}</span>
              </div>

              {/* PERCENT */}
              <div className="mt-4 text-sm font-semibold">
                Performance: {skill.percent}%
              </div>

              {/* PROGRESS BAR */}
              <div className="mt-2 w-full h-2 bg-gray-200 dark:bg-gray-800 rounded overflow-hidden">
                <div
                  className="h-full w-0 group-hover:w-full transition-all duration-1000 ease-out"
                  style={{
                    width: `${skill.percent}%`,
                    backgroundColor: skill.color,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
