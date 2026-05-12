const express = require('express');
const jobController = require('../controllers/jobs');

const router = express.Router();

router.get('/', jobController.getAll);
router.get('/:id', jobController.getById);
router.post('/', jobController.createJob);
router.put('/:id', jobController.updateJob);
router.delete('/:id', jobController.deleteJob);

module.exports = router;