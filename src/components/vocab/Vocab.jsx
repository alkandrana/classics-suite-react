import WorkList from "../opus/WorkList";

export default function Vocab(){
    console.log("On Vocab page!");

    const keys = [
        {
            name: "vocab",
            type: "complex",
            subname: "lemma",
            label: "Lemma"
        },
        {
            name: "form",
            type: "simple",
            label: "Form"
        },
        {
            name: "vocab",
            type: "complex",
            subname: "partOfSpeech",
            label: "Part of Speech"
        },
        {
            name: "vocab",
            type: "complex",
            subname: "definition",
            label: "Definition"
        }
    ]

    const links = {
        viewLink: "vocab",
        editLink: "vocab/edit",
        deleteLink: "vocab/delete"
    }

    return (
        <WorkList keys={keys} links={links} recordType={"vocab"}/>
    )
}