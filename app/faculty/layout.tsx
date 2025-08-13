import NavBarFac from '@/components/์NavBarFac';
import React from 'react'

export default function layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <NavBarFac />
            <h1 className='text-4xl text-center text-red-900 font-bold p-5'>
                Faculty
            </h1>
            {children}
        </div>
    )
}
