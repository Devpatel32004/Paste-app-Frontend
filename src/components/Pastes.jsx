import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  FiSearch,
  FiEdit,
  FiTrash2,
  FiShare,
  FiEye,
  FiCopy,
  FiCalendar,
} from "react-icons/fi";

export default function Pastes() {
  const [searchQuery, setSearchQuery] = useState("");
  const [pastes, setPastes] = useState([]);
  const [shareModal, setShareModal] = useState({
    isOpen: false,
    pasteId: null,
  });
  const navigate = useNavigate();

  const shareUrl = shareModal.isOpen
    ? `${window.location.origin}/paste/${shareModal.pasteId}`
    : "";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard");
  };

  useEffect(() => {
    const fetchPastes = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/paste/all`, { 
          withCredentials: true,
        });
        setPastes(res.data);
      } catch (error) {
        console.log(error);
       if (error.response?.status === 401 || error.response?.status === 403) {
           navigate("/login");
        }
      }
    };

    fetchPastes();
  }, []);

  const filteredPastes = pastes.filter((paste) => {
    return (
      paste.title
        .toLocaleLowerCase()
        .includes(searchQuery.toLocaleLowerCase()) ||
      paste.content
        .toLocaleLowerCase()
        .includes(searchQuery.toLocaleLowerCase())
    );
  });

  // Helper function to format the ISO date from MongoDB to "May 1, 2026"
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  async function handleDelete(id) {
    if (window.confirm("Are you sure want to delete this paste?")) {
      try {
        const res = await axios.delete(
          `${import.meta.env.VITE_BACKEND_URL}/api/paste/${id}`, // 
          { withCredentials: true },
        );
        console.log(res);
        setPastes((prevpastes) =>
          prevpastes.filter((paste) => paste._id !== id),
        );
        toast.success("paste deleted successfully");
      } catch (error) {
        console.log(error);
      }
    }
  }

  function handleClick(content) {
    navigator.clipboard.writeText(content);
    toast.success("Content copied to clipboard");
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-white p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* --- 1. SEARCH BAR --- */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
            {/* SEARCH ICON */}
            <FiSearch className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full bg-[#09090b] border border-gray-800 text-gray-200 text-sm rounded-lg block pl-11 p-3.5 focus:outline-none focus:border-gray-600 transition"
            placeholder="Search question here..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* --- 2. MAIN CONTAINER --- */}
        <div className="border border-gray-800 rounded-xl overflow-hidden bg-[#09090b]">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-gray-800 gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">All Pastes</h1>
            </div>

            <Link
              to="/paste/create"
              className="bg-white hover:bg-gray-100 text-black font-semibold py-2.5 px-5 rounded-lg shadow-md transition duration-200 inline-block"
            >
              Create Paste
            </Link>
          </div>
          {/* Paste List */}
          <div className="p-6 space-y-4">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste._id}
                  className="border border-gray-800 rounded-lg p-5 flex flex-col md:flex-row justify-between gap-6 transition hover:border-gray-700"
                >
                  {/* Left Side: Text Content */}
                  <div className="flex-1 overflow-hidden">
                    <h2 className="text-2xl font-bold mb-3">{paste.title}</h2>
                    {/* line-clamp-3 automatically truncates the text after 3 lines! */}
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 font-mono">
                      {paste.content}
                    </p>
                  </div>

                  {/* Right Side: Actions & Metadata */}
                  <div className="flex flex-col items-start md:items-end justify-between gap-4 shrink-0">
                    {/* Action Buttons Row */}
                    <div className="flex items-center gap-2">
                      {/* EDIT ICON */}
                      <Link
                        to={`/paste/edit/${paste._id}`}
                        className="p-2 border border-gray-700 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition"
                      >
                        <FiEdit className="w-4 h-4" />
                      </Link>

                      {/* DELETE ICON */}
                      <Link
                        onClick={() => handleDelete(paste._id)}
                        className="p-2 border border-gray-700 rounded text-gray-300 hover:bg-red-900/30 hover:text-red-400 hover:border-red-800 transition"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </Link>

                      {/* SHARE ICON */}
                      <Link
                        onClick={() =>
                          setShareModal({ isOpen: true, pasteId: paste._id })
                        }
                        className="p-2 border border-gray-700 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition"
                      >
                        <FiShare className="w-4 h-4" />
                      </Link>

                      {/* VIEW ICON */}
                      <Link
                        to={`/paste/${paste._id}`}
                        className="p-2 border border-gray-700 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition"
                      >
                        <FiEye className="w-4 h-4" />
                      </Link>

                      {/* COPY ICON */}
                      <Link
                        onClick={() => handleClick(paste.content)}
                        className="p-2 border border-gray-700 rounded text-gray-300 hover:bg-gray-800 hover:text-white transition"
                      >
                        <FiCopy className="w-4 h-4" />
                      </Link>
                    </div>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
                      {/* CALENDAR ICON */}
                      <FiCalendar className="w-4 h-4" />
                      {formatDate(paste.createdAt)}
                    </div>

                    {/* Tag Badge */}
                    <span className="px-4 py-1.5 border border-green-500/30 text-green-400 rounded-full text-xs font-bold uppercase tracking-widest bg-green-500/5">
                      {paste.tag}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500">
                No pastes match your search.
              </div>
            )}
          </div>
        </div>
      </div>
      {/* --- SHARE MODAL OVERLAY --- */}
      {shareModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#121214] border border-gray-800 rounded-xl w-full max-w-md shadow-2xl relative">
            
            {/* Close 'X' Button */}
            <button
              onClick={() => setShareModal({ isOpen: false, pasteId: null })}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Share link</h3>
              <p className="text-sm text-gray-400 mb-5">Anyone who has this link will be able to view this.</p>

              {/* Responsive Input & Copy Row */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex-1 bg-[#09090b] border border-gray-700 rounded-lg overflow-hidden flex items-center">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="w-full bg-transparent text-blue-400 font-medium text-sm p-3 outline-none"
                  />
                </div>
                <button
                  onClick={handleCopyLink}
                  className="p-3 bg-[#09090b] border cursor-pointer border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition shrink-0"
                  title="Copy Link"
                >
                  <FiCopy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
