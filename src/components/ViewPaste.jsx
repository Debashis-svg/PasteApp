import React from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Copy } from "lucide-react";
import toast from "react-hot-toast";

const ViewPaste = () => {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);
  const paste = pastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="text-red-500 bg-red-100 border border-red-300 rounded-xl p-4 mt-6 text-center shadow-md max-w-xl mx-auto">
        ⚠️ Paste not found
      </div>
    );
  }

  function handleCopy(content) {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard!");
  }

  return (
    <div className="px-6 py-8 flex flex-col items-center w-[700px]">
      <div className="w-full max-w-3xl bg-white/80 rounded-2xl shadow-lg p-6 border border-gray-200">
        {/* Title */}
        <h2 className="flex items-start text-xl font-semibold text-gray-800 mb-4">📌 Title</h2>
        <input
          className="w-full p-3 rounded-xl border border-gray-200 bg-gray-100 text-white shadow-inner focus:outline-none"
          type="text"
          value={paste.title}
          disabled
        />

        {/* Content */}
        <div className="flex items-center justify-between mt-8 mb-4">
          <h2 className="flex items-start text-xl font-semibold text-gray-800">📝 Content</h2>
          <button
            onClick={() => handleCopy(paste.content)}
            className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            <Copy size={16} />
          </button>
        </div>
        <textarea
          className="w-full rounded-2xl border border-gray-200 bg-gray-100 text-white shadow-inner p-4 min-h-[400px] resize-none focus:outline-none"
          value={paste.content}
          disabled
        />

        {/* Date */}
        <div className="mt-6 text-sm text-black text-right font-bold">
          Created on{" "}
          {new Date(paste.createdAt).toLocaleDateString("en-US", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
