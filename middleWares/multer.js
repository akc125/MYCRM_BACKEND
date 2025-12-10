const multer = require("multer");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder = file.mimetype.includes("video")
      ? "files/videos"
      : file.mimetype.includes("pdf")
      ? "files/pdf"
      : "files/photos";
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const fileName = Date.now() + "_" + file.originalname;
    req.fl = fileName;
    console.log("File name:", fileName);
    cb(null, fileName);
  },
});
const upload = multer({ storage: storage }).array("file");
module.exports = { upload };