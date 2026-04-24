import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { vscodeDark } from "@uiw/codemirror-theme-vscode";
import { EditorView } from "@codemirror/view";
import axios from "axios";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";

export default function CreatePaste() {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    tag: "code",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/paste/create`,  // 
        formData,
        { withCredentials: true },
      );
      toast.success("paste created successfully");
      navigate("/pastes");
    } catch (error) {
      console.log("Createpaste error: ", error);
      toast.error("Failed to create paste");
      if (error.response && error.response.status === 401) {
        navigate("/login");
      }
    }
  };

  // 2. Select the right CodeMirror extension based on the tag
  const getExtensions = (tag) => {
    if (tag === "json") return [json()];
    if (tag === "code") return [javascript({ jsx: true })];
    return []; // 'text' or 'other' gets plain text with no syntax highlighting
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* --- HEADER --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-5">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-1 text-blue-500">
              Create New Paste
            </h1>
            <p className="text-gray-400 text-sm">
              Draft and save a new snippet to your dashboard.
            </p>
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

        {/* --- FORM CONTAINER --- */}
        <div className="bg-[#09090b] border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* TITLE FIELD */}
              <div className="md:col-span-2 space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Auth Middleware Logic"
                  className="w-full bg-[#121214] border border-gray-800 text-gray-200 text-sm rounded-lg block p-3.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                />
              </div>

              {/* TAG FIELD */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Tag / Format
                </label>
                <select
                  className="w-full bg-[#121214] border border-gray-800 text-gray-200 text-sm rounded-lg block p-3.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition appearance-none cursor-pointer"
                  value={formData.tag}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, tag: e.target.value }))
                  }
                >
                  <option value="code">Code</option>
                  <option value="text">Text</option>
                  <option value="json">JSON</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* --- MAC OS CODE EDITOR SHELL --- */}
            <div className="space-y-2 pt-4">
              <label className="block text-sm font-medium text-gray-300">
                Content
              </label>

              <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117] shadow-xl">
                {/* Mac OS Window Header */}
                <div className="bg-[#161b22] px-4 py-3 flex items-center justify-between border-b border-gray-800">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                </div>

                {/* 3. The New CodeMirror Editor with Line Numbers! */}
                <div className="border-t border-transparent text-sm">
                  <CodeMirror
                    value={formData.content}
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, content: value }))
                    }
                    minHeight="400px" /* <-- CHANGED: Allows it to grow downward */
                    theme={vscodeDark}
                    // Add EditorView.lineWrapping to prevent horizontal scrolling
                    extensions={[
                      ...getExtensions(formData.tag),
                      EditorView.lineWrapping,
                    ]}
                    basicSetup={{
                      lineNumbers: true,
                      foldGutter: true,
                      highlightActiveLineGutter: true,
                    }}
                    style={{
                      fontSize: 14,
                      fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-800/50 mt-8">
              <Link
                to="/pastes"
                className="px-5 py-2.5 text-sm font-medium text-gray-400 hover:text-white transition"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition duration-200"
              >
                Save Paste
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
