import React from "react";
export default function About() {
    return (
        <>
            <div className="flex flex-col h-[44vh] gap-4 justify-center items-center text-white">
                <div className="font-bold text-5xl flex gap-2 justify-center items-center">About Us</div>
                <p className="mx-20 text-center">
                    Welcome to "Buy Me Chai," a platform dedicated to making a positive impact through small acts of kindness. Our mission is to connect generous individuals with those in need, allowing anyone to contribute towards meaningful causes. Whether it's providing a warm meal, supporting education, or aiding healthcare initiatives, every donation helps create a better world. Join us in spreading warmth and compassion, one cup of chai at a time.
                </p>
            </div>
            <div>
                How it Works:
                <div className="bg-white h-0.5 opacity-10"></div>
                <div className="text-white container justify-around items-center mx-auto my-8">
                    <h1 className="font-bold text-center my-8">Our Process</h1>
                    <div className="flex gap-5 mt-4 justify-between px-10">
                        <div className="item space-y-3 flex flex-col items-center justify-center">
                            <img className="rounded-full text-black" width={88} src="/step1.gif" alt="" />
                            <p className="font-bold">Choose a Cause</p>
                            <p className="text-center"> Browse through various causes and select one that resonates with you.</p>
                        </div>
                        <div className="item space-y-3 flex flex-col items-center justify-center">
                            <img className="rounded-full text-black" width={88} src="/step2.gif" alt="" />
                            <p className="font-bold">Make a Donation</p>

                            <p className="text-center"> Use our secure platform to make a donation of any amount you wish.</p>
                        </div>
                        <div className="item space-y-3 flex flex-col items-center justify-center">

                            <img className="rounded-full text-black" width={88} src="/step3.gif" alt="" />
                            <p className="font-bold">See the Impact</p>
                            <p className="text-center"> Receive updates on how your contribution is making a difference.</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white h-0.5 opacity-10"></div>
                <div className="text-white container flex flex-col justify-center items-center mx-auto mb-8">
                    <h1 className="font-bold text-center my-8">Get Involved</h1>
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/h6lHUn20J5g?si=Yq8wV5ShOvqx0cbU" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

                </div>
            </div>
        </>
    );
}