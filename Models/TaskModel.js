const mongoose = require("mongoose");
const {ObjectId}= mongoose.Schema.Types;
const TaskSchema = mongoose.Schema(
  {
    projectTitle: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: false,
      minlength: 5,
      maxlength: 1000,
    },
    Assigned_To: {
      type: String,
      required: [true, "Input field required"],
      unique: true,
    },
    Assigned_by:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User",
      required:false,

    },
    projectLink: {
      type: String,
      required: false,
    },
    StartDate: {
      type: String,
      required: true,
    },
    EndDate: {
      type: String,
      required: true,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["pending", "ongoing", "completed"],
      default: "pending",
    },

    //         profilePix:{
    //     type:String,
    //     required:false,
    //     default:"https://avatar/img/djdj"
    // }
  },

  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Task", TaskSchema);
