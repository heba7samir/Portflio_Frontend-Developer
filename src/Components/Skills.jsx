
// import { motion } from "framer-motion";

// export default function Skills() {
//     const skills = [
//         "HTML",
//         "CSS",
//         "JavaScript",
//         "React",
//         "Tailwind",
//         "SASS",
//         "Strapi (API)",
//         "GitHub",
//     ];

//     return (
//         <section id="skills" className="py-24 px-6 bg-[#0f172a] text-white">

//             <div className="max-w-5xl mx-auto text-center">

//                 {/* Title */}
//                 <motion.h2
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.6 }}
//                     className="text-4xl font-bold mb-14"
//                 >
//                     Skills & Technologies
//                 </motion.h2>

//                 {/* Grid */}
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

//                     {skills.map((skill, i) => (
//                         <motion.div
//                             key={i}
//                             initial={{ opacity: 0, scale: 0.8 }}
//                             whileInView={{ opacity: 1, scale: 1 }}
//                             whileHover={{ scale: 1.08 }}
//                             transition={{ duration: 0.3, delay: i * 0.05 }}
//                             className="bg-[#020617] border border-gray-800 rounded-2xl py-6 px-4 text-center text-gray-300 hover:text-white hover:border-blue-500 transition relative overflow-hidden"
//                         >

//                             {/* Glow effect */}
//                             <div className="absolute inset-0 bg-blue-500/10 opacity-0 hover:opacity-100 transition" />

//                             {/* Text */}
//                             <span className="relative z-10 font-medium">
//                                 {skill}
//                             </span>

//                         </motion.div>
//                     ))}

//                 </div>

//             </div>
//         </section>
//     );
// }
import { motion } from "framer-motion";
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGithub,
} from "react-icons/fa";

import { SiTailwindcss, SiSass, SiStrapi } from "react-icons/si";

export default function Skills() {

    const frontend = [
        { name: "HTML", icon: <FaHtml5 />, level: 95 },
        { name: "CSS", icon: <FaCss3Alt />, level: 90 },
        { name: "JavaScript", icon: <FaJs />, level: 85 },
        { name: "React", icon: <FaReact />, level: 90 },
        { name: "Tailwind", icon: <SiTailwindcss />, level: 90 },
    ];

    const tools = [
        { name: "SASS", icon: <SiSass />, level: 80 },
        { name: "Strapi", icon: <SiStrapi />, level: 70 },
        { name: "GitHub", icon: <FaGithub />, level: 85 },
    ];

    const Card = ({ item }) => (
        <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative bg-[#020617] border border-gray-800 rounded-2xl p-5 overflow-hidden"
        >

            {/* Glow */}
            <div className="absolute inset-0 bg-blue-500/10 opacity-0 hover:opacity-100 transition" />

            <div className="relative z-10">

                {/* Icon + Name */}
                <div className="flex items-center gap-3 text-xl mb-4 text-blue-400">
                    {item.icon}
                    <span className="text-white text-base">{item.name}</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: `${item.level}%` }}
                    />
                </div>

                {/* Level Text */}
                <p className="text-xs text-gray-400 mt-2">
                    {item.level}% proficiency
                </p>

            </div>
        </motion.div>
    );

    return (
        <section id="skills" className="py-24 px-6 bg-[#0f172a] text-white">

            <div className="max-w-6xl mx-auto text-center">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold mb-14"
                >
                    Skills & Expertise
                </motion.h2>

                {/* Frontend */}
                <h3 className="text-xl text-gray-300 mb-6 text-left">
                    Frontend
                </h3>

                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    {frontend.map((item, i) => (
                        <Card key={i} item={item} />
                    ))}
                </div>

                {/* Tools */}
                <h3 className="text-xl text-gray-300 mb-6 text-left">
                    Tools & Others
                </h3>

                <div className="grid md:grid-cols-3 gap-6">
                    {tools.map((item, i) => (
                        <Card key={i} item={item} />
                    ))}
                </div>

            </div>
        </section>
    );
}