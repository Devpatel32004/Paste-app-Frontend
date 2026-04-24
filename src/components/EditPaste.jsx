import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";

// CodeMirror Imports
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { EditorView } from "@codemirror/view";

export default function EditPaste() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tag: "code",
  });

  // 1. FETCH THE EXISTING DATA WHEN THE PAGE LOADS
  useEffect(() => {
    const fetchPaste = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/paste/${id}`, { // 
          withCredentials: true,
        });
        setFormData({
          title: res.data.title,
          content: res.data.content,
          tag: res.data.tag,
        });
      } catch (error) {
        console.log("fetchPaste error : ", error);
        toast.error(error.message);
        navigate("/pastes");
      }
    };

    fetchPaste();
  }, [id]);

  // 2. SUBMIT THE UPDATED DATA USING A 'PUT' REQUEST

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/paste/${id}`, 
        formData,
        { withCredentials: true },
      );
      toast.success(res.data.message);
      navigate("/pastes");
    } catch (error) {
      console.log("handleSubmit error : ", error);
      toast.error(error.message);
      if (error.response && error.response.status === 401) {
        navigate("/login");
      }
    }
  }

  const getExtensions = (tag) => {
    if (tag === "json") return [json(), EditorView.lineWrapping];
    if (tag === "code")
      return [javascript({ jsx: true }), EditorView.lineWrapping];
    return [EditorView.lineWrapping];
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 font-sans">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-1 text-blue-500">
              Edit Paste
            </h1>
            <p className="text-gray-400 text-sm">Update your saved snippet.</p>
          </div>

          {/* Responsive Button: Full width on mobile, auto width on larger screens */}
          <Link
            to="/pastes"
            className="w-full sm:w-auto justify-center bg-white hover:bg-gray-100 text-black font-semibold py-2.5 px-5 rounded-lg shadow-md transition duration-200 flex items-center gap-2"
          >
            <FiArrowLeft className="w-5 h-5 shrink-0" />
            <span className="whitespace-nowrap">Back to Pastes</span>
          </Link>
        </div>

        {/* Inputs (Identical to CreatePaste) */}
        <div className="bg-[#09090b] border border-gray-800 rounded-xl shadow-2xl p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, title: e.target.value }))
                }
                className="w-full bg-[#121214] border border-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-200 text-sm rounded-lg block p-3.5 transition outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">
                Tag / Format
              </label>
              <select
                value={formData.tag}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, tag: e.target.value }))
                }
                className="w-full bg-[#121214] border border-gray-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-200 text-sm rounded-lg block p-3.5 transition outline-none"
              >
                <option value="code">Code</option>
                <option value="json">JSON</option>
                <option value="text">Text</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <label className="block text-sm font-medium text-gray-300">
              Content
            </label>
            <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117] shadow-xl">
              <div className="bg-[#161b22] px-4 py-3 border-b border-gray-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                </div>
              </div>
              <CodeMirror
                value={formData.content}
                minHeight="300px"
                theme={vscodeDark}
                extensions={getExtensions(formData.tag)}
                onChange={(value) =>
                  setFormData((prev) => ({ ...prev, content: value }))
                }
                style={{ fontSize: 14, fontFamily: "'Fira Code', monospace" }}
              />
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition duration-200"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
