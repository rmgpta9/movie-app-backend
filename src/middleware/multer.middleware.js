import multer from "multer";
import os from "os";
import ApiError from "../utils/apiError";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, os.tmpdir());
  },

  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const fileFilter = (req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new ApiError(400, "Only JPEG, PNG and WEBP images are allowed"));
  }
  cb(null, true);
};

export const upload = multer({
  storage: storage,
  // fileFilter: fileFilter,
  limits: { fileSize: MAX_FILE_SIZE, files: 1 },
});
