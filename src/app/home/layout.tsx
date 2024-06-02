import Header from '@/components/header'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div id="layout" className="min-h-screen w-screen flex flex-col">
      <Header></Header>
      <div id='contentDiv' className='flex w-full h-full overflow-x-hidden'>{children}</div>
    </div>
  )
}
