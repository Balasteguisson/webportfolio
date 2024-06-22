import '@/app/globals.css'
import TechRow from '@/components/techRow'
import ProjectItem from '@/components/projectItem'
const frontEndRow = [
  {
    key: "fe1",
    title: 'HTML',
    icon: '/techIcons/htmlIcon.png',
    tonoCrom: 'html-center',
    section: 'Frontend'
  },
  {
    key: "fe2",
    title: "CSS",
    icon: "/techIcons/cssIcon.png",
    tonoCrom: 'css-center'
  },
  {
    key: "fe3",
    title: "JavaScript",
    icon: "/techIcons/javascriptIcon.png",
    tonoCrom: "js-center"
  },
  {
    key: "fe4",
    title: "React",
    icon: "/techIcons/reactIcon.png",
    tonoCrom: "react-center"
  },
  {
    key: "fe6",
    title: "TailwindCSS",
    icon: "/techIcons/tailwindIcon.png",
    tonoCrom: "tailwind-center"
  },
]

const backEndRow = [
  {
    key: "be1",
    title: "ExpressJS",
    icon: "/techIcons/expressjsIcon.png",
    tonoCrom: "express-center",
    section: 'BackEnd'
  },
  {
    key: "be2",
    title: "MySQL",
    icon: "/techIcons/mysqlIcon.png",
    tonoCrom: "mysql-center"
  },
  {
    key: "be3",
    title: "Node.js",
    icon: "/techIcons/nodejsIcon.png",
    tonoCrom: "nodejs-center"
  },
  {
    key: "be4",
    title: "Java",
    icon: "/techIcons/javaIcon.png",
    tonoCrom: "java-center"
  },
  {
    key: "be5",
    title: "Kafka",
    icon: "/techIcons/kafkaIcon.png",
    tonoCrom: "kafka-center"
  },
]

const frameworks = [
  {
    key: "fw1",
    title: "Next.js",
    icon: "/techIcons/nextjsIcon.png",
    tonoCrom: "nextjs-center",
    section: 'Frameworks'
  },
  {
    key: "fw2",
    title: "Expo",
    icon: "/techIcons/expojsIcon.png",
    tonoCrom: "expo-center"
  },
]

const estandares = [
  {
    key: "es1",
    title: "FHIR y HL7v2",
    icon: "/techIcons/fhirIcon.png",
    tonoCrom: "fhir-center",
    section: 'Standards'
  },
  {
    key: "es3",
    title: "DICOM",
    icon: "/techIcons/dicomIcon.png",
    tonoCrom: "dicom-center",
  },
]

const otros = [
  {
    key: "ot1",
    title: "OpenShift",
    icon: "/techIcons/openshiftIcon.png",
    tonoCrom: "openshift-center",
    section: 'Others'
  },
  {
    key: "ot2",
    title: "Docker",
    icon: "/techIcons/dockerIcon.png",
    tonoCrom: "docker-center"
  },
  {
    key: "ot3",
    title: "Kubernetes",
    icon: "/techIcons/kubernetesIcon.png",
    tonoCrom: "kubernetes-center"
  },
  {
    key: "ot4",
    title: "Git",
    icon: "/techIcons/gitIcon.png",
    tonoCrom: "git-center"
  }
]

const projects = [
  {
    title: "Clinical Decission Support System",
    description: "CDSS to help nurses prescript DM2, anticoagulant treated and vascular risk patients the right dose and drug. Given maximum score by Alicante University Judge.",
    image: "/projectImages/cdssImage.png"
  },
  {
    title: "Mobile Personal Health Record",
    description: "Personal mobile EHR to store patient's clinical data and share it with healthcare professionals using FHIR and CIE-10 standards.",
    image: "/projectImages/rpsImage.png"
  }

]

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 w-full flex text-white flex-col items-center">
      <div className="font-bold text-4xl mb-2 px-6">What <span className='text-text-hoverBlue'>can</span> I do?</div>
      <div className='flex w-full flex-col lg:flex-row justify-center'>
        <div className='flex flex-col w-full lg:mx-10 p-6 lg:p-0 lg:pt-6'>
          <p className="font-semibold text-xl mb-5 pb-1 border-b-white border-b-2">Technology Stack Overview</p>
          <TechRow content={frontEndRow}></TechRow>
          <TechRow content={backEndRow}></TechRow>
          <TechRow content={frameworks}></TechRow>
          <TechRow content={estandares}></TechRow>
          <TechRow content={otros}></TechRow>
        </div>


        <div className='w-full p-6 flex flex-col lg:p-0 lg:pt-6 lg:mr-10'>
          <p className="font-semibold text-xl mb-5 pb-1 border-b-white border-b-2">Projects</p>
          {projects.map((project) => {
            return <ProjectItem key={project.title} title={project.title} description={project.description} image={project.image}></ProjectItem>
          })}
        </div>
      </div>
      <div className="w-full text-white p-2 h-full flex justify-center items-end">
        <p>
        Icons courtesy of <a href="https://icons8.com" target="_blank" rel="noopener noreferrer" className="text-blue-400">icons8.com</a> and <a href="https://heroicons.com" target="_blank" rel="noopener noreferrer" className="text-blue-400">heroicons.com</a>
        </p>
      </div>
    </div>
  )








  // return (
  //   <div className="min-h-screen pt-28 w-full flex text-white items-center justify-center text-3xl mx-20 text-center">
  //           This page is under construction, come back to it soon, please.
  //       </div>
  // )
}
