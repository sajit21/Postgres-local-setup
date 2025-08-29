// controllers/clientController.js
import {
  getClients,
  createClient,
} from "../models/clientModel.js";

// Get all clients
export const handleGetClients = async (req, res) => {
  try {
    const clients = await getClients();
    res.json(clients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

// Create client
export const handleCreateClient = async (req, res) => {
  try {
    const newClient = await createClient(req.body);
    res.status(201).json(newClient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error" });
  }
};

