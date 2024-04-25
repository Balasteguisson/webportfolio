import Image from 'next/image';
import '@/styles/intro.css'


export default function Aboutme () {
    let presentacion = `Welcome to my digital space! Armed with both a college and master's degree in biomedical engineering, I am deeply passionate about technology and innovative solutions. While my roots are in biomedical engineering, my current emphasis is on refining my programming expertise. I'm driven by a commitment to delivering seamless and user-friendly experiences. Join me as I navigate the convergence of biomedical engineering and digital innovation.`

    return (
        <div className="min-h-screen flex flex-col md:flex-row mb-16 items-center">
            <div className="bg-yellow-400 max-w-5xl p-10">
                <h1 className="text-white text-6xl font-semibold">Hi, Im Guillermo Balastegui</h1> 
                <h2 className="text-4xl font-medium text-[#00abf0]">Biomedical Software Engineer</h2>
                <p className='text-white'>{presentacion}</p>
            </div>
            <div className="w-3/4 flex place-content-center min-w-180">
                <Image
                    src="/portrait3.png"
                    alt="Guillermo's portrait."
                    width={950}
                    height={950}
                />
            </div>
        </div>
    )
}