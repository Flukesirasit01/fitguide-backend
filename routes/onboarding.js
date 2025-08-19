const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/verifyToken");
const Onboarding = require("../models/Onboarding");
const authMiddleware = require("../middleware/authMiddleware");
const { saveOnboarding, checkOnboarding } = require("../controllers/onboardingController");

router.get("/check", authMiddleware, async (req, res) => {
    try {
      const userId = req.user.id;
      const existing = await Onboarding.findOne({ where: { userId } });
      res.json({ hasOnboarding: !!existing });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });
  // บันทึก onboarding
router.post("/", authMiddleware, async (req, res) => {
    try {
      const userId = req.user.id;
      const { goalType, weeklyTarget, experienceLevel } = req.body;
  
      // ถ้ามีแล้วให้ update
      const existing = await Onboarding.findOne({ where: { userId } });
      if (existing) {
        await existing.update({ goalType, weeklyTarget, experienceLevel });
        return res.json({ message: "Onboarding updated" });
      }
  
      // ถ้ายังไม่มีให้สร้างใหม่
      await Onboarding.create({ userId, goalType, weeklyTarget, experienceLevel });
      res.json({ message: "Onboarding created" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  });
  

router.post("/", authMiddleware, saveOnboarding);
router.get("/check", authMiddleware, checkOnboarding);

module.exports = router;
