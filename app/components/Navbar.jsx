"use client";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 700,
                                fontSize: "clamp(24px, 3vw, 32px)",
                                lineHeight: "100%",
                                letterSpacing: "0px",
                                color: "#180F4F",
                                textDecoration: "none",
                            }}
                        >
                            <img src="/images/logo.png"></img>
                        </a>
                    </div>
                    <nav className="hidden lg:flex items-center gap-10">
                        <a
                            href="/"
                            className="flex items-center gap-1 text-gray-700 hover:text-[#180F4F] transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Showcase
                            <ChevronDown size={16} />
                        </a>
                        <a
                            href="/"
                            className="text-gray-700 hover:text-[#180F4F] transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            About Us
                        </a>
                        <a
                            href="/"
                            className="text-gray-700 hover:text-[#180F4F] transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Case Studies
                        </a>
                        <a
                            href="/"
                            className="text-gray-700 hover:text-[#180F4F] transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Blog
                        </a>
                        <a
                            href="/"
                            className="text-gray-700 hover:text-[#180F4F] transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Contact
                        </a>
                    </nav>
                    <div className="hidden lg:flex items-center gap-6">
                        <button
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 500,
                                fontSize: "16px",
                                lineHeight: "24px",
                                color: "#180F4F",
                                cursor:"pointer"
                            }}
                        >
                            Login
                        </button>
                        <button
                            className="bg-[#FDE105] hover:bg-yellow-400 px-6 py-3 rounded-xl transition"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 500,
                                fontSize: "16px",
                                lineHeight: "24px",
                                color: "#180F4F",
                                cursor:"pointer"
                            }}
                        >
                            Get a Demo
                        </button>
                    </div>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-[#180F4F]"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                <div
                    className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[500px] py-4" : "max-h-0"
                        }`}
                >
                    <div className="flex flex-col gap-4 border-t pt-4">

                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Showcase
                        </a>

                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            About Us
                        </a>

                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Case Studies
                        </a>

                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Blog
                        </a>

                        <a
                            href="/"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 400,
                                fontSize: "16px",
                                lineHeight: "34px",
                            }}
                        >
                            Contact
                        </a>

                        <button
                            className="text-left"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 500,
                                fontSize: "16px",
                                lineHeight: "24px",
                                color: "#180F4F",
                                cursor:"pointer"
                            }}
                        >
                            Login
                        </button>

                        <button
                            className="w-full bg-[#FDE105] py-3 rounded-xl mt-2"
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                                fontWeight: 500,
                                fontSize: "16px",
                                lineHeight: "24px",
                                color: "#180F4F",
                                cursor:"pointer"
                            }}
                        >
                            Get a Demo
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}