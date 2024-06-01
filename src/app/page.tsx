import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Link href="/home" className="h-12 flex items-center justify-center w-1/6 rounded-lg text-white hover:shadow-3xl hover:scale-105 transition-transform transform hover:text-text-hoverBlue">Go to main page</Link>
    </div>
    

  );
}