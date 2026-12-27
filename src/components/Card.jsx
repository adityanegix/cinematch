const Card = () => {
    return (
        <div className="border-1 border-solid border-blue-500 rounded-[16px] w-50 flex flex-col m-2 overflow-hidden">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyUmuvoRIJCInt_pX8pOfs_egQ6xm-ptaWbTp4HIn48xbwqnv9V2KcJJA&s=10" alt="" className="w-full aspect-2/3 object-cover"/>
            <div className="p-2 bg-black text-white">
                <div className="h-12">
                    <p className="leading-6 line-clamp-2">
                        Black Panther
                    </p>
                </div>

                <div className="mt-2 text-sm flex gap-4">
                    <p>• 2018</p>
                    <p>• Action</p>
                </div>
            </div>
        </div>
    )
}

export default Card