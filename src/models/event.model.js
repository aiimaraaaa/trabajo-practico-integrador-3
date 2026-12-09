import { Schema, model } from "mongoose";

const songSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    artist: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);


songSchema.virtual("playlists", {
  ref: "Playlist",
  localField: "_id",
  foreignField: "songs",
});

const Song = model("Song", songSchema);

export default Song;
