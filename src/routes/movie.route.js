import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  // Logic to get all movies from the database or an external API
  const movies = [
    { id: 1, title: "Inception", director: "Christopher Nolan" },
    { id: 2, title: "The Matrix", director: "Lana Wachowski, Lilly Wachowski" },
    { id: 3, title: "Interstellar", director: "Christopher Nolan" },
  ];

  res.status(200).json(movies);
});

router.post("/", (req, res) => {
  res.json({ httpMethod: "POST", message: "Movie added successfully" });
});

router.put("/", (req, res) => {});

router.delete("/", (req, res) => {});

export default router;
