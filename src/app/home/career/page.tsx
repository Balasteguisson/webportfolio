import CareerItem from "@/components/careerItem"
import '@/styles/careerPage.css'

const experienceData = [
    {
        key: "p1",
        title: "Healthcare consultant",
        content: "The role involves managing the integration engine, including the development and maintenance of Kafka components such as connectors, streams, and brokers. It also includes developing integrations using Camel K and handling various aspects of Java development to support these integrations.",
        date: "2023 - Present",
        ref: ""
    },
    {
        key: "p2",
        title: "Implant Consultant and Analyst",
        content: "The role involved analyzing and testing software, training medical professionals, generating SQL queries for HIS, LIS, PACS, and MIRTH systems, troubleshooting C# application issues, assisting in application migration and deployment, transitioning from ICD-9 to ICD-10 standards, and developing and automating system procedures.",
        date: "2022 - 2023",
        ref: ""
    },
    {
        key: "p3",
        title: "BI Trainee",
        content: "The internship with the BI team involves supporting SQL procedures validation and development, SSIS validation and development, and PowerBI scheme development.",
        date: "2023 - 2023",
        ref: ""
    },
    {
        key: "p4",
        title: "Technical Specialist",
        content: "As part of the Spanish team on the project, responsibilities included developing the digital training program for nursing professionals, analyzing the project's dissemination on social media, creating reports and presentations, directing scenario recordings, and coordinating with teams from other European universities.",
        date: "2022 - 2022",
        ref: ""
    },
    {
        key: "p5",
        title: "Biomedical Software Engineer Internship",
        content: "Developed a multi-platform clinical decision support application for medication prescribing to chronic patients in collaboration with hospital nurses. Tasks involved developing the user interface, creating the SQL database, implementing the application using HTML, CSS, JS (Node.js), and incorporating artificial intelligence for medication prescription.",
        date: "2021 - 2022",
        ref: ""
    },
    {
        key: "p6",
        title: "Biomedical Engineer Internship",
        content: "In the biomedicine team, I analyzed optimal placements for motion and EMG sensors on the arm and developed software for processing signals from both types. Responsibilities included reviewing literature for sensor placement decisions, developing signal processing software using Matlab and Python, and coordinating with the software and electronics team.",
        date: "2021 - 2021",
        ref: ""
    }
]

const educationData = [
    {
        key: "e1",
        title: "Masters Degree in Biomedical Engineering",
        content: "International University of Valencia",
        date: "2018-2022",
        ref: ""
    },
    {
        key: "e2",
        title: "College Degree in Biomedical Engineering",
        content: "Alicante's University",
        date: "2022-2023",
        ref: ""
    },
    {
        key: "e3",
        title: "English Language",
        content: "Fluent"
    },
    {
        key: "e4",
        title: "Spanish Language",
        content: "Native"
    }
]

const Career = () => {
    return (
        <>
            <div id="careerPage" className="min-h-screen pt-28 w-full flex flex-col items-center text-white lg:mx-12 mx-4 pb-20">
                <h2 id="careerPageHeading" className="font-bold text-4xl mb-4">My Career <span className="text-text-hoverBlue">Path</span></h2>
                <div id="careerPathRow" className="flex flex-col lg:flex-row gap-20">
                    <div id="experienceColumn" className="lg:w-1/2  lg:mx-2 lg:mb-0 lg:overflow-y-auto mb-5 flex-auto overflow-visible">
                        <div id="experienceTitle" className="h-12  flex items-center px-8 text-2xl font-semibold">
                            Experience
                        </div>
                        <div id="experienceBox" className="border-l-careerBorder border-l-text-hoverBlue">
                            {
                                experienceData.map((item) => {
                                    return (
                                        <CareerItem key={item.key} title={item.title} content={item.content} date={item.date} reference={item.ref}></CareerItem>
                                    )
                                })
                            }
                        </div>
                    </div>
                    {/* ------------------------------------------------------ */}
                    <div id="educationColumn" className="lg:w-1/2  lg:mx-2 lg:mt-0 lg:overflow-y-auto mt-5 flex-auto">
                        <div id="educationTitle" className="h-12  flex items-center px-8 text-2xl font-semibold">
                            Education
                        </div>
                        <div id="educationBox" className="border-l-careerBorder border-l-text-hoverBlue">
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
            </div>


            {/* <div className="min-h-screen pt-28 w-full hidden text-white items-center justify-center text-3xl mx-20 text-center">
                This page is under construction, come back to it soon, please.
            </div> */}
        </>
    )
}


export default Career