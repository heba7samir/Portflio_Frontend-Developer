import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-[#020617] border-t border-gray-800 text-white py-10 px-6">

            <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">

                {/* Name */}
                <h3 className="text-xl font-semibold">
                    Heba | Front-End Developer
                </h3>

                {/* Social Icons */}
                <div className="flex gap-6 text-gray-400 text-xl">

                    <a href="https://github.com" target="_blank" className="hover:text-white transition">
                        <FaGithub />
                    </a>

                    <a href="https://linkedin.com" target="_blank" className="hover:text-blue-500 transition">
                        <FaLinkedin />
                    </a>

                    <a href="https://instagram.com" target="_blank" className="hover:text-pink-500 transition">
                        <FaInstagram />
                    </a>

                    <a href="https://facebook.com" target="_blank" className="hover:text-blue-600 transition">
                        <FaFacebook />
                    </a>

                </div>

                {/* Divider */}
                <div className="w-40 h-px bg-gray-700"></div>

                {/* Copyright */}
                <p className="text-gray-500 text-sm text-center">
                    © {new Date().getFullYear()}  Heba. All Rights Reserved  | Built with React & Tailwind
                </p>

            </div>

        </footer>
    );
}