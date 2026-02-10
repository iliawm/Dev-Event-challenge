"use client"
import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";

const Navbar = () => {
    const handleNavClick = (linkName: string) => {
        posthog.capture('nav_link_clicked', {
            link_name: linkName,
            link_location: 'header',
        });
    };

    return (
        <header>
            <nav>
                <Link href={"/"} className={"logo"} onClick={() => handleNavClick('logo')}>
                    <Image height={24} width={24} src={"/icons/logo.png"} alt={"logo"}/>
                    <p>DevEvent</p>
                </Link>
                <ul>
                    <Link href={"/"} onClick={() => handleNavClick('Home')}>Home</Link>
                    <Link href={"/"} onClick={() => handleNavClick('Events')}>Events</Link>
                    <Link href={"/"} onClick={() => handleNavClick('Create Event')}>Create Event</Link>
                </ul>
            </nav>
        </header>
    )
}
export default Navbar
