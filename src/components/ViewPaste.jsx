import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FiCalendar, FiCopy } from "react-icons/fi";
import toast from "react-hot-toast";

// CodeMirror Imports
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { json } from '@codemirror/lang-json';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import { EditorView } from '@codemirror/view';

export default function ViewPaste() {
  const { id } = useParams(); 
  const [paste, setPaste] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPaste = async () => {
      try {
        // NO withCredentials here, because it's a public request!
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/paste/${id}`); 
        setPaste(res.data);
      } catch (err) {
        console.log("Error fetching public paste:", err);
        setError(true);
      }
    };
    fetchPaste();
  }, [id]);

  const handleCopy = () => {
    if (paste?.content) {
      navigator.clipboard.writeText(paste.content);
      toast.success("Code copied to clipboard!", { style: { background: '#333', color: '#fff' }});
    }
  };

  const getExtensions = (tag) => {
    if (tag === "json") return [json(), EditorView.lineWrapping];
    if (tag === "code") return [javascript({ jsx: true }), EditorView.lineWrapping];
    return [EditorView.lineWrapping]; 
  };

  if (error) {
    return (
      <div className="min-h-screen bg-[#09090b] text-white flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold mb-2">404</h1>
        <p className="text-gray-400">This paste does not exist or has been deleted.</p>
      </div>
    );
  }

  if (!paste) {
    return <div className="min-h-screen bg-[#09090b] text-white flex justify-center items-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6 pt-8">
        
        {/* --- TITLE & TAG CONTAINER --- */}
        <div className="bg-[#09090b] border border-gray-800 rounded-xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* TITLE BOX */}
            <div className="md:col-span-2 flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wider">Title</label>
              {/* flex-1 forces this box to stretch and match the height of the details box perfectly */}
              <div className="w-full bg-[#121214] border border-gray-800 text-gray-200 text-base rounded-lg p-4 font-semibold flex-1 flex items-center break-words">
                {paste.title}
              </div>
            </div>

            {/* DETAILS BOX */}
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-medium text-gray-500 uppercase tracking-wider">Details</label>
              {/* flex-1 forces this box to stretch and match the title box perfectly */}
              <div className="w-full bg-[#121214] border border-gray-800 text-gray-200 rounded-lg p-4 flex-1 flex items-center justify-between">
                
                {/* 1. NEW STYLED TAG BADGE */}
                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest">
                  {paste.tag}
                </span>
                
                {/* 2. DATE */}
                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                  <FiCalendar className="w-3.5 h-3.5 shrink-0" />
                  <span className="whitespace-nowrap">
                    {new Date(paste.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
                
              </div>
            </div>
            
          </div>

          {/* --- CONTENT CONTAINER --- */}
          <div className="space-y-2 pt-4">
            <label className="block text-sm font-medium text-gray-500 uppercase tracking-wider">Content</label>
            <div className="rounded-xl overflow-hidden border border-gray-800 bg-[#0d1117] shadow-xl">
              <div className="bg-[#161b22] px-4 py-3 flex items-center justify-between border-b border-gray-800">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                </div>
                <button onClick={handleCopy} className="text-gray-500 hover:text-white transition" title="Copy Code">
                  <FiCopy className="w-4 h-4" />
                </button>
              </div>

              <div className="border-t border-transparent text-sm">
                <CodeMirror
                  value={paste.content}
                  minHeight="300px"
                  theme={vscodeDark}
                  extensions={getExtensions(paste.tag)}
                  readOnly={true}
                  editable={false}
                  basicSetup={{ lineNumbers: true, foldGutter: true, highlightActiveLineGutter: false }}
                  style={{ fontSize: 14, fontFamily: "'Fira Code', 'JetBrains Mono', monospace" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}