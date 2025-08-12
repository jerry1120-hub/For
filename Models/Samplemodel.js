const mongoose = require("mongoose");
const SampleSchema = mongoose.Schema(
  {
    ///Project Title is an example of a data field
    // and you can add other data fields
    projectTitle: {
      type: String,
      required: false,
    },

  },

  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Sample", SampleSchema);
