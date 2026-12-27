import Card from "../components/Card"

const Trending = () => {

    return (
        <>
        <div className="px-8 py-3 text-2xl border-1 border-solid border-blue-500"><h3>Trending</h3></div>
        <div className="flex px-5 overflow-x-auto snap-x snap-mandatory overscroll-x-contain">
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
            <div className="shrink-0 snap-start"><Card/></div>
        </div>
        </>
        
    )
}

export default Trending