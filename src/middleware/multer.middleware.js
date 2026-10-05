import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("REGISTER ROUTE HIT");
    cb(null, "./public/temp");
  },

  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

export const upload = multer({ storage: storage });
