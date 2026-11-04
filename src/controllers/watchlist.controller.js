import { prisma } from "../config/db";
import { Movie } from "../models/movie.model";
import { WatchlistItem } from "../models/watchlist.model";
import ApiResponse from "../utils/apiResponse";

const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;

  const userId = req.user._id || req.user.id;

  // Verify is movie existed
  // const movie = await prisma.movie.findUnique({
  //   where: { id: movieId },
  // });

  // ------------------------- For mongoDb ---------------------
  const movie = await Movie.findById(movieId);
  // ------------------------------------------------------------

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if already added in watchlist
  // const existedInWatchlist = await prisma.watchlistItem.findUnique({
  //   where: { userId_movieId: { userId: userId, movieId: movieId } },
  // });

  // ------------------------- For mongoDb ---------------------
  const existedInWatchlist = await WatchlistItem.findOne({ userId, movieId });
  // ------------------------------------------------------------

  if (existedInWatchlist) {
    return res.status(400).json({ message: "Movie already in the watchlist" });
  }

  const watchlistData = {
    userId,
    movieId,
    status: status || "PLANNED",
    rating,
    notes,
  };

  // const watchlistItem = await prisma.watchlistItem.create({
  //   data: watchlistData,
  // });

  // ------------------------- For mongoDb ---------------------
  const watchlistItem = await WatchlistItem.create(watchlistData);
  // ------------------------------------------------------------

  res.status(201).json({
    status: "success",
    data: watchlistItem,
  });
};

const deleteFromWatchlist = async (req, res) => {
  const userId = req.user._id || req.user.id;
  // const watchlistItem = await prisma.watchlistItem.findUnique({
  //   where: { id: req.params.id },
  // });

  // ------------------------- For mongoDb ---------------------
  const watchlistItem = await WatchlistItem.findById(req.params.id);

  // ------------------------------------------------------------

  // Check if item exist in watchlist
  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  // Validate if item belongs to the user
  if (!watchlistItem.userId.equals(userId)) {
    return res.status(403).json({ error: "Not allowed to delete this item!" });
  }

  // await prisma.watchlistItem.delete({
  //   where: { id: req.params.id },
  // });

  // ------------------------- For mongoDb ---------------------
  await WatchlistItem.findByIdAndDelete(req.params.id);
  // ------------------------------------------------------------

  res.status(200).json({
    status: "success",
    message: "Movie removed from watchlist!",
  });
};

const updateWatchlistItem = async (req, res) => {
  const { status, rating, notes } = req.body;
  const userId = req.user._id || req.user.id;

  // const watchlistItem = await prisma.watchlistItem.findUnique({
  //   where: { id: req.params.id },
  // });

  // ------------------------- For mongoDb ---------------------
  const watchlistItem = await WatchlistItem.findById(req.params.id);
  // ------------------------------------------------------------

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  if (!watchlistItem.userId.equals(userId)) {
    return res.status(403).json({ error: "Not allowed to update this item!" });
  }

  const updateData = {};
  if (status !== undefined) updateData.status = status.toUpperCase();
  if (rating !== undefined) updateData.rating = rating;
  if (notes !== undefined) updateData.notes = notes;

  // const updatedItem = await prisma.watchlistItem.update({
  //   where: { id: req.params.id },
  //   data: updateData,
  // });

  // ------------------------- For mongoDb ---------------------
  const updatedItem = await WatchlistItem.findByIdAndUpdate(
    req.params.id,
    { $set: updateData },
    { new: true, runValidators: true },
  );
  // ------------------------------------------------------------

  res.status(200).json({
    status: "success",
    data: updatedItem,
  });
};

const getUserWatchList = async (req, res) => {
  const userId = req.user._id || req.user.id;

  // const watchlistItems = await prisma.watchlistItem.findMany({
  //   where: { userId: userId },
  //   include: { movie: true },
  // });

  // ------------------------- For mongoDb ---------------------
  const watchlistItems = await WatchlistItem.find({ userId: userId }).populate(
    "movieId",
  );
  // ------------------------------------------------------------

  return res.status(200).json(new ApiResponse(200, { watchlistItems }));
};

export {
  addToWatchlist,
  deleteFromWatchlist,
  updateWatchlistItem,
  getUserWatchList,
};
