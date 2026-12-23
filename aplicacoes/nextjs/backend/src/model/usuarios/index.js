const { Schema, model } = require("mongoose");
const schema = new Schema(
  {
    name: { type: String, required: true },
    professionalTitle: { type: String, enum: ['Dr.', 'Dra.'] },
    homologationSeed: { type: String, select: false },
    registrationComplete: { type: Boolean, default: true },
    externalIds: { type: [String], default: undefined },
    socialVerifiedEmail: { type: String, select: false },
    socialLinkChallenge: { type: Schema.Types.Mixed, select: false },
    email: { type: String, required: true, unique: true },
    cpf: { type: String, required: true, unique: true, select: false },
    passwordHash: { type: String, select: false },
    roles: {
      type: [String],
      enum: ["Cliente", "Advogado"],
      default: [],
    },
    details: { type: Schema.Types.Mixed, select: false },
    photo: { type: String, select: false },
    consents: { type: Schema.Types.Mixed, select: false },
    confirmation: { type: Schema.Types.Mixed, select: false },
    recovery: { type: Schema.Types.Mixed, select: false },
    confirmed: { type: Boolean, default: false },
    deletionRequestedAt: Date, accountDeletedAt: Date,
    phone: { type: String, default: "" },
    emailChange: {type:Schema.Types.Mixed,select:false},
    phoneChange: {type:Schema.Types.Mixed,select:false},
    oabVerifiedName: String,
    preferences: {
      channels: { type: [String], default: [] },
      time: { type: String, default: "" },
      periods: { type: [String], default: [] },
      whatsappNumber: { type: String, default: "" },
      contactEmail: { type: String, default: "" },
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
      modality: { type: String, default: "Online" },
      radiusKm: Number, city: String, uf: String,
    },
    oab: String,
    oabUf: String,
    oabValidated: { type: Boolean, default: false },
    academicValidated: { type: Boolean, default: false },
    aiHistoryEnabled: {type:Boolean,default:false},
    academic: { type: Schema.Types.Mixed, select: false },
    areas: [String],
    location: { lat: Number, lon: Number, simulated: { type: Boolean, default: false } },
    clientOnboarding: { completedAt: Date },
    lawyerOnboarding: { completedAt: Date },
  },
  { timestamps: true },
);
schema.index({ externalIds: 1 }, { unique: true, sparse: true });
const sessionSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
});
const legalDocumentSchema = new Schema({
  profile: { type: String, enum: ['Cliente','Advogado'], required: true },
  kind: { type: String, enum: ['terms','privacy'], required: true },
  version: { type: String, required: true },
  text: { type: String, required: true },
  publishedAt: { type: Date, default: Date.now },
});
legalDocumentSchema.index({profile:1,kind:1,version:1},{unique:true});
const userConsentSchema = new Schema({
  homologationSeed: String,
  user: { type: Schema.Types.ObjectId, ref:'User', required:true },
  profile: { type:String, enum:['Cliente','Advogado'], required:true },
  terms: { version:{type:String,required:true}, at:{type:Date,required:true} },
  privacy: { version:{type:String,required:true}, at:{type:Date,required:true} },
});
userConsentSchema.index({user:1,profile:1},{unique:true});
module.exports = {
  User: model('User', schema),
  Session: model('Session', sessionSchema),
  LegalDocument: model('LegalDocument', legalDocumentSchema, 'legal_documents'),
  UserConsent: model('UserConsent', userConsentSchema, 'user_consents'),
};
