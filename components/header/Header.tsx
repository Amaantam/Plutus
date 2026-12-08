'use client';

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
    const [stickyHeader, setStickyHeader] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setStickyHeader(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const nav = [
        { navItem: "About", navLink: "/about-us" },
        { navItem: "Investment", navLink: "/investment" },
        { navItem: "Portfolio", navLink: "/portfolio" },
        { navItem: "Media", navLink: "/media" },
        { navItem: "Career", navLink: "/career" },
        { navItem: "Contact", navLink: "/contact-us" },
    ];

    return (
        <header className="site-header">
            <div className={`bs-header ${stickyHeader ? 'bg-sticky' : ''}`}>
                <div className="cm-container">
                    <div className="header-wrap">

                        <div className="image-wrap desktop">
                            <Link href="/">
                                <Image
                                    src="/headerLogo.webp"
                                    alt="Logo"
                                    width={180}
                                    height={60}
                                    priority
                                />
                            </Link>
                        </div>

                        <div className="humburger">
                            <span className="menu"></span>
                            <span className="menu menu1"></span>
                            <span className="menu menu2"></span>
                        </div>

                        <nav>
                            <ul className="navbar">
                                <li>
                                    <div className="image-wrap mobile active">
                                        <Link href="/" data-page-transition>
                                            <Image
                                                src="/images/logo.svg"
                                                alt="Logo"
                                                width={180}
                                                height={60}
                                            />
                                        </Link>
                                    </div>
                                </li>

                                {nav.map((item, index) => (
                                    <li key={index} className="nav-item">
                                        <Link
                                            href={item.navLink}
                                            className="nav-links"
                                            data-page-transition
                                        >
                                            {item.navItem}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                    </div>
                </div>
            </div>
        </header>
    );
}