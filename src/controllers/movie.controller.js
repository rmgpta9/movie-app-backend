import { prisma } from "../config/db";

const addToMovies = async (req, res) => {
  const { title, overview, releaseYear, genres, runtime, posterUrl } = req.body;
  const userId = req.user.id;

  const newItem = await prisma.movie.create({
    data: {
      title,
      overview,
      releaseYear,
      genres,
      posterUrl,
      runtime,
      createdBy: userId,
    },
  });

  res.status(200).json({ status: "success", data: newItem });
};

const updateMovie = async (req, res) => {
  const { title, overview, releaseYear, genres, posterUrl } = req.body;

  const userId = req.user.id;
  const id = req.params.id;

  const movieExist = await prisma.movie.findUnique({
    where: { id: id },
  });

  if (!movieExist) {
    return res.status(400).json({ error: "Movie does not exist" });
  }

  if (movieExist.createdBy !== userId) {
    return res
      .status(400)
      .json({ error: "Do not have permissions to update this movie" });
  }
  let updateData = {};
  if (title !== undefined) updateData.title = title;
  if (releaseYear !== undefined) updateData.releaseYear = overview;
  if (releaseYear !== undefined) updateData.releaseYear = releaseYear;
  if (genres !== undefined) updateData.genres = genres;
  if (posterUrl !== undefined) updateData.posterUrl = posterUrl;

  const response = await prisma.movie.update({
    where: { id: id },
    data: updateData,
  });

  res.status(200).json({
    status: "success",
    message: "Movie updated successfully!",
    data: response,
  });
};

const deleteMovie = async (req, res) => {
  const userId = req.user.id;
  const id = req.params.id;

  const movieExist = await prisma.movie.findUnique({
    where: { id: id },
  });

  if (!movieExist) {
    return res.status(400).json({ error: "Movie does not exist" });
  }

  if (movieExist.createdBy !== userId) {
    return res
      .status(400)
      .json({ error: "Do not have permissions to delete this movie" });
  }

  const response = await prisma.movie.delete({
    where: { id: id },
  });
  console.log("response---->>>", response);

  res.status(200).json({
    status: "success",
    message: "Movie deleted successfully!",
  });
};

export { addToMovies, updateMovie, deleteMovie };
