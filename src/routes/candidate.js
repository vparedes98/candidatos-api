const express = require("express");
const candidateController = require("../controllers/candidate");

const router = express.Router();

router.get("/all/", candidateController.getAll);
router.get("/:id", candidateController.getById);
router.post("/two/:id", candidateController.createCandidate);
router.put("/three/:id", candidateController.updateCandidate);
router.delete("/four/:id", candidateController.deleteCandidate);

module.exports = router;
