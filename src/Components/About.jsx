import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about"
            className="py-24 px-6 bg-[#0f172a] text-white"
        >
            <div className="max-w-5xl mx-auto">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl font-bold mb-10"
                >
                    About Me
                </motion.h2>

                {/* Content */}
                <div className="grid md:grid-cols-2 gap-10 items-center">

                    {/* Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="text-gray-400 leading-7 text-lg"
                    >
                        <p className="mb-4">
                            I'm a passionate Front-End Developer who loves building
                            modern and interactive web interfaces.
                        </p>

                        <p>
                            I specialize in React, Tailwind CSS, and creating smooth
                            user experiences with clean UI design.
                        </p>
                    </motion.div>

                    {/* Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="bg-[#020617] p-6 rounded-2xl border border-gray-800 shadow-xl"
                    >
                        <h3 className="text-xl font-semibold mb-4">
                            Quick Info
                        </h3>

                        <ul className="space-y-2 text-gray-400">
                            <li>👩‍💻 Front-End Developer</li>
                            <li>⚛️ React.js</li>
                            <li>🎨 UI/UX Focused</li>
                            <li>📍 Egypt</li>
                        </ul>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}