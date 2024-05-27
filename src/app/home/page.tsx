import Image from 'next/image';



export default function Aboutme () {
    let presentacion = `Welcome to my digital space! Disciplined with both a college and master's degree in biomedical engineering, I'm passionate about technology and innovative solutions. My roots are grounded in biomedical engineering, and I'm specialized on the software field. I'm driven by a commitment to create robust, interoperable and optimized systems. Join me as I navigate the convergence of biomedical engineering and digital innovation.`

    return (
        <div id="aboutmediv" className="flex flex-grow w-full h-full bg-pink-500 flex-col lg:flex-row justify-center items-center">
            <div className="">
                <h1 className="">Hi, Im Guillermo Balastegui</h1> 
                <h2 className="">Biomedical Software Engineer</h2>
                <p className="">{presentacion}</p>
            </div>
            <div className="">
                <p>Imagen</p>
            </div>
        </div>
    )
}