import React, { useState } from "react";
import axios from "axios";
import { upload } from "@imagekit/react";

const UploadImage = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const auth = async () => {
    const res = await axios.get(import.meta.env.VITE_BACKEND_URL + "auth");
    return res.data;
  };

  const onFileChange = (event) => {
    console.log(event.target.files[0]);
    setImage(event.target.files[0]);
  };

  const onUpload = async () => {
    if (!image) {
      alert("Please select an image to upload.");
      return;
    }

    setLoading(true);
    try {
      const authParams = await auth();
      const uploadResponse = await upload({
        file: image,
        fileName: image.name,
        folder: "ecommerce",
        ...authParams,
      });

      console.log(uploadResponse);
      alert("Image uploaded successfully");
    } catch (err) {
      alert("Something went wrong! Please check console");
      console.log(err);
    } finally {
      setLoading(false);
      setImage(null);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <input
        type="file"
        accept="image/*"
        onChange={onFileChange}
        className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-700 file:text-white hover:file:bg-gray-700 hover:file;bg-gray-600 cursor-pointer mb-4"
      />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="Selected Image"
          className="w-48 self-center"
        />
      )}

      <button
        className="bg-blue-700 rounded-full px-4 py-2 w-48 self-center mt-2"
        disabled={loading}
        onClick={onUpload}
      >
        {loading ? "Uploading..." : "Upload Image"}
      </button>
    </div>
  );
};

export default UploadImage;
