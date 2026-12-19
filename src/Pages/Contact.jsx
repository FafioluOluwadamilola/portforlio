import { ArrowUpRightIcon, Mail } from "lucide-react"
import { GitHubLogo, LinkedInLogo } from "@humanwhocodes/social-logos";
import BackgroundBlob from "../Components/BackgroundBlob"

const Contact = () => {
    return (
        <div className="h-185.75 relative overflow-hidden flex justify-center w-full py-40 ">

            <BackgroundBlob style={{ bottom: "-100px", right: "-150px" }} color="#7C3AED" delay={0} />
            <BackgroundBlob style={{ bottom: "30%", right: "5%" }} color="#7C3AED" delay={12} />
            <BackgroundBlob style={{ top: "-250px", left: "-100px" }} color="#22d3ee" delay={6} />


            <div className=" w-262.75 h-105.5 flex justify-center items-center  gap-15">

                {/* Contact content  */}
                <div className="flex w-123.5 h-105.5 flex-col items-left justify-between">

                    <h2 className="text-[12px] font-bold jetbrains-font header-color">CONTACT</h2>

                    <h1 className="heading-font text-[48px] font-bold">
                        Let's Build <span className="text-gradient">Something Amazing!</span>

                    </h1>

                    <p 
                        className="text-md text-[#6D5FA8] line-clamp-3 max-w-80 leading-7 main-font text-[16px]">
                        Open to full-time roles, contract projects, and interesting collaborations. I respond within 24 hours.

                    </p>

                    <div 
                        className="flex flex-col gap-3 text-[#6D5FA8] main-font text-[14px]">
                        <a
                            href="mailto:info4dammy@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="leading-5">

                            <div className="flex gap-2 items-center">
                                <div className="h-10 w-10 bg-[#7C3AED]/15 flex items-center justify-center rounded-full">
                                    <Mail className="h-4 w-4 text-[#7C3AED]"/>
                                </div> info4dammy@gmail.com
                            </div>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/fafioludaniel/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="leading-5">

                            <div className="flex gap-2 items-center">
                                <div className="h-10 w-10 bg-[#7C3AED]/15 flex items-center justify-center rounded-full">
                                    <LinkedInLogo className="h-4 w-4 text-[#7C3AED]" />
                                </div>
                                LinkedIn
                            </div>
                        </a>

                        <a 
                            href="https://github.com/FafioluOluwadamilola" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="leading-5">

                            <div className="flex gap-2 items-center">
                                <div className="h-10 w-10 bg-[#7C3AED]/15 flex items-center justify-center rounded-full">
                                    <GitHubLogo className="h-4 w-4 text-[#7C3AED]" />
                                </div>
                                github.com/fafioluoluwadamilola
                            </div>
                        </a>
                    </div>

                </div>


                {/* Contact Form */}
                <div className="flex justify-between flex-col gap-2">

                    <div className="flex gap-2">

                        <div className="flex flex-col gap-2 w-full">
                            <label>Name</label>
                            <input 
                                type="text" 
                                placeholder="John Doe" 
                                className="bg-[#E8E4FB]/40 border border-[#7C3AED]/15 rounded-2xl h-11.5 px-3 py-4 w-full" />
                        </div>

                        <div className="flex flex-col gap-2 w-full">
                            <label>Email</label>
                            <input 
                                type="email" 
                                placeholder="john.doe@example.com" 
                                className="bg-[#E8E4FB]/40 border border-[#7C3AED]/15 rounded-2xl h-11.5 px-3 py-4 w-full" />
                        </div>

                    </div>

                    <div>
                        <label>Subject</label>
                        <input 
                            type="text" 
                            placeholder="Subject" 
                            className="bg-[#E8E4FB]/40 border border-[#7C3AED]/15 rounded-2xl h-11.5 px-3 py-4 w-full" />

                        <label>Message</label>
                        <textarea 
                            placeholder="Your Message" 
                            className="bg-[#E8E4FB]/40 border border-[#7C3AED]/15 rounded-2xl p-2 w-full h-32"
                        ></textarea>

                    </div>


                    <button
                        className="w-40 flex gap-3 justify-center  bg-[#7c3aed] text-white rounded-full py-3 px-1 hover:opacity-90 transition-opacity"
                    >
                        Send message <ArrowUpRightIcon />
                    </button>


                </div>


            </div>
        </div>
    )
}

export default Contact