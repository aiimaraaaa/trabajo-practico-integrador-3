import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    
    username: { type: String, required: true, unique: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    profile: {
      type: new Schema(
        {
          nickname: { type: String, required: true },
          firstName: { type: String, required: true },
          lastName: { type: String, required: true },
          phone: { type: String },
        },
        { _id: false },
      ),
      required: true,
    },

    
    deletedAt: { type: Date, default: null },
  },
  {
    timestamps: true,
    versionKey: false,
    
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);


userSchema.virtual("playlists", {
  ref: "Playlist",
  localField: "_id",
  foreignField: "owner",
});

const User = model("User", userSchema);

export default User;
