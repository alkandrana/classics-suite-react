
import { getFormData, buildSubmitRequest } from "../utils/form_utils.js";
import { sendRequest } from "../utils/api_utils";
import Converter from "../utils/lit_utils";

export default function Poem({ work, newLineSetter, errorSetter }) {

  const [buildLine, buildTooltip] = Converter();

  const handleNewLine = (e) => {
    const $btn = e.currentTarget;
    const $form = document.getElementById("newLineForm");
    $form.classList.remove("hidden");
    $btn.classList.add("hidden");
  };

  const handleSubmitLine = async (e) => {
    const $form = document.getElementById("newLineForm");
    const $btn = document.getElementById("newLineBtn");
    const lineData = getFormData(e);
    const request = buildSubmitRequest(lineData, "lines");
    const result = await sendRequest(request);
    if (result.status == "success") {
      console.log("Line added successfully: ", result.data);
      newLineSetter(true);
    } else {
      errorSetter(result.errors);
    }
    $form.classList.add("hidden");
    $btn.classList.remove("hidden");
  };

  return work && (
    <>
      <h2>
        {work.opus.author.name} {work.opus.title}
      </h2>
      {Object.keys(work.opus.lines).length > 0 ? (
        Object.keys(work.opus.lines).map((sec) => (
          <table
            key={sec}
            className="min-w-full table-fixed divide-y divide-gray-200 bg-gray-700 text-left text-sm text-white"
          >
            <caption>{sec}</caption>
            <thead className="bg-gray-500 text-lg font-extrabold tracking-wider text-gray-50">
              <tr>
                <th className="p-3 w-50" scope="col">
                  Line Number
                </th>
                <th className="p-3" scope="col">
                  Text
                </th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {work.opus.lines[sec].map((li) => (
                <tr key={li.id}>
                  <td className="p-2">{li.number}</td>
                  <td className="p-2">
                    {li.vocabReferences.length > 0 || li.comments.length > 0
                      ? buildLine(li).map((it) => {
                          console.log(it)
                          return it.type == "tooltip"
                            ? buildTooltip(it.text, li.text, it)
                            : it.text
                        })
                      : li.text}
                  </td>
                  <td className="p-2">
                    <a className="text-blue-600 underline" href={`/vocab/add/${li.id}`}>
                      Add vocab
                    </a>
                    &nbsp;
                    <a
                      className="text-blue-600 underline"
                      href={`/comments/add/${li.id}`}
                    >
                      Add comment
                    </a>
                  </td>
                </tr>
              ))}

              <tr>
                <td colSpan="2">
                  <form
                    onSubmit={handleSubmitLine}
                    className="grid grid-cols-12 gap-4 hidden"
                    id="newLineForm"
                  >
                    <input className="col-span-2" type="number" name="number" />
                    <input className="col-span-6" type="text" name="text" />
                    <input type="hidden" name="opusId" value={work.opus.id} />
                    <input className="col-span-2" type="text" name="locus" />
                    <button
                      className="col-span-2 bg-gray-500 p-2 rounded"
                      type="submit"
                    >
                      Add
                    </button>
                  </form>
                  <button
                    id="newLineBtn"
                    onClick={handleNewLine}
                    className="bg-blue-600 p-3 rounded-lg block mx-auto cursor-pointer"
                    type="button"
                  >
                    Add New Line
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        ))) : (
          <table
            className="min-w-full table-fixed divide-y divide-gray-200 bg-gray-700 text-left text-sm text-white"
          >
            <caption>Section</caption>
            <thead className="bg-gray-500 text-lg font-extrabold tracking-wider text-gray-50">
              <tr>
                <th className="p-3 w-50" scope="col">
                  Line Number
                </th>
                <th className="p-3" scope="col">
                  Text
                </th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr>
                <td colSpan="2">
                  <form
                    onSubmit={handleSubmitLine}
                    className="grid grid-cols-12 gap-4 hidden"
                    id="newLineForm"
                  >
                    <input className="col-span-2" type="number" name="number" />
                    <input className="col-span-6" type="text" name="text" />
                    <input type="hidden" name="opusId" value={work.opus.id} />
                    <input className="col-span-2" type="text" name="locus" />
                    <button
                      className="col-span-2 bg-gray-500 p-2 rounded"
                      type="submit"
                    >
                      Add
                    </button>
                  </form>
                  <button
                    id="newLineBtn"
                    onClick={handleNewLine}
                    className="bg-blue-600 p-3 rounded-lg block mx-auto cursor-pointer"
                    type="button"
                  >
                    Add New Line
                  </button>
                </td>
              </tr>
            </tbody>
            </table>
        )}
    </>
  )
}
