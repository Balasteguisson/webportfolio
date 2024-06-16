import '@/app/globals.css'
import TechRow from '@/components/techRow'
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
  ]

export default function Projects() {
  return (
    <div className="min-h-screen pt-24 w-full flex text-white flex-col items-center">
      <div className="font-bold text-4xl mb-4">What <span className='text-text-hoverBlue'>technologies</span> I can use?</div>
      <div className='flex w-full flex-col lg:flex-row justify-center lg:w-1/2'>
        <div className='flex flex-col w-full lg:mx-10 p-6 lg:p-0'>
          <TechRow content={frontEndRow}></TechRow>
          <TechRow content={backEndRow}></TechRow>
          <TechRow content={frameworks}></TechRow>
          <TechRow content={estandares}></TechRow>
          <TechRow content={otros}></TechRow>
          


        </div>

        {/* <div className='lg:w-1/2 bg-green-800'>Projects</div> */}
      </div>

    </div>
  )








  // return (
  //   <div className="min-h-screen pt-28 w-full flex text-white items-center justify-center text-3xl mx-20 text-center">
  //           This page is under construction, come back to it soon, please.
  //       </div>
  // )
}
