

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center bg-[#020617] px-6 relative"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#020617]"></div>
            <div className="max-w-3xl text-center relative z-10 ">

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold leading-tight"
                >
                    Hi, I'm <span className="text-blue-500">Heba</span> 👩‍💻
                </motion.h1>

                {/* Subtitle / Role */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-400 mt-4"
                >
                    Front-End Developer | React Enthusiast
                </motion.h2>

                {/* About text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-500 mt-6 leading-relaxed"
                >
                    I’m a passionate Front-End Developer who loves building modern,
                    responsive and interactive web experiences using React, Tailwind CSS,
                    and creative UI animations. I focus on clean design, performance, and
                    user experience.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex gap-4 justify-center mt-10"
                >
                    <a
                        href="#projects"
                        className="px-6 py-3 bg-blue-500 rounded-full hover:bg-blue-600 transition"
                    >
                        View Projects
                    </a>

                    <a
                        href="#contact"
                        className="px-6 py-3 border border-gray-600 rounded-full hover:border-white transition"
                    >
                        Contact Me
                    </a>
                </motion.div>

            </div>
           
        </section>
    );
}
