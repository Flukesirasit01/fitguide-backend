const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const verifyToken = require('../middleware/verifyToken');
const { updateProfile, uploadProfileImage, registerUser, loginUser } = require('../controllers/authController'); // ✅ เพิ่มบรรทัดนี้
const authMiddleware = require("../middleware/authMiddleware"); 


// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // หรือ 'server/uploads' แล้วแต่โครงสร้างโปรเจกต์
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

router.post('/login', loginUser);
router.post('/register', registerUser);

// ✅ Routes

router.put("/upload-profile", verifyToken, upload.single("profileImage"), uploadProfileImage);
router.get("/profile", authMiddleware, (req, res) => {
  try {
    res.json({
      id: req.user.id,
      username: req.user.username,
      email: req.user.email
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
