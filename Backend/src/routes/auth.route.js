import express from 'express';
import { signup,login,logout,updateProfile } from '../controllers/auth.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
import { arcjetProtection } from '../middleware/arcjet.middleware.js';
const router = express.Router();

// router.use(arcjetProtection);
// example for testing using browser,& change max=5 or some less number in arject.js
// router.get("/text",arcjetProtection,(req,res)=>{
//     res.status(200).json({message:"Test route"});
// });

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

router.put("/update-profile",protectRoute,updateProfile);
router.get("/check",protectRoute,(req,res)=>res.status(200).json(req.user));
export default router;