const { Schema, model } = require("mongoose");
const schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    cpf: { type: String, required: true, unique: true, select: false },
    passwordHash: { type: String, required: true, select: false },
    roles: {
      type: [String],
      enum: ["Cliente", "Advogado", "Estudante"],
      required: true,
    },
    details: { type: Schema.Types.Mixed, select: false },
    photo: { type: String, select: false },
    consents: { type: Schema.Types.Mixed, select: false },
    confirmation: { type: Schema.Types.Mixed, select: false },
    recovery: { type: Schema.Types.Mixed, select: false },
    confirmed: { type: Boolean, default: false },
    phone: { type: String, default: "" },
    preferences: {
      channels: { type: [String], default: [] },
      time: { type: String, default: "" },
      notifications: { type: Boolean, default: true },
      location: { type: Boolean, default: false },
      marketing: { type: Boolean, default: false },
    },
    agenda: {
      type: [
        new Schema(
          { active: Boolean, start: String, end: String },
          { _id: false },
        ),
      ],
      default: () =>
        Array.from({ length: 7 }, () => ({
          active: false,
          start: "09:00",
          end: "18:00",
        })),
    },
    availability: {
      online: { type: Boolean, default: false },
      priority: { type: Boolean, default: true },
      consultation: { type: Boolean, default: true },
    },
    oab: String,
    oabValidated: { type: Boolean, default: false },
    academicValidated: { type: Boolean, default: false },
    areas: [String],
    location: { lat: Number, lon: Number },
  },
  { timestamps: true },
);
const sessionSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});
module.exports = {
  User: model("User", schema),
  Session: model("Session", sessionSchema),
};
