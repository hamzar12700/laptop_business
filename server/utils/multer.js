import multer from "multer"

const upload = multer({ storage: multer.memoryStorage() }).single("url")

export default upload