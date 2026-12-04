export default function Grid({collection}){

    return(
        <>
            <div className="grid grid-cols-4 gap-4">
                {collection.map((item) => (
                    <div key={item.id} className="bg-purple-600 border">
                    {
                        Object.keys(item).map((key, i) =>(
                            <p key={i} className="p-2">{key}: {item[key]}</p>
                        ))
                    }
                </div>))}
            </div>
        </>
    )
}
