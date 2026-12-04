import { useState, useEffect } from "react";
import { fetchAll } from "../../utils/api_utils";

export default function WorkList({keys, recordType, links}) {
    const [records, setRecords] = useState([]);
    const [errors, setErrors] = useState([]);
    const {viewLink, editLink, deleteLink} = links;

    useEffect(() => {
        fetchAll(recordType).then((result) => {
            if (result.status == "success"){
                setRecords(result.data);
            } else {
                setErrors(result.errors);
            }
        });

    }, []);

    return records && (
        <>
            <div className="bg-amber-700">Found {records.length} items.</div>
            {errors.length > 0 && errors.map((e, i) => (
                <h2 key={i} className="bg-red-500 text-lg">{e}</h2>
            ))}
            <div className="grid grid-cols-5 gap-4 font-bold">
                {keys.map((k, i) => {
                    console.log(`${i}: ${k.name}`);
                    return <p key={i}className="border">{k.label}</p>;
                })}
                <p className="border">Actions</p>
            </div>
            {records.map((w) => (
                <div key={w.id} className="grid grid-cols-5 gap-4">
                    {keys.map((k, i) => {
                        console.log(i, k.name)
                        if (k.type == "simple"){
                            return <p key={i}>{w[k.name]}</p>
                        } else {
                            return <p key={i}>{w[k.name][k.subname]}</p>
                        }
                    })}
                    <div>
                        <a className="text-blue-700 underline pe-3" href={`/${viewLink}/${w.id}`}>
                            View
                        </a>
                        <a className="text-blue-700 underline pe-3" href={`/${editLink}/${w.id}`}>
                            Study
                        </a>
                        <a className="text-red-600 underline pe-3" href={`/${deleteLink}/${w.id}`}>
                            Delete
                        </a>
                    </div>
                </div>
            ))}
        </>
    )
}
