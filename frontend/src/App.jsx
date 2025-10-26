import React from "react";
import UploadImage from "./UploadImage";
import Gallery from "./Gallery";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <p className="text-center text-2xl font-bold">React + ImageKit</p>

      <div className="grid grid-cols-2 mt-8">
        <div className="p-4">
          <p className="text-center text-2xl font-bold mb-4">Upload</p>
          <UploadImage />
        </div>
        <div className="p-4">
          <p className="text-center text-2xl font-bold mb-4 ">Gallery</p>
          <Gallery />
        </div>
      </div>
    </div>
  );
};

export default App;
