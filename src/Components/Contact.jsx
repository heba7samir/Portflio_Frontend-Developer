
import { motion } from "framer-motion";
import {
    FaWhatsapp,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaEnvelope,
} from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";

import { useState } from "react";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText("hebabebosamir1999@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const links = [
        {
            name: "WhatsApp",
            icon: <FaWhatsapp />,
            url: "https://wa.me/201554665623",
            color: "text-green-500",
            hover: "hover:border-green-500/50 hover:shadow-green-500/30",
        },
        {
            name: "Facebook",
            icon: <FaFacebook />,
            url: "https://www.facebook.com/share/1DcBeVydVw/?mibextid=wwXIfr",
            color: "text-blue-600",
            hover: "hover:border-blue-600/50 hover:shadow-blue-600/30",
        },
        {
            name: "Instagram",
            icon: <FaInstagram />,
            url: "https://www.instagram.com/hebaa_samiir?igsh=ZHZ5YzQ2OXZhYXI2&utm_source=qr",
            color: "text-pink-500",
            hover: "hover:border-pink-500/50 hover:shadow-pink-500/30",
        },
        {
            name: "LinkedIn",
            icon: <FaLinkedin />,
            url: "https://www.linkedin.com/in/heba-samir-257413195?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
            color: "text-blue-500",
            hover: "hover:border-blue-500/50 hover:shadow-blue-500/30",
        },
        {
            name: "Email",
            icon: <FaEnvelope />,
            url: "mailto:hebabebosamir1999@gmai.com",
            color: "text-red-400",
            hover: "hover:border-red-400/50 hover:shadow-red-400/30",
            action: true,
        },
        {
            name: "Phone",
            icon: <FaPhoneAlt />,
            url: "tel:+201069043539",
            color: "text-green-400",
            hover: "hover:border-green-400/50 hover:shadow-green-400/30",
            action: true,
        },
    ];

    return (
        <section id="contact" className="py-24 px-6 bg-[#020617] text-white">

            <div className="max-w-5xl mx-auto text-center">

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold mb-4"
                >
                    Let’s Connect
                </motion.h2>

                <p className="text-gray-400 mb-10">
                    Feel free to reach out on any platform 👇
                </p>

                {/* Copy Email Button */}
                <button
                    onClick={copyEmail}
                    className="mb-14 px-6 py-2 rounded-full bg-blue-500 hover:bg-blue-600 transition"
                >
                    {copied ? "Email Copied ✔" : "Copy Email"}
                </button>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                    {links.map((item, i) => (
                        <motion.a
                            key={i}
                            href={ item.url}
                            onClick={item.action ? copyEmail : undefined}
                            target={item.action ? undefined : "_blank"}
                            rel="noreferrer"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.08, y: -5 }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                            className={`relative group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-3 overflow-hidden transition ${item.hover}`}
                        >

                            {/* Glow background */}
                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />

                            {/* Icon */}
                            <div className={`text-4xl ${item.color} group-hover:scale-110 transition relative z-10`}>
                                {item.icon}
                            </div>

                            {/* Name */}
                            <p className="text-gray-300 group-hover:text-white transition relative z-10">
                                {item.name}
                            </p>

                        </motion.a>
                    ))}

                </div>

            </div>
        </section>
    );
}