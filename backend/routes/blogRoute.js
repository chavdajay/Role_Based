const express = require("express");
const multer = require("multer");
const router = express.Router();
const blogController = require("../controllers/blogController");
const { verifyToken } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/roleMiddleware");

// Image Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post(
  "/create",
  verifyToken,
  isAdmin,
  upload.single("image"),
  blogController.createUser
);

router.get("/get", blogController.fetchUsers);

router.put(
  "/update/:id",
  verifyToken,
  isAdmin,
  upload.single("image"),
  blogController.updateUsers
);

router.delete("/delete/:id", verifyToken, isAdmin, blogController.deleteUsers);

module.exports = router;
