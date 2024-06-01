import CareerItem from "@/components/careerItem"

const experienceData = [
    {
        key: "p1",
        title: "Healthcare consultant",
        content: "Integration engine management Kafka (connector, streams, broker) development Camel K integrations development Java development",
        date: "10-2023 - Present",
        ref: ""
    },
    {
        key: "p2",
        title: "Healthcare consultant",
        content: "Integration engine management Kafka (connector, streams, broker) development Camel K integrations development Java development",
        date: "10-2023 - Present",
        ref: ""
    }
]

const educationData = [
    {
        key: "e1",
        title: "Biomedical",
        content: "",
        date: "",
        ref: ""
    }
]

const Career = () => {
    return (
        <>
            <div id="careerPage" className="hidden min-h-screen pt-28 w-full flex text-white flex-col lg:flex-row mx-12 pb-6">
                <div id="experienceColumn" className="lg:w-1/2  lg:mx-2 lg:mb-0 lg:overflow-y-auto mb-5">
                    <div id="experienceTitle" className="h-12  flex items-center px-6 text-2xl font-semibold">
                        Experience
                    </div>
                    <div id="experienceBox">
                        {
                            experienceData.map((item) => {
                                return (
                                    <CareerItem key={item.key} title={item.title} content={item.content} date={item.date} reference={item.ref}></CareerItem>
                                )
                            })
                        }
                    </div>
                </div>
                <div id="educationColumn" className="lg:w-1/2  lg:mx-2 lg:mt-0 lg:overflow-y-auto mt-5">
                    <div id="educationTitle" className="h-12  flex items-center px-6 text-2xl font-semibold">
                        Education
                    </div>
                    <div id="educationBox">
                        {
                            educationData.map((item) => {
                                return (
                                    <CareerItem key={item.key} title={item.title} content={item.content} date={item.date} reference={item.ref}></CareerItem>
                                )
                            })
                        }
                    </div>
                </div>

            </div>
            <div className="min-h-screen pt-28 w-full flex text-white items-center justify-center text-3xl mx-20 text-center">
                This page is under construction, come back to it soon, please.
            </div>
        </>
    )
}


export default Career