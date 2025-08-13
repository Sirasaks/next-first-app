
import Link from 'next/link'
import React from 'react'

export default function NavBarMain() {
    return (
        <nav>

            <div className="flex justify-center items-center gap-8 p-5 bg-blue-100">
                <Link href="/">HOME</Link>
                <Link href="/about">ABOUT</Link>
                <Link href="/contact">CONTACT</Link>
                <Link href="/faculty/artandsci">ART AND SCIENCE</Link>
            </div>
        </nav>
    )
}
