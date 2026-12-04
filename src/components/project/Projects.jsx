import { useEffect, useState } from "react"
import Grid from "../ui/Grid"
import { fetchAll } from "../../utils/api_utils";
export default function Projects(){
    const [projects, setProjects] = useState([]);
    const [errors, setErrors] = useState([]);

    useEffect(() => {
        fetchAll("projects").then((result) => {
            if (result.status == "success"){
                console.log(result.data);
                const projects = result.data.map((p) => {
                    return {
                        label: p.label,
                        description: p.description,
                        startDate: p.startDate,
                        deadline: p.deadline
                    }
                });
                console.log(projects);
                setProjects(projects);
            } else {
                setErrors(result.errors);
            }
        });
    }, []);

    return (
        <>
            <h1 className="text-lg">Project List</h1>
            <Grid collection={projects}/>
        </>
    )
}
