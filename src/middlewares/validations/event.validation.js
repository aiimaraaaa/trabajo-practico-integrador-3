import { body, param } from "express-validator";
import Song from "../../models/mongoose/song.model.js";

export const createSongValidation = [
  
  body("title")
    .trim()
    .notEmpty()
    .withMessage("El título es obligatorio")
    .bail()
    .isLength({ min: 2, max: 100 })
    .withMessage("El título debe tener entre 2 y 100 caracteres")
    .bail()
    .custom(async (value) => {
      const song = await Song.findOne({ title: value });
      if (song) {
        throw new Error("Ya existe una canción con ese título");
      }
      return true;
    }),

  
  body("artist")
    .trim()
    .notEmpty()
    .withMessage("El artista es obligatorio")
    .bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("El artista debe tener entre 2 y 50 caracteres"),
];

export const songIdValidation = [
  param("id").isMongoId().withMessage("El ID de la canción no es válido"),
];
