import { prisma } from "../config/db";
import { Movie } from "../models/movie.model";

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

export { addToMovies, updateMovie, deleteMovie };
