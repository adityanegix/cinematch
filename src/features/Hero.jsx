const Hero = () => {
    return (
        <div className="flex flex-wrap-reverse justify-center items-center border-1 border-solid border-blue-500 min-h-[65vh] w-full">
            <div className="flex flex-col justify-center items-center border-1 border-solid border-blue-500 min-h-[65vh] w-1/2">
                <div className="flex justify-center items-center min-h-[32.5vh] w-full p-8 border-1 border-solid border-blue-500">
                    <p>Cherries</p>
                </div>
                <div className="flex flex-col justify-around items-center gap-0.1 min-h-[32.5vh] w-full p-8 border-1 border-solid border-blue-500">
                    <div className="flex gap-4"><p>Rating 4/5</p><p>2026</p><p>PG-13</p></div>
                    <div className="flex gap-4"><p>Action</p><p>Adventure</p></div>
                    <div><p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nesciunt beatae amet inventore quidem magni ratione, eos ipsum quas repellendus, explicabo molestias incidunt maiores aspernatur consectetur ducimus doloremque obcaecati eveniet voluptates.</p></div>
                    <div className="flex gap-24">
                        <button className="border-1 border-solid border-blue-500 px-4 py-2 rounded-full">Add to Library</button>
                        <button className="border-1 border-solid border-blue-500 px-4 py-2 rounded-full">More Info</button>
                    </div>
                </div>
            </div>
            <img src="https://images.unsplash.com/photo-1439127989242-c3749a012eac?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="movie-banner" className="border-1 border-solid border-blue-500 min-h-[65vh] w-1/2 object-cover"></img>
        </div>
    )
}

export default Hero