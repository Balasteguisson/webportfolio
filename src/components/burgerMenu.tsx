import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export const pages = [
    { name: 'Home', href: '/home' },
    { name: 'About me', href: '/home/aboutme' },
    { name: 'Portfolio', href: '/home/portfolio' },
    { name: 'Contact', href: '/home/contact' }
]
const BurgerMenu = () => {
    const [isOpen, setIsOpen] = useState(false)

    const handleClick = () => {
        setIsOpen(!isOpen)
        console.log(isOpen)
    }
    const pathName = usePathname()

    return (
        
        <div className="relative">
            <div className="flex justify-center items-center" onClick={handleClick}>
                {!isOpen && <Bars3Icon className="burgerMenuIcon size-8 text-white" />}
            </div>
            <div className={`${isOpen ? 'visible' : 'hidden'} flex flex-col`}>
                <XMarkIcon onClick={handleClick} className='burgerMenuIcon size-8 text-white'></XMarkIcon>
            </div>
        </div>
    )
}

export default BurgerMenu
