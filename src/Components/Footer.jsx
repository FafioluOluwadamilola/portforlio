import { GitHubLogo, LinkedInLogo } from "@humanwhocodes/social-logos"
import { Mail } from "lucide-react"

const Footer = () => {
  return (
    <div className="h-20 w-full bg-blur border-t border-[#0000001A] bg-transparent backdrop-blur-sm">

      {/* Footer content goes here */}
      <div className="flex justify-between items-center h-full max-w-6xl mx-auto px-4 ">

        <div className="text-lg font-semibold tracking-wide heading-font">
          Dammy.dev
        </div>

        <div className="text-[#6d5fa8] text-sm">
          © 2025 — Built with React + TailwindCSS + Motion
        </div>

        <div className="flex gap-6">
          <a
            href="mailto:info4dammy@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="leading-5">

            <div className="flex gap-2 items-center">
              <div className="h-10 w-10 bg-[#7C3AED]/15 flex items-center justify-center rounded-full">
                <Mail className="h-4 w-4 text-[#7C3AED]" />
              </div> 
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
            </div>
          </a>
        </div>

      </div>
    </div>
  )
}

export default Footer