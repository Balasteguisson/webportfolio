import Image from "next/image";

export default function TextDisplayer(paragraph) {

        paragraph = paragraph.paragraph
        const side = paragraph.key % 2 == 0 ? true : false
        return (
            <div key={paragraph.key} className={`flex h-auto  lg:mx-20 lg:p-6 my-5 text-white ${side ? 'lg:flex-row-reverse' : 'lg:flex-row'} flex-col justify-center items-center mx-5 p-5 hover:shadow-3xl hover:scale-105 transition-transform transform overflow-x-hidden z-0`}>
                <div className="flex flex-col lg:w-1/2">
                    <h1 className="mb-5 text-2xl font-semibold border-b-4 border-b-text-hoverBlue">{paragraph.title}</h1>
                    <p>{paragraph.text}</p>
                </div>
                <div className={`lg:w-1/2 flex justify-center items-center ${paragraph.image == undefined ? 'hidden' : 'visible'} mt-4`}>
                    <Image src={paragraph.image} width={300} height={250} alt={paragraph.imagealt} className="rounded-2xl z-0"></Image>
                </div>
            </div>
        );
    }
/* 
className={`flex h-auto rounded-2xl lg:mx-20 lg:p-6 my-5 text-white border-text-hoverBlue border-4 ${side ? 'lg:flex-row-reverse': 'lg:flex-row'} flex-col justify-center items-center mx-5 p-5`} */