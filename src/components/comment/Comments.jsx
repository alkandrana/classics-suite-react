import WorkList from "../ui/WorkList";

export default function Comments() {
  const keys = [
    {
      name: "note",
      type: "simple",
      label: "Comment",
    },
    {
      name: "reference",
      type: "simple",
      label: "Reference",
    },
    {
      name: "line",
      type: "complex",
      subname: "text",
      label: "Line",
    },
  ];

  const links = {
    viewLink: "comments",
    editLink: "comments/edit",
    deleteLink: "comments/delete",
  };

  return (
    <>
      <h1>Comments</h1>
      <WorkList keys={keys} recordType={"comments"} links={links} />
    </>
  );
}
