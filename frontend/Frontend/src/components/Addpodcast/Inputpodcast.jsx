import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Inputpodcast = () => {
  const [frontimage, setfrontimage] = useState(null);
  const [dragging, setdragging] = useState(false);
  const [audioFile, setaudiofile] = useState(null);
  const [input, setinput] = useState({
    title: "",
    desc: "",
    category: "",
  });

  const changeimage = (e) => {
    if (e.target.files[0]) setfrontimage(e.target.files[0]);
  };

  const handleaudiofile = (e) => {
    if (e.target.files[0]) setaudiofile(e.target.files[0]);
  };

  const onchangeinput = (e) => {
    const { name, value } = e.target;
    setinput((prev) => ({ ...prev, [name]: value }));
  };

  // Drag handlers
  const dragenter = (e) => { e.preventDefault(); setdragging(true); };
  const dragleave = (e) => { e.preventDefault(); setdragging(false); };
  const dragover = (e) => e.preventDefault();
  const dropimage = (e) => {
    e.preventDefault();
    setdragging(false);
    if (e.dataTransfer.files[0]) setfrontimage(e.dataTransfer.files[0]);
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!input.title || !input.desc || !input.category || !frontimage || !audioFile) {
      toast.error("Please fill all fields and upload files!");
      return;
    }

    const data = new FormData();
    data.append("title", input.title);
    data.append("desc", input.desc);
    data.append("category", input.category);
    data.append("frontImage", frontimage); // Must match Multer field
    data.append("audioFile", audioFile);    // Must match Multer field

    try {
      const res = await axios.post(
        "http://localhost:1000/api/v1/add-podcast",
        data,
        { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
      );

      toast.success(res.data.message || "Podcast uploaded successfully!");
      setinput({ title: "", desc: "", category: "" });
      setfrontimage(null);
      setaudiofile(null);
    } catch (error) {
      console.error("UPLOAD ERROR:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Upload failed. Try again!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded-lg shadow">
      <ToastContainer position="top-center" autoClose={2000} />
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">Create Your Podcast</h1>

      <form onSubmit={handlesubmit} encType="multipart/form-data">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Image Upload */}
          <div className="flex-1">
            <label className="block font-medium mb-2 text-gray-700">Podcast Cover Image</label>
            <div
              className={`border-2 border-dashed rounded-lg h-72 flex items-center justify-center transition ${
                dragging ? "border-blue-400 bg-blue-50" : "border-gray-400 hover:bg-gray-50"
              }`}
              onDragEnter={dragenter}
              onDragLeave={dragleave}
              onDragOver={dragover}
              onDrop={dropimage}
            >
              {frontimage ? (
                <img
                  src={URL.createObjectURL(frontimage)}
                  alt="Preview"
                  className="h-full w-full object-cover rounded-lg"
                />
              ) : (
                <label className="text-gray-600 cursor-pointer text-center px-4">
                  Drag & drop image here or click to upload
                  <input type="file" accept="image/*" className="hidden" onChange={changeimage} />
                </label>
              )}
            </div>
          </div>

          {/* Podcast Details */}
          <div className="flex-1 flex flex-col gap-4">
            <div>
              <label className="block font-medium mb-1 text-gray-700">Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter podcast title"
                value={input.title}
                onChange={onchangeinput}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1 text-gray-700">Description</label>
              <textarea
                name="desc"
                rows="3"
                placeholder="Write a short description..."
                value={input.desc}
                onChange={onchangeinput}
                className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block font-medium mb-1 text-gray-700">Select Audio</label>
              <input
                type="file"
                accept=".mp3,.wav"
                onChange={handleaudiofile}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>

            <div>
              <label className="block font-medium mb-1 text-gray-700">Category</label>
              <select
                name="category"
                value={input.category}
                onChange={onchangeinput}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
            <option value="">Select category</option>
<option value="Daily Tech News">Daily Tech News</option>
<option value="Crime Stories">Crime Stories</option>
<option value="Science">Science</option>
<option value="Comedy">Comedy</option>
<option value="History">History</option>

              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
            Upload Podcast
          </button>
        </div>
      </form>
    </div>
  );
};

export default Inputpodcast;
