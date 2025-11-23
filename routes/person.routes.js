const Router = require('express');
const router = new Router();
const personController = require('../controller/person.controller');

router.post('/user', personController.createUser);
router.get('/user', personController.getUsers);
router.get('/user/:id', personController.getOneUser);
router.put('/user', personController.updateUser);
router.delete('/user/:id', personController.deleteUser);

module.exports = router;
