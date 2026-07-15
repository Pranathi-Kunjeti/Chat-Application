import express from 'express';
import { getAllContacts,getMessageByUserId,sendMessage,getChatPartners } from '../controllers/message.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';
const router = express.Router();
import { arcjetProtection } from '../middleware/arcjet.middleware.js';

// the middlewares excute in order - so req get rate-limited first, then authenticated.
// this is actually more efficient since unauthenticated reqs get blocked by rate limiting before hitting auth middleware
router.use(arcjetProtection,protectRoute);

router.get("/contacts",getAllContacts);
router.get("/chats",getChatPartners);
router.get("/:id",getMessageByUserId);
router.post("/send/:id",sendMessage);

export default router;