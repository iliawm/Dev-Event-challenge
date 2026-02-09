import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    return (
        <header>
            <nav>
                <Link href={"/"} className={"logo"}>
                    <Image height={24} width={24} src={"/icons/logo.png"} alt={"logo"}/>
                    <p>DevEvent</p>
                </Link>
                <ul>
                    <Link href={"/"}>Home</Link>
                    <Link href={"/"}>Events</Link>
                    <Link href={"/"}>Create Event</Link>
                </ul>
            </nav>
        </header>
    )
}
export default Navbar
