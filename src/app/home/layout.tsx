import Header from '@/components/header'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="layout" className="min-h-screen w-screen flex flex-col">
      <Header></Header>
      <div id='contentDiv' className='flex flex-grow w-full h-full mt-24'>{children}</div>
    </div>
  )
}
