const jobsModel = require("../models/jobs");

const getAll = async (req, res, next) => {
    try {
        const status = req.query.status;
        const jobs = await jobsModel.findAll({ status });
        res.status(200).json(jobs);
    } catch (err) {
        next(err);
    }
};

const getById = async (req, res, next) => {
    try {
        const job = await jobsModel.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json(job);
    } catch (err) {
        next(err);
    }
};

const createJob = async (req, res, next) => {
    try {
        const job = await jobsModel.create(req.body);
        res.status(201).json(job);
    } catch (err) {
        next(err);
    }
};

const updateJob = async (req, res, next) => {
    try {
        const job = await jobsModel.updateById(req.params.id, req.body);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json(job);
    } catch (err) {
        next(err);
    }
};

const deleteJob = async (req, res, next) => {
    try {
        const job = await jobsModel.deleteById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.status(200).json({ message: "Job deleted successfully" });
    } catch (err) {
        next(err);
    }
};

exports.getAll = getAll;
exports.getById = getById;
exports.createJob = createJob;
exports.updateJob = updateJob;
exports.deleteJob = deleteJob;