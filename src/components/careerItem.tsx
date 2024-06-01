const CareerItem = (props) => {

    return (
        <div className="careerItem">
            <div className="content">
                <p>{props.title}</p>
                <p>{props.date}</p>
                <p>{props.content}</p>
            </div>
        </div>
    )
}

export default CareerItem