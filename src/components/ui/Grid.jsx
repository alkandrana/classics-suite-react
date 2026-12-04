export default function Grid({collection}){
    console.log("Grid collection: ", collection);
    return(
        <>
            <div className="grid grid-cols-3 gap-4">
                {collection.map((item) => (
                    <div key={item.id} className="bg-purple-800 border">
                    {
                        Object.keys(item).map((key, i) =>(
                            <p key={i} className="p-2">{key[0].toUpperCase() + key.slice(1)}: {item[key]}</p>
                        ))
                    }
                </div>))}
            </div>
        </>
    )
}
