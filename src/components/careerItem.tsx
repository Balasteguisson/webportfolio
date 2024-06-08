import { CalendarIcon } from '@heroicons/react/20/solid'
import '@/styles/careerPage.css'
const CareerItem = (props) => {

    return (
        <div id="careerItem" className="relative lg:pl-8 pl-6">
            <div className="content relative p-6 border-careerBorder border-text-hoverBlue rounded-careerBorder mb-8">
                <div className={`date flex flex-row items-center text-xl text-text-hoverBlue pb-2 ${props.date == null ? "hidden" : "visibleº"}`}><CalendarIcon className='text-white size-8 pr-2'></CalendarIcon>{props.date}</div>
                <h2 className='lg:text-2xl font-bold text-lg'>{props.title}</h2>
                <p className='lg:text-lg pt-2'>{props.content}</p>
            </div>
        </div>
    )
}

export default CareerItem