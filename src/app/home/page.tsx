import Image from 'next/image';
import '@/styles/intro.css'


export default function Aboutme () {
    let presentacion = `Welcome to my digital space! Armed with both a college and master's degree in biomedical engineering, I'm passionate about technology and innovative solutions. My roots are in biomedical engineering, but my current emphasis is on refining my programming expertise. I'm driven by a commitment to delivering seamless and user-friendly experiences. Join me as I navigate the convergence of biomedical engineering and digital innovation.`

    return (
        <div className="h-[calc(100svh-75px)] flex flex-col lg:flex-row">
            <div className="max-w-4xl h-full flex flex-col justify-center px-8">
                <h1 className="text-white text-8xl font-semibold">Hi, Im Guillermo Balastegui</h1> 
                <h2 className="text-4xl font-medium text-[#00abf0] my-6">Biomedical Software Engineer</h2>
                <p className='text-white text-2xl text-left'>{presentacion}</p>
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