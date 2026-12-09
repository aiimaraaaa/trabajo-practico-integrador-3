import { Schema, model } from "mongoose";


const coverSchema = new Schema(
  {
    color: {
      type: String,
      required: true,
      enum: ["red", "blue", "green", "black"],
    },
    imageUrl: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const playlistSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },
    visibility: {
      type: String,
      enum: ["private", "public"],
      default: "private",
    },

    
    cover: { type: coverSchema, required: true },

    
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    
    songs: [{ type: Schema.Types.ObjectId, ref: "Song" }],
  },
  { timestamps: true, versionKey: false },
);

const Playlist = model("Playlist", playlistSchema);

export default Playlist;
