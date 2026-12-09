
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Uploaded images display panna
app.use("/uploads", express.static("uploads"));

// Image storage settings
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// Allow image files only
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
});

// Image upload API
app.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "Please select an image!",
    });
  }

  res.json({
    message: "Image uploaded successfully!",
    image: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

// Home route
app.get("/", (req, res) => {
  res.send("Image Upload API is Running!");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
