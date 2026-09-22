import { prisma } from "../config/db";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  const userId = req.user.id;

  // Verify is movie existed
  const movie = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if already added in watchlist
  const existedInWatchlist = await prisma.watchlistItem.findUnique({
    where: { userId_movieId: { userId: userId, movieId: movieId } },
  });

  if (existedInWatchlist) {
    return res.status(400).json({ message: "Movie already in the watchlist" });
  }

  const watchlistItem = await prisma.watchlistItem.create({
    data: {
      userId,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  res.status(201).json({
    status: "success",
    data: {
      watchlistItem,
    },
  });
};

const deleteFromWatchlist = async (req, res) => {
  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id: req.params.id },
  });

  // Check if item exist in watchlist
  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  // Validate if item belongs to the user
  if (watchlistItem.userId !== req.user.id) {
    return res.status(403).json({ error: "Not allowed to delete this item!" });
  }

  await prisma.watchlistItem.delete({
    where: { id: req.params.id },
  });

  res.status(200).json({
    status: "success",
    message: "Movie removed from watchlist!",
  });
};

const updateWatchlistItem = async (req, res) => {
  const { status, rating, notes } = req.body;

  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  if (watchlistItem.userId !== req.user.id) {
    return res.status(403).json({ error: "Not allowed to update this item!" });
  }

  const updateData = {};
  if (status !== undefined) updateData.status = status.toUpperCase();
  if (rating !== undefined) updateData.rating = rating;
  if (notes !== undefined) updateData.notes = notes;

  const updatedItem = await prisma.watchlistItem.update({
    where: { id: req.params.id },
    data: updateData,
  });

  res.status(200).json({
    status: "success",
    data: { watchlistItem: updatedItem },
  });
};

export { addToWatchlist, deleteFromWatchlist, updateWatchlistItem };
