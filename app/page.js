import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <>
      <div className="flex flex-col h-[44vh] gap-4 justify-center items-center text-white">
        <div className="font-bold text-5xl flex gap-2 justify-center items-center">Buy me Chai <span><img src="/tea.gif" alt="" width={40} height={40} /></span></div>
        <p>
          Support our cause by donating through this platform. Every contribution
          makes a difference!
        </p>
        <div className="flex gap-4">
          <Link href="/login">
            <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-xl">Start Here</button>
          </Link>
          <Link href="/about">
          <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-xl">Read more</button>
          </Link>
        </div>
      </div>
      <div>
        <div className="bg-white h-0.5 opacity-10"></div>
        <div className="text-white container justify-around items-center mx-auto my-8">
          <h1 className="font-bold text-center my-8">Featured Donations</h1>
          <div className="flex gap-5 mt-4 justify-between px-10">
            <div className="item space-y-3 flex flex-col items-center justify-center">
              <img className="rounded-full text-black" width={88} src="/man.gif" alt="" />
              <p className="font-bold">Fund the Yourself</p>
              <p className="text-center">
                Your donation causes direct impact by empowering individuals
                to improve their lives.
              </p>
            </div>
            <div className="item space-y-3 flex flex-col items-center justify-center">
              <img className="rounded-full text-black" width={88} src="/man.gif" alt="" />
              <p className="font-bold">Fund the cause</p>
              <p className="text-center">
                Your donation will help provide clean water to communities in need.
              </p>
            </div>            
            <div className="item space-y-3 flex flex-col items-center justify-center">
              <img className="rounded-full text-black" width={88} src="/man.gif" alt="" />
              <p className="font-bold">Help the Needy</p>
              <p className="text-center">
                Funds will be used to support underprivileged children with
                education and healthcare.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white h-0.5 opacity-10"></div>
        <div className="text-white container flex flex-col justify-center items-center mx-auto mb-8">
          <h1 className="font-bold text-center my-8">Learn More About Us</h1>
          <iframe width="560" height="315" src="https://www.youtube.com/embed/h6lHUn20J5g?si=Yq8wV5ShOvqx0cbU" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>

    </>
  );
}
