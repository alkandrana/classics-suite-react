import { useState, useEffect } from "react";
import { fetchAll } from "../../utils/api_utils";

export default function WorkList({ keys, recordType, links }) {
  const [records, setRecords] = useState([]);
  const [errors, setErrors] = useState([]);
  const { viewLink, editLink, deleteLink } = links;
  let cols = `grid-cols-1`;
  if (records.length > 0) {
    cols = `grid-cols-${keys.length + 1}`;
  }
  console.log(cols);

  useEffect(() => {
    fetchAll(recordType).then((result) => {
      console.log(result);
      if (result.status == "success") {
        setRecords(result.data);
      } else {
        setErrors(result.errors);
      }
    });
  }, []);

  return (
    records && (
      <>
        <div className="bg-amber-700">Found {records.length} items.</div>
        {errors.length > 0 &&
          errors.map((e, i) => (
            <h2 key={i} className="bg-red-500 text-lg">
              {e}
            </h2>
          ))}
        <div className={`grid ${cols} gap-4 font-bold`}>
          {keys.map((k, i) => {
            return (
              <p key={i} className="border">
                {k.label}
              </p>
            );
          })}
          <p className="border">Actions</p>
        </div>
        {records.map((w) => (
          <div key={w.id} className={`grid ${cols} gap-4 border`}>
            {keys.map((k, i) => {
              if (k.type == "simple") {
                return <p key={i}>{w[k.name]}</p>;
              } else {
                return <p key={i}>{w[k.name] ? w[k.name][k.subname] : ""}</p>;
              }
            })}
            <div>
              <a
                className="text-blue-700 underline pe-3"
                href={`/${viewLink}/${w.id}`}
              >
                View
              </a>
              <a
                className="text-blue-700 underline pe-3"
                href={`/${editLink}/${w.id}`}
              >
                Study
              </a>
              <a
                className="text-red-600 underline pe-3"
                href={`/${deleteLink}/${w.id}`}
              >
                Delete
              </a>
            </div>
          </div>
        ))}
      </>
    )
  );
}
