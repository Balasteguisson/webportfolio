import KnowledgeItem from "./knowledgeItem";
import '../styles/techRow.css';
const TechRow = ({ content }) => {
    return (
        <div className="techRow border-l-text-hoverBlue border-l-4 my-2 max-w-full pt-1">
            <div className="rowTitle font-semibold text-text-hoverBlue text-2xl mb-4 border-text-hoverBlue pl-2">{content[0].section}</div>
            <div className='flex flex-row justify-around my-4 flex-wrap items-center'>{
                content.map((item) => {
                    return <KnowledgeItem icon={item.icon} key={item.key} title={item.title} tonoCrom={item.tonoCrom} />
                })
            }
            </div>
        </div>
    )
}

export default TechRow;