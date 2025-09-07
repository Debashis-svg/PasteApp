import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Edit, Eye, Share2, Copy, Trash } from "lucide-react";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteID) {
    const confirmDelete = window.confirm("Are you sure you want to delete this paste?");
    if (confirmDelete) {
      dispatch(removeFromPastes(pasteID));
    }
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  }

  async function handleShareContent(content) {
    if (navigator.share) {
      try {
        await navigator.share({ text: content });
      } catch (err) {
        toast.error("Sharing cancelled");
      }
    } else {
      navigator.clipboard.writeText(content);
      toast.success("Content copied to clipboard!");
    }
  }

  return (
    <div className="px-6 py-8 flex flex-col items-center w-[700px]">
      {/* Search bar */}
      <input
        className="p-3 rounded-xl w-full max-w-3xl mt-5 shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
        type="search"
        placeholder="🔍 Search pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Pastes list */}
      <div className="flex flex-col gap-6 mt-8 w-full max-w-3xl">
        {filteredData.length > 0 ? (
          filteredData.map((paste) => (
            <div
              key={paste?._id}
              className="bg-white/90 border border-gray-200 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Header row: Title + Actions */}
              <div className="flex justify-between items-start">
                {/* Title on left */}
                <h2 className="text-lg font-bold text-gray-800">{paste.title}</h2>

                {/* Small icons in a row on right */}
                <div className="flex gap-2">
                  <Link to={`/?pasteID=${paste?._id}`}>
                    <button className="p-1.5 rounded-md bg-blue-100 hover:bg-blue-200 text-blue-600 transition">
                      <Edit className="h-[15px] w-[15px]" size={14} />
                    </button>
                  </Link>
                  <Link to={`/pastes/${paste?._id}`}>
                    <button className="p-1.5 rounded-md bg-green-100 hover:bg-green-200 text-green-600 transition">
                      <Eye size={14} />
                    </button>
                  </Link>
                  <button
                    onClick={() => handleShareContent(paste?.content)}
                    className="p-1.5 rounded-md bg-purple-100 hover:bg-purple-200 text-purple-600 transition"
                  >
                    <Share2 size={14} />
                  </button>
                  <button
                    onClick={() => handleCopy(paste?.content)}
                    className="p-1.5 rounded-md bg-yellow-100 hover:bg-yellow-200 text-yellow-600 transition"
                  >
                    <Copy size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(paste?._id)}
                    className="p-1.5 rounded-md bg-red-100 hover:bg-red-200 text-red-600 transition"
                  >
                    <Trash size={14} />
                  </button>
                </div>
              </div>

              {/* Content Preview (aligned left) */}
              <p className="text-gray-600 text-sm line-clamp-3 mt-3 text-left">
                {paste.content}
              </p>

              {/* Date in bottom-right */}
              <div className="mt-4 text-xs text-black text-right font-bold">
                {new Date(paste.createdAt).toLocaleDateString("en-US", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10">No pastes found ✨</p>
        )}
      </div>
    </div>
  );
};

export default Paste;
