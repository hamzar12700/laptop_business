import streamifier from "streamifier";
import cloudinary from "./cloudinary.js";

function uploadFile(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
        {
            folder : "InventoryManagement"
        },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
}

export default uploadFile;