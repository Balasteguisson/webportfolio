import React from "react"
import Image from "next/image";

interface KnowledgeItemProps {
    icon: string;
    title: string;
    tonoCrom: string;
}

const KnowledgeItem: React.FC<KnowledgeItemProps> = ({icon, title, tonoCrom}) => {
    return(
        <div id="contenedoKnowledgeItem" className={`w-fit h-fit flex flex-col justify-center items-center`}>
            <div id="icon" className={`hover:bg-gradient-radial from-${tonoCrom} from-40% via-transparent to-transparent`}>
                <Image src={icon} alt="Html 5 icon by Icons8" width={100} height={100}></Image>
            </div>
            <div id="titulo">{title}</div>
        </div>
    )
}

export default KnowledgeItem