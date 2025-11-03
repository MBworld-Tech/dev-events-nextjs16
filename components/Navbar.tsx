import Image from "next/image"
import Link from "next/link"


export const Navbar = () => {
  return (
    <header>
        <nav>
            <Link href='/' className="logo">
                <Image src="/icons/logo.png" alt="logo" width={24} height={24} />

                <p>DevEvents</p>
            </Link>

            <ul>
                <Link href="/">Home</Link>
                <Link href="/">Events Hub</Link>
                <Link href="/">Create Events</Link>
            </ul>
        </nav>
    </header>
  )
}
