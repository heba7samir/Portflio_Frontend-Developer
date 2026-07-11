import { motion } from "framer-motion";
export default function Projects() {
    const projects = [
        {
            title: "E-Commerce App",
            desc: "Modern shopping experience built with React.",
            tech: ["React", "Tailwind"],
            live:"https://hayah-lab-pro.vercel.app/",
        },
        {
            title: "Book Shop",
            desc: "Modern shopping experience built with React.",
            tech: ["React", "Tailwind"],
            live: "https://my-book-shop-one.vercel.app/",
        },
        {
            title: "Dashboard",
            desc: "Admin dashboard with analytics UI.",
            tech: ["React", "UI"],
            live: "https://admin-dashboard-gold-five-71.vercel.app/",
        },
        {
            title: "Education Platform",
            desc: "Education Platform design.",
            tech: ["React", "Framer Motion"],
            live: "https://heba-dash-board.vercel.app/",
        },
    ];

    return (
        <section id="projects" className="py-24 px-6 bg-[#020617]">

            <div className="max-w-6xl mx-auto">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-bold text-center mb-14"
                >
                    My Projects
                </motion.h2>

                {/* Grid */}
                <div className="grid md:grid-cols-3 gap-8">

                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -10, scale: 1.03 }}
                            className="relative bg-[#0f172a] p-6 rounded-2xl border border-gray-800 overflow-hidden"
                        >

                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-blue-500/10 opacity-0 hover:opacity-100 transition" />

                            {/* Image */}
                            <div className="h-40 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-4 relative z-10" />

                            {/* Title */}
                            <h3 className="text-xl font-semibold mb-2 relative z-10">
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm mb-4 relative z-10">
                                {project.desc}
                            </p>

                            {/* Tech */}
                            <div className="flex gap-2 flex-wrap mb-4 relative z-10">
                                {project.tech.map((t, index) => (
                                    <span
                                        key={index}
                                        className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20"
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 relative z-10">
                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 rounded-full bg-blue-500 text-white text-sm hover:bg-blue-600 transition"
                                >
                                    Live Demo
                                </a>


                             
                            </div>

                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}