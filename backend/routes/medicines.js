const express = require('express');
const router = express.Router();

const medicinesController = require('../controllers/medicinesController');

router.get('/', medicinesController.listMedicines);
router.post('/', medicinesController.addMedicine);
router.delete('/:id', medicinesController.deleteMedicine);

// ❗ VERY IMPORTANT — LIST COLD STORAGE MEDICINES
router.get('/cold', medicinesController.listColdMedicines);

module.exports = router;
