const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, "Email is invalid"],
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
      minlength: [2, "Position must be at least 2 characters"],
    },
    status: {
      type: String,
      enum: ["Pending", "Reviewed", "Rejected"],
      default: "Pending",
    },
    deleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

const Candidate = mongoose.model("Candidate", candidateSchema);

// se construye el filtro a nivel de query de mongoose y se excluyen los soft-deleted
exports.findAll = async ({ status, name } = {}) => {
  const filter = { deleted: false };
  if (status) filter.status = status;
  if (name) filter.name = { $regex: name, $options: "i" };
  return Candidate.find(filter);
};

exports.findById = async (id) => {
  const candidate = await Candidate.findById(id);
  if (!candidate || candidate.deleted) return null;
  return candidate;
};

exports.create = async (candidate) => {
  return Candidate.create(candidate);
};

// soft delete: marca deletedAt en lugar de borrar el documento de la BD
exports.deleteById = async (id) => {
  const updated = await Candidate.findByIdAndUpdate(
    id,
    { deletedAt: new Date() },
    { new: true },
  );
  return updated !== null;
};

exports.updateById = async (id, data) => {
  return Candidate.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};
