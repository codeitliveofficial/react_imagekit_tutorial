import React from "react";
import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { Image } from "@imagekit/react";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllImages = async () => {
    const response = await axios.get(
      import.meta.env.VITE_BACKEND_URL + "fetchAllImages"
    );
    setImages(response.data);
  };

  const handleImageDelete = async (fileId) => {
    try {
      const response = await axios.delete(
        import.meta.env.VITE_BACKEND_URL + "delete/" + fileId
      );
      alert(response.data);
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchAllImages();
  }, []);

  if (images.length === 0) {
    return <div>No images</div>;
  }

  return (
    <div>
      {loading ? (
        "Fetching images please wait"
      ) : (
        <div className="flex gap-4">
          {images.map((image) => {
            return (
              <div className="border-2 rounded-lg p-2" key={image.fileId}>
                <a href={image.url} target="_blank">
                  <Image
                    className="w-24 h-24 rounded-lg"
                    src={image.filePath}
                    width={300}
                    height={300}
                    alt="Sample image"
                  />
                </a>
                <button
                  className="w-full text-center bg-blue-600 mt-2 rounded-lg cursor-pointer"
                  onClick={() => {
                    handleImageDelete(image.fileId);
                  }}
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Gallery;
