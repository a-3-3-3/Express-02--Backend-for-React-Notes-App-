import { Schema, model } from "mongoose";

const NoteSchema = new Schema({
  userId: { type: String, required: true },
  title: { type: String, require: true },
  content: { type: String, require: true },
  tags: { type: [String], default: [] },
  createdOn: { type: Date, default: new Date().getTime() },
}// ,
  // { timestamps: true }
);

export const Note = model("Model", NoteSchema)

