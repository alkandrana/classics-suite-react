import WorkList from "./opus/WorkList"
export default function HomePage() {

    const keys = [
        {
            name: "code",
            type: "simple",
            label: "Code"
        },
        {
            name: "title",
            type: "simple",
            label: "Title"
        },
        {
            name: "language",
            type: "complex",
            subname: "name",
            label: "Language"
        },
        {
            name: "author",
            type: "complex",
            subname: "name",
            label: "Author"
        }
    ]
    const links = {
        viewLink: "work",
        editLink: "study",
        deleteLink: ""
    }
    return (
        <>
            <div className="grid grid-cols-2 gap-4">
                <a href="#"
                   className="px-4 py-2 bg-amber-800 text-white rounded-lg hover:bg-gray-600 transition mx-auto w-50">
                    Get Started
                </a>
                <div>
                    <p>Already have an account? &nbsp;
                        <a href="#" className="text-blue-500 underline">
                            Log in
                        </a>
                    </p>
                </div>
            </div>
            <WorkList keys={keys} recordType={"opera"} links={links}/>
        </>
    )
}