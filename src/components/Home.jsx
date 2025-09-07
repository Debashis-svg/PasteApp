import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { updateToPastes, addToPastes } from "../redux/pasteSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteID = searchParams.get("pasteID");

  const dispatch = useDispatch();
  const pastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteID) {
      const paste = pastes.find((p) => p._id === pasteID);
      setTitle(paste.title);
      setValue(paste.content);
    }
  }, [pasteID]);

  function handleSavePaste() {
    if (!title.trim()) {
      toast.error("Title cannot be empty!");
      return;
    }
    if (!value.trim()) {
      toast.error("Content cannot be empty!");
      return;
    }

    const duplicate = pastes.find(
      (item) => item.title === title && item._id !== pasteID
    );
    if (duplicate) {
      toast.error("A paste with this title already exists!");
      return;
    }

    const paste = {
      title: title,
      content: value,
      _id: pasteID || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteID) {
      dispatch(updateToPastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="px-6 py-8 flex flex-col items-center w-[700px]">
      {/* Title + Button */}
      <div className="flex flex-row gap-4 w-full max-w-3xl">
        <input
          className="flex-1 p-3 rounded-xl border border-gray-200 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          type="text"
          placeholder="Enter title here..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
          onClick={handleSavePaste}
        >
          {pasteID ? "Update Paste" : "Create my Paste"}
        </button>
      </div>

      {/* Content textarea */}
      <div className="mt-8 w-full max-w-3xl">
        <textarea
          className="w-full rounded-2xl border border-gray-200 shadow-md p-4 min-h-[400px] resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          value={value}
          placeholder="✍️ Write your content here..."
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Home;
