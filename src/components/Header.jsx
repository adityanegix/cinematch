import {Search} from "lucide-react"
import {UserRound} from "lucide-react"

const Header = () => {
    return  (
        <header className="flex items-center gap-4 px-8 py-4 h-16 justify-between sticky top-0 z-1">
            <a href=""><div className="flex font-metal text-3xl mx-8"><h1 className="text-[#FF0000]">Cine</h1><h1>Match</h1></div></a>
            <div className="grow flex justify-around font-grotesk font-medium">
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