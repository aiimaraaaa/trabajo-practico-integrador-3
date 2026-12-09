import { matchedData } from "express-validator";
import Song from "../models/mongoose/song.model.js";
import Playlist from "../models/mongoose/playlist.model.js";
import { EventModel } from "../models/event.model.js";

export const create = async (req, res) => {
  try {
    const data = matchedData(req);

    const song = await Song.create(data);
    data.organizer = req.user.id;

    return res
      .status(201)
      .json({ message: "Canción creada correctamente", data: song });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", data: null });
  }
};

export const getAll = async (req, res) => {
  try {
    let songs;

    
    songs = await Song.find().populate("playlists", "name visibility");

    return res
      .status(200)
      .json({ message: "Canciones obtenidas correctamente", data: songs });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", data: null });
  }
};

export const remove = async (req, res) => {
  try {
    const { id } = matchedData(req);
    let song = null;

    
    song = await Song.findByIdAndDelete(id);

    if (song) {
      const playlists = await Playlist.find({ songs: song._id });

      for (const playlist of playlists) {
        playlist.songs = playlist.songs.filter(
          (songId) => songId.toString() !== song._id.toString(),
        );
        await playlist.save();
      }
    }

    if (!song) {
      return res
        .status(404)
        .json({ message: "Canción no encontrada", data: null });
    }

    return res
      .status(200)
      .json({ message: "Canción eliminada correctamente", data: null });
    const events = await EventModel.find({ organizer: req.user.id }).populate(
      "categories",
      "name",
    );
    return res.status(200).json({ data: events });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error interno del servidor", data: null });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await EventModel.findById(req.params.id)
      .populate("organizer", "username email")
      .populate("categories", "name");
    if (!event) return res.status(404).json({ msg: "Evento no encontrado" });
    return res.status(200).json({ data: event });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const data = matchedData(req);
    const updatedEvent = await EventModel.findByIdAndUpdate(
      req.params.id,
      data,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!updatedEvent)
      return res.status(404).json({ msg: "Evento no encontrado" });
    return res
      .status(200)
      .json({ msg: "Evento actualizado", data: updatedEvent });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const deletedEvent = await EventModel.findByIdAndDelete(req.params.id);
    if (!deletedEvent)
      return res.status(404).json({ msg: "Evento no encontrado" });
    return res.status(200).json({ msg: "Evento eliminado correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};
