'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '../styles/navegacion.css'
import { } from '@heroicons/react/outline'
import { Bars3Icon } from '@heroicons/react/20/solid'
import { useState } from 'react'

const pages = [
  { name: 'Home', href: '/home' },
  { name: 'About me', href: '/home/aboutme' },
  { name: 'Career', href: '/home/career'},
  { name: 'Portfolio', href: '/home/portfolio' },
  { name: 'Contact', href: '/home/contact' }
]

export default function PortfolioNavigation() {
  const pathName = usePathname()
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className='flex w-5/12 justify-end'>
      <Bars3Icon className={`${!isOpen ? 'text-red-500':'text-green-500'} burgerMenuIcon lg:hidden size-8`} onClick={handleClick}></Bars3Icon>
      <nav className="lg:flex hidden w-full bg-green-700 justify-between items-center">
        {pages.map((page) => {
          var className = pathName === page.href ? 'navItemActive' : 'navItem'
          return (
            <Link
              className={`${className}`}
              key={page.name}
              href={page.href}
            >
              {page.name}
            </Link>
          )
        })}
      </nav>
    </nav>
  )
}