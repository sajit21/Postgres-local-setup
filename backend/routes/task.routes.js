import { handleCreateClient, handleGetClients } from "../controllers/clientController.js";


import express from "express"
const router=express.Router();

router.get("/get",handleGetClients)
router.post("/create",handleCreateClient)

export default router;