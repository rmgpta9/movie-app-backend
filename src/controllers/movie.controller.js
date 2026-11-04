import { prisma } from "../config/db";
import { Movie } from "../models/movie.model";
import ApiError from "../utils/apiError";
import ApiResponse from "../utils/apiResponse";

const addToMovies = async (req, res) => {
  const { title, overview, releaseYear, genres, runtime, posterUrl } = req.body;
  const userId = req.user._id ?? req.user.id;

  const newMovieData = {
    title,
    overview,
    releaseYear,
    genres,
    posterUrl,
    runtime,
    createdBy: userId,
  };

  // const newItem = await prisma.movie.create({
  //   data: newMovieData,
  // });

  // ------------------------- For mongoDb ---------------------
  const newItem = await Movie.create(newMovieData);
  // ------------------------------------------------------------

  res.status(200).json({ status: "success", data: newItem });
};

const updateMovie = async (req, res) => {
  const { title, overview, releaseYear, genres, posterUrl } = req.body;

  const userId = req.user._id ?? req.user.id;
  const id = req.params.id;

  // const movieExist = await prisma.movie.findUnique({
  //   where: { id: id },
  // });

  // ------------------------- For mongoDb ---------------------
  const movieExist = await Movie.findById(id);
  // ------------------------------------------------------------

  if (!movieExist) {
    return res.status(400).json({ error: "Movie does not exist" });
  }

  if (!movieExist.createdBy.equals(userId)) {
    return res
      .status(403)
      .json({ error: "Do not have permissions to update this movie" });
  }
  let updateData = {};
  if (title !== undefined) updateData.title = title;
  if (overview !== undefined) updateData.overview = overview;
  if (releaseYear !== undefined) updateData.releaseYear = releaseYear;
  if (genres !== undefined) updateData.genres = genres;
  if (posterUrl !== undefined) updateData.posterUrl = posterUrl;

  // const response = await prisma.movie.update({
  //   where: { id: id },
  //   data: updateData,
  // });

  // ------------------------- For mongoDb ---------------------
  const response = await Movie.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true },
  );
  // ------------------------------------------------------------

  res.status(200).json({
    status: "success",
    message: "Movie updated successfully!",
    data: response,
  });
};

const deleteMovie = async (req, res) => {
  const userId = req.user._id ?? req.user.id;
  const id = req.params.id;

  // const movieExist = await prisma.movie.findUnique({
  //   where: { id: id },
  // });

  // ------------------------- For mongoDb ---------------------
  const movieExist = await Movie.findById(id);
  // ------------------------------------------------------------

  if (!movieExist) {
    return res.status(400).json({ error: "Movie does not exist" });
  }

  if (!movieExist.createdBy.equals(userId)) {
    return res
      .status(403)
      .json({ error: "Do not have permissions to delete this movie" });
  }

  // const response = await prisma.movie.delete({
  //   where: { id: id },
  // });

  // ------------------------- For mongoDb ---------------------
  const response = await Movie.findByIdAndDelete(id);
  // ------------------------------------------------------------

  res.status(200).json({
    status: "success",
    message: "Movie deleted successfully!",
  });
};

const getUserMovies = async (req, res) => {
  const userId = req.user._id ?? req.user.id;

  // const movies = await prisma.movie.findMany({
  //   where: { createdBy: userId },
  // });

  // ------------------------- For mongoDb ---------------------
  const movies = await Movie.find({ createdBy: userId });
  // ------------------------------------------------------------

  return res.status(200).json(new ApiResponse(200, { movies }));
};

const getMovieById = async (req, res) => {
  const id = req.params.id;

  // const movie = await prisma.movie.findUnique({
  //   where: { id: id },
  // });

  // ------------------------- For mongoDb ---------------------
  const movie = await Movie.findById(id);
  // ------------------------------------------------------------

  if (!movie) {
    throw new ApiError(404, "Movie not found");
  }

  return res.status(200).json(new ApiResponse(200, { movie }));
};

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const getMovies = async (req, res) => {
  const { page, limit, search, genre, sort } = req.validated.query;

  const sortField = sort.replace(/^-/, "");
  const sortOrder = sort.startsWith("-") ? -1 : 1;

  // const where = {
  //   ...(search && { title: { contains: search, mode: "insensitive" } }),
  //   ...(genre && { genres: { has: genre } }),
  // };
  // const [movies, totalDocs] = await prisma.$transaction([
  //   prisma.movie.findMany({
  //     where,
  //     orderBy: [{ [sortField]: sortOrder === -1 ? "desc" : "asc" }, { id: "asc" }],
  //     skip: (page - 1) * limit,
  //     take: limit,
  //   }),
  //   prisma.movie.count({ where }),
  // ]);

  // ------------------------- For mongoDb ---------------------
  const match = {};
  if (search) {
    match.title = { $regex: escapeRegex(search), $options: "i" };
  }
  if (genre) {
    match.genres = { $regex: `^${escapeRegex(genre)}$`, $options: "i" };
  }

  const aggregate = Movie.aggregate([
    { $match: match },
    // _id as tie-breaker so pages stay stable when sort values are equal
    { $sort: { [sortField]: sortOrder, _id: 1 } },
  ]);

  const result = await Movie.aggregatePaginate(aggregate, { page, limit });
  // ------------------------------------------------------------

  return res.status(200).json(
    new ApiResponse(200, {
      movies: result.docs,
      pagination: {
        totalDocs: result.totalDocs,
        totalPages: result.totalPages,
        page: result.page,
        limit: result.limit,
        hasNextPage: result.hasNextPage,
        hasPrevPage: result.hasPrevPage,
      },
    }),
  );
};

export {
  addToMovies,
  updateMovie,
  deleteMovie,
  getUserMovies,
  getMovieById,
  getMovies,
};
