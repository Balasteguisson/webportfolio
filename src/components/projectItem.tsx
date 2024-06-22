import Image from 'next/image';
import React from 'react';

interface ProjectItemProps {
    title: string;
    image: string;
    description: string;
}

const ProjectItem: React.FC<ProjectItemProps> = ({ title, image, description }) => {
    return (
        <div className="techRow border-l-text-hoverBlue border-l-4 my-2 max-w-full pt-1">
            <div className="rowTitle font-semibold text-text-hoverBlue text-2xl mb-4 border-text-hoverBlue pl-2">{title}</div>
            <div className="flex lg:flex-row-reverse flex-col pb-2">
                <p className='px-2 flex'>{description}</p>
                <div className="image-container" style={{ maxHeight: '500px', minWidth: '250px' }}>
                    <Image src={image} alt={title} height={500} width={500} layout='responsive' className="pl-2" />
                </div>
            </div>

        </div>
    );
};

export default ProjectItem;