const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ✅ Register
exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ✅ Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name, email: user.email, profileImage: user.profileImage },
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    await User.update({ name, email }, { where: { id: userId } });
    const updatedUser = await User.findByPk(userId);

    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Upload Profile Image
exports.uploadProfileImage = async (req, res) => {
  try {
    console.log("UserID:", req.user.id);
    console.log("File info:", req.file);


    // ✅ ตรวจสอบว่ามีไฟล์ที่อัปโหลดหรือไม่
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const userId = req.user.id; // ได้จาก middleware verifyToken
    const profileImage = req.file.filename; // ✅ นี่คือ key สำคัญที่ต้องดึงจาก req.file

    // ✅ อัปเดต profileImage ใน database
    await User.update(
      { profileImage },
      { where: { id: userId } }
    );

    res.status(200).json({ message: "Profile image uploaded successfully", profileImage });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

