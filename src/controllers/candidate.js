const candidateModel = require("../models/candidate");

const getAll = async (req, res, next) => {
  try {
    const { status, name } = req.query;
    const candidates = await candidateModel.findAll({ status, name });
    res.status(200).json(candidates);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const candidate = await candidateModel.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: "candidate not found" });
    }
    res.status(200).json(candidate);
  } catch (err) {
    next(err);
  }
};

const createCandidate = async (req, res, next) => {
  try {
    const candidate = await candidateModel.create(req.body);
    res.status(201).json(candidate);
  } catch (err) {
    next(err);
  }
};

const deleteCandidate = async (req, res, next) => {
  try {
    const deleted = await candidateModel.deleteById(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "candidate not found" });
    }
    res.status(200).json({ message: "candidate deleted successfully" });
  } catch (err) {
    next(err);
  }
};

const updateCandidate = async (req, res, next) => {
  try {
    const candidate = await candidateModel.updateById(req.params.id, req.body);
    if (!candidate) {
      return res.status(404).json({ error: "candidate not found" });
    }
    res.status(200).json(candidate);
  } catch (err) {
    next(err);
  }
};

exports.getAll = getAll;
exports.getById = getById;
exports.createCandidate = createCandidate;
exports.deleteCandidate = deleteCandidate;
exports.updateCandidate = updateCandidate;
