'use client'
import Image from 'next/image';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';


// para poder configurar tamaño de los icons
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false


export default function Aboutme() {
    let presentacion = `Welcome to my digital space! Disciplined with both a college and master's degree in biomedical engineering, I'm passionate about technology and innovative solutions. My roots are grounded in biomedical engineering, and I'm specialized on the software field. I'm driven by a commitment to create robust, interoperable and optimized systems. Join me as I navigate the convergence of biomedical engineering and digital innovation.`

    return (
        <div id="aboutmediv" className="min-h-screen pt-24 w-full flex flex-col lg:flex-row justify-between items-center text-white max-h-screen lg:overflow-hidden">
            <div className="lg:w-1/2 lg:pl-16 max-w-2xl px-8 2xl:max-w-4xl mt-5">
                <h1 className="text-4xl font-bold mb-5 lg:text-6xl">Hi, Im Guillermo Balastegui</h1>
                <h2 className="text-2xl font-semibold mt-5 mb-2 lg:text-4xl text-text-hoverBlue">Biomedical Software Engineer</h2>
                <p className=" text-lg 2xl:text-xl">{presentacion}</p>
            </div>
            <div id="socialLinks" className='w-full flex lg:fixed lg:bottom-10 lg:justify-start lg:pl-16 justify-center pt-6'>
                <Link href={"https://www.linkedin.com/in/guillermobalasteguigarcia/"}><FontAwesomeIcon icon={faLinkedin} size='3x' className='pr-5 hover:text-text-hoverBlue transition-all duration-300' /></Link>
                {/* <Link href={"https://x.com/Balas75"}><FontAwesomeIcon icon={faXTwitter} size='3x' className='pl-5' /></Link> */}
            </div>   
            <div id="aboutmeimage" className="lg:w-1/2 -mt-1 pr-5 lg:pr-0">
                <Image className="bg-transparent" src="/GuilleEdit2.png" width={700} height={700} alt='Retrato del autor'></Image>
            </div>

        </div>
    )
}