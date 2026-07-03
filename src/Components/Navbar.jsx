import { useState, useEffect } from "react";
import { FaCode } from "react-icons/fa";
export default function Navbar() {
    const [active, setActive] = useState("home");

    const sections = ["home", "about", "projects", "skills", "contact"];

    useEffect(() => {
        const handleScroll = () => {
            sections.forEach((sec) => {
                const element = document.getElementById(sec);
                if (!element) return;

                const rect = element.getBoundingClientRect();

                if (rect.top <= 150 && rect.bottom >= 150) {
                    setActive(sec);
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 w-full bg-[#020617]/80 backdrop-blur border-b border-gray-800 z-50">

            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">

                <h1 className="font-bold flex items-center justify-center gap-2 text-2xl"> <span className="font-semibold text-blue-400"><FaCode /></span>Heba </h1>

                <ul className="flex gap-6 text-sm uppercase ">

                    {sections.map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item}`}

                                className={`px-4 py-2 rounded-xl transition duration-300
${active === item
                                        ? "bg-white/5 backdrop-blur-md border border-white/10 text-white"
                                        : "text-gray-400"
                                    }
hover:bg-white/10 hover:backdrop-blur-md hover:border hover:border-white/10 hover:text-white hover:scale-105
`}
                            >
                                {item}
                            </a>
                        </li>
                    ))}

                </ul>

            </div>

        </nav>
    );
}