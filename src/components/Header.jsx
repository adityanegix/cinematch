import {Search} from "lucide-react"
import {UserRound} from "lucide-react"

const Header = () => {
    return  (
        <header className="flex items-center gap-4 px-8 py-4 h-16 justify-between sticky top-0 z-1">
            <svg xmlns="http://w3.org" viewBox="0 0 420 100" width="420" height="100" className="h-16">
                <defs>
                    <linearGradient id="cineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#FFFFFF" />
                    <stop offset="100%" stop-color="#FFFFFF" />
                    </linearGradient>
                    
                    <linearGradient id="matchGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#FFFFFF" />
                    <stop offset="100%" stop-color="#FFFFFF" />
                    </linearGradient>
                </defs>

                <a href=""><text x="65" y="65" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" letter-spacing="-0.8">
                    <tspan font-weight="700" fill="#FF0000">Cine</tspan><tspan font-weight="400" fill="#FFFFFF">Match</tspan>
                </text></a>
            </svg>
            <div className="grow flex justify-around">
                <a href="">Movies</a>
                <a href="">Shows</a>
                <a href="">Your Watchlist</a>
            </div>
            <form className="mr-8 h-16 flex items-center gap-2 search-form" method="get" role="search">
                <input 
                    type="search" 
                    name="q" 
                    placeholder="Search..." 
                    aria-label="Search through site content"
                    required
                    className="h-8 p-2 border border-solid border-gray-500 rounded-full"
                />
                <button type="submit" className="bg-[#FF0000] h-8 px-3 py-1 border border-solid border-gray-500 rounded-full"><Search /></button>
                </form>
            <a href=""><UserRound/></a>
        </header>
    )
}

export default Header