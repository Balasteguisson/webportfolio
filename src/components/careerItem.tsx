import {CalendarIcon} from '@heroicons/react/20/solid'
import '@/styles/careerPage.css'
const CareerItem = (props) => {

    return (
        <div id="careerItem" className="relative pl-8">
            <div className="content relative p-6 border-careerBorder border-text-hoverBlue rounded-careerBorder mb-8">
                <div className="date flex flex-row items-center text-xl text-text-hoverBlue pb-2"><CalendarIcon className='text-white size-8 pr-2'></CalendarIcon>{props.date}</div>
                <h2 className='text-2xl font-bold'>{props.title}</h2>
                <p className='text-lg pt-2'>{props.content}</p>
            </div>
        </div>
    )
}

export default CareerItem