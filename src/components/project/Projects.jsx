import { useEffect, useState } from "react";
import Grid from "../ui/Grid";
import { fetchAll } from "../../utils/api_utils";
export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    fetchAll("projects").then((result) => {
      if (result.status == "success") {
        console.log(result.data);
        const projects = result.data.map((p) => {
          return {
            label: p.label,
            description: p.description,
            startDate: `${new Date(p.startDate).getFullYear()}-${new Date(p.startDate).getMonth()}-${new Date(p.startDate).getDate()}`,
            deadline: p.deadline,
          };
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
      {errors.length > 0 &&
        errors.map((err, i) => (
          <p key={i} className="text-red-500">
            {err}
          </p>
        ))}
      <Grid collection={projects} />
    </>
  );
}
