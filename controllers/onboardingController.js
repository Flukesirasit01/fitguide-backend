// server/controllers/onboardingController.js
const Onboarding = require("../models/Onboarding");

exports.saveOnboarding = async (req, res) => {
  try {
    const { gender, weight, height, age, goal, experience } = req.body;

    if (!gender || !weight || !height || !age || !goal || !experience) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // ถ้ามีข้อมูล onboarding อยู่แล้ว ให้ update แทนการสร้างใหม่
    const existing = await Onboarding.findOne({ where: { userId: req.user.id } });

    if (existing) {
      await existing.update({ gender, weight, height, age, goal, experience });
      return res.json({ message: "Onboarding data updated successfully" });
    }

    // ถ้ายังไม่มีให้สร้างใหม่
    await Onboarding.create({
      userId: req.user.id,
      gender,
      weight,
      height,
      age,
      goal,
      experience
    });

    res.json({ message: "Onboarding data saved successfully" });
  } catch (err) {
    console.error("Save onboarding error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.checkOnboarding = async (req, res) => {
  try {
    const onboarding = await Onboarding.findOne({ where: { userId: req.user.id } });
    res.json({ hasOnboarding: !!onboarding });
  } catch (err) {
    console.error("Check onboarding error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
