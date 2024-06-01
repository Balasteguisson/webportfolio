'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '../styles/navegacion.css'
import { } from '@heroicons/react/outline'
import { Bars3Icon } from '@heroicons/react/20/solid'
import { useState } from 'react'

export default function Header() {
    const pages = [
        { name: 'Home', href: '/home' },
        { name: 'About me', href: '/home/aboutme' },
        { name: 'Career', href:'/home/career'},
        { name: 'Portfolio', href: '/home/portfolio' },
        { name: 'Contact', href: '/home/contact' }
    ]

    const pathName = usePathname()
    const [isOpen, setIsOpen] = useState(false);
    const handleClick = () => {
        setIsOpen(!isOpen)
    }
    if (!isOpen) {
        return (
            <div id='header' className="flex fixed top-0 left-0 z-50 right-0  h-24 items-center justify-between px-16 text-white bg-customBackground-default">
                <p className="font-medium text-2xl lg:text-3xl">Guillermo.</p>
                <nav className='flex w-6/12 justify-end'>
                    <Bars3Icon className={`burgerMenuIcon lg:hidden size-8`} onClick={handleClick}></Bars3Icon>
                    <nav className="lg:flex hidden w-full justify-between items-center text-lg font-medium">
                        {pages.map((page) => {
                            var className = pathName === page.href ? 'navItemActive' : 'navItem'
                            return (
                                <Link className={`${className}`} key={page.name} href={page.href}>{page.name}</Link>
                            )
                        })}
                    </nav>
                </nav>
            </div>
        )
    } else if (isOpen) {
        return (
            <div id="smallNavHeader" className="flex flex-col z-100 items-center justify-center h-full w-full fixed bg-customBackground-default ">
                <div className='flex flex-col items-center justify-center h-full w-full mb-24'>
                <div>
                    <Bars3Icon className={`burgerMenuIcon lg:hidden size-10 text-white`} onClick={handleClick}></Bars3Icon>
                </div>
                <div className='mt-8'>
                    <nav className="w-full flex flex-col justify-between items-center text-2xl font-medium">
                        {pages.map((page) => {
                            var className = pathName === page.href ? 'navItemActive' : 'navItem'
                            return (
                                <Link className={`${className} text-white my-3`} key={page.name} href={page.href} onClick={handleClick}>{page.name}</Link>
                            )
                        })}
                    </nav>
                </div>
                </div>
            </div>
        )
    }
}