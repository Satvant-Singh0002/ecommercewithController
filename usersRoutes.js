const express = require('express');
const router = express.Router();
const usercontroller=require('../controller/userController');

router.get('/',usercontroller.getAllUsers);

router.get('/:id',usercontroller.getUserById);

router.post('/',usercontroller.addUser);

module.exports = router;
