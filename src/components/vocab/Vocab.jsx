import WorkList from "../ui/WorkList";

export default function Vocab(){
    console.log("On Vocab page!");

    const keys = [
        {
            name: "lemma",
            type: "simple",
            label: "Lemma"
        },
        {
            name: "partOfSpeech",
            type: "simple",
            label: "Part of Speech"
        },
        {
            name: "definition",
            type: "simple",
            label: "Definition"
        },
        {
            name: "language",
            type: "complex",
            subname: "name",
            label: "Language"
        }
    ]

    const links = {
        viewLink: "vocab",
        editLink: "vocab/edit",
        deleteLink: "vocab/delete"
    }

    return (
        <>
            <h1 className="text-lg">Vocab List</h1>
            <WorkList keys={keys} links={links} recordType={"vocab"}/>
        </>
    )
}
