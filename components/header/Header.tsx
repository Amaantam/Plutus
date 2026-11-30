
import Link from "next/link";
import Image from "next/image";

export default function Header() {


    const nav = [
        {
            navItem: "About",
            navLink: "/about-us",
        },
        {
            navItem: "Investment",
            navLink: "/investment",
        },
        {
            navItem: "Portfolio",
            navLink: "/portfolio",
        },
        {
            navItem: "Media",
            navLink: "/media",
        },
        {
            navItem: "Career",
            navLink: "/career",
        },
        {
            navItem: "Contact",
            navLink: "/contact",
        },
    ];



    return (
        <header>
            <div className="bs-header">
                <div className="cm-container">
                    <div className="header-wrap">

                        {/* Desktop Logo */}
                        <div
                            className="image-wrap desktop"
                            data-aos-offset="100"
                            data-aos="fade-in"
                            data-aos-duration="600"
                            data-aos-delay="100"
                        >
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

                        {/* Hamburger */}
                        <div className="humburger">
                            <span className="menu"></span>
                            <span className="menu menu1"></span>
                            <span className="menu menu2"></span>
                        </div>

                        {/* Navigation */}
                        <nav>
                            <ul className="navbar">

                                {/* Mobile Logo */}
                                <li>
                                    <div
                                        className="image-wrap mobile active"
                                        data-aos-offset="100"
                                        data-aos="fade-in"
                                        data-aos-duration="600"
                                        data-aos-delay="100"
                                    >
                                        <Link href="/">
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
                                    <li
                                        key={index}
                                        data-aos-offset="100"
                                        data-aos="fade-in"
                                        data-aos-duration="600"
                                        data-aos-delay="100"
                                        className="nav-item"
                                    >
                                        <Link href={item.navLink} className="nav-links">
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
