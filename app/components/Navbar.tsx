"use client"

import React from 'react'
import Link from 'next/link'
import { AiFillBug } from "react-icons/ai";
import { usePathname } from 'next/navigation';
import classnames from 'classnames';

const Navbar = () => {

    const currentPath = usePathname()
    // console.log(currentPath)

    const links = [
        { labels: "Dashboard", href: "/" },
        { labels: "Issues", href: "/issues" },
    ]


    return (
        <nav className="flex items-center border justify-between mb-5 px-5 h-14 ">
            <div className="w-[20%] flex items-center gap-5">

                <Link href="/" className="p-1 no-underline text-black">
                    <AiFillBug />
                </Link>

                <ul className="flex gap-6">
                    {links.map(link => <Link key={link.href}
                        href={link.href}
                        className={ classnames(
                            {
                                'text-zinc-900': link.href === currentPath,

                                'text-zinc-500': link.href !== currentPath,
                                'hover:text-zinc-800 transition-colors': true
                            }
                        )}
                    >{link.labels} </Link>)}
                </ul>
            </div>
        </nav>

    )
}

export default Navbar
