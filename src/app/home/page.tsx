import Image from 'next/image';
import '@/styles/intro.css'


export default function Aboutme () {
    let presentacion = `Welcome to my digital space! Disciplined with both a college and master's degree in biomedical engineering, I'm passionate about technology and innovative solutions. My roots are grounded in biomedical engineering, and I'm specialized on the software field. I'm driven by a commitment to create robust, interoperable and optimized systems. Join me as I navigate the convergence of biomedical engineering and digital innovation.`

    return (
        <div className="h-screen flex flex-col lg:flex-row">
            <div className="max-w-4xl h-full flex flex-col justify-center px-8">
                <h1 className="text-white text-2xl font-semibold sm:text-8l">Hi, Im Guillermo Balastegui</h1> 
                <h2 className="text-lg font-medium text-[#00abf0] my-6 sm:text-4l">Biomedical Software Engineer</h2>
                <p className='text-white text-base text-left sm:text-2xl'>{presentacion}</p>
            </div>
            <div className="flex flex-col min-w-180 h-full justify-center lg:shrink-0">
                <Image
                    src="/portrait3.png"
                    alt="Guillermo's portrait."
                    width={950}
                    height={950}
                    className="max-h-950 shrink-0"
                />
            </div>
        </div>
    )
}