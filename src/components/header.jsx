import {Search} from "lucide-react"

const Header = () => {
    return  (
        <header className="flex items-center gap-4 px-8 py-4 h-16 justify-between border-1 border-solid border-blue-500">
            <svg xmlns="http://w3.org" viewBox="0 0 420 100" width="420" height="100" className="h-16 border-1 border-solid border-blue-500">
                <defs>
                    <linearGradient id="slateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#334155" />
                    <stop offset="100%" stop-color="#0F172A" />
                    </linearGradient>
                    
                    <linearGradient id="signalGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#0284C7" />
                    <stop offset="100%" stop-color="#38BDF8" />
                    </linearGradient>
                </defs>

                <a href=""><text x="65" y="65" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" letter-spacing="-0.8">
                    <tspan font-weight="700" fill="#0F172A">Slate</tspan><tspan font-weight="400" fill="#0284C7">Signal</tspan>
                </text></a>
            </svg>
            <div className="flex-grow-1 flex justify-around border-1 border-solid border-blue-500">
                <a href="">Movies</a>
                <a href="">Shows</a>
                <a href="">Your Library</a>
            </div>
            <form className="h-16 flex items-center gap-2 search-form border-1 border-solid border-blue-500" method="get" role="search">
                <input 
                    type="search" 
                    name="q" 
                    placeholder="Search..." 
                    aria-label="Search through site content"
                    required
                    className="h-8 p-2 border-1 border-solid border-black-500 rounded-full"
                />
                <button type="submit" className="h-8 px-3 py-1 border-1 border-solid border-black-500 rounded-full"><Search /></button>
                </form>
            <a href=""><img src="https://media.istockphoto.com/id/2171382633/vector/user-profile-icon-anonymous-person-symbol-blank-avatar-graphic-vector-illustration.jpg?s=612x612&w=0&k=20&c=ZwOF6NfOR0zhYC44xOX06ryIPAUhDvAajrPsaZ6v1-w=" alt="Profile Picture" 
            className="h-16 w-auto   border-1 border-solid border-blue-500"/></a>
        </header>
    )
}

export default Header