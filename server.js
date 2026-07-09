import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// GET Contacts
app.get("/api/contacts", (req, res) => {
  const data = fs.readFileSync("contacts.json", "utf-8");
  res.json(JSON.parse(data));
});

// POST Contact
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  const contacts = JSON.parse(fs.readFileSync("contacts.json", "utf-8"));

  const newContact = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toLocaleString(),
  };

  contacts.push(newContact);

  fs.writeFileSync(
    "contacts.json",
    JSON.stringify(contacts, null, 2)
  );

  res.json({
    success: true,
    message: "Contact Saved Successfully",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});