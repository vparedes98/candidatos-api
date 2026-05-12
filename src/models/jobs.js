const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "company is required"],
      trim: true,
      minlength: [2, "Company must be at least 2 characters"],
    },
    title: {
      type: String,
      required: [true, "title is required"],
      minlength: [2, "Title must be at least 2 characters"],
      trim: true,
    },
    salary: {
      type: Number,
      required: [true, "salary is required"],
      min: [0, "Salary must be a positive number"],
    },
    status: {
      type: String,
      enum: ["Open", "Closed"],
      default: "Open",
    },
    deleted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const Jobs = mongoose.model("Jobs", jobSchema);

exports.findAll = async ({ status } = {}) => {
  const filters = { deleted: false };
  if (status) {
    filters.status = status;
  }
  const jobs = await Jobs.find(filters);
  return jobs;
};

exports.findById = async (id) => {
  const job = await Jobs.findById(id);
  return job;
};

exports.create = async (job) => {
  const created = await Jobs.create(job);
  return created;
};

exports.updateById = async (id, data) => {
  const job = await Jobs.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return job;
};

exports.deleteById = async (id) => {
  const job = await Jobs.findByIdAndUpdate(
    id,
    { deleted: true },
    { new: true },
  );
  return job;
};
