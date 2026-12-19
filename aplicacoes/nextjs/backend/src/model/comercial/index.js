const { Schema, model } = require("mongoose");
const oid = Schema.Types.ObjectId;
const notification = new Schema(
  {
    user: { type: oid, required: true, index: true },
    title: String,
    message: String,
    destination: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);
const subscription = new Schema(
  {
    homologationSeed: String,
    user: { type: oid, required: true, index: true },
    plan: String,
    status: String,
    until: Date,
    renew: {type:Boolean,default:true},
    method: String, amountCents: Number, currency: String, startedAt: Date, aiQueryIds:{type:[String],default:[]},
  },
  { timestamps: true },
);
const course = new Schema({
  homologationSeed: String,
  name: String,
  description: String,
  modules: [String],
});
const office = new Schema({
  homologationSeed: String,
  name: String,
  modality: String,
  members: [{ user: oid, name: String, role: String, joinedAt:{type:Date,default:Date.now} }],
  formerMembers: [{user:oid,name:String,role:String,joinedAt:Date}],
  address: {street:String,number:String,zip:String,neighborhood:String,district:String,city:String,uf:String},
  contact: {email:String,phone:String,whatsapp:String},
  pendingContact: {type:Schema.Types.Mixed,select:false},
  cnpj: String, cnpjVerified:{type:Boolean,default:false},
  closedAt: Date,
  distribution: String,
});
const request = new Schema(
  {
    homologationSeed: String,
    client: { type: oid, required: true, index: true },
    lawyer: { type: oid, required: true, index: true },
    office: {type:oid,index:true}, assignee:{type:oid,index:true}, queued:{type:Boolean,default:false},
    assignmentHistory:[{user:oid,at:Date,by:oid,reason:String}],
    area: String,
    type: String,
    status: String,
    deadline: Date,
    description: String,
    channels: [String],
    released: [String],
    reason: { type: String, select: false },
    active: { type: Boolean, default: true },
    rating: {score:Number,comment:String},
  },
  { timestamps: true },
);
request.index(
  { client: 1, lawyer: 1 },
  { unique: true, partialFilterExpression: { active: true } },
);
office.index({"members.user":1},{unique:true});
module.exports = {
  Notification: model("Notification", notification),
  Subscription: model("Subscription", subscription),
  Course: model("Course", course),
  Office: model("Office", office),
  Request: model("Request", request),
};
const operation = new Schema({homologationSeed:String,user:{type:oid,required:true,index:true},type:{type:String,required:true},data:{type:Schema.Types.Mixed,required:true},status:{type:String,default:'pendente'}},{timestamps:true});
operation.index({user:1,type:1,status:1});
operation.index({user:1,type:1,'data.courseId':1},{unique:true,partialFilterExpression:{type:'course-progress'}});
module.exports.Operation=model('Operation',operation);
