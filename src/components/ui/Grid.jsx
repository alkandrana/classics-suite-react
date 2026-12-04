export default function Grid({ collection }) {
  console.log("Grid collection: ", collection);
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {collection.map((item, i) => {
          return (
            <div key={i} className="bg-purple-800 text-white border">
              {Object.keys(item).map((k, i) => {
                return (
                  <p key={i} className="p-2">
                    <strong>{k[0].toUpperCase() + k.slice(1)}:</strong>{" "}
                    {item[k]}
                  </p>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}
