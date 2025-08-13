import Link from 'next/link'
import React from 'react'

export default function NavBarFac() {
    return (
        <nav>

            <div className="flex justify-center items-center gap-8 p-5 bg-blue-100">
                <Link className="hover:font-bold" href="/faculty/artandsci">ArtSci</Link>
                <Link className="hover:font-bold" href="/faculty/business">Business</Link>
                <Link className="hover:font-bold" href="/faculty/engineer">Engineer</Link>
                <Link className="hover:font-bold" href="/faculty/law">Law</Link>
            </div>
        </nav>
    )
}
