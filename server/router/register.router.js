
import express from 'express';

const router = express.Router();

//to link controller
import * as registerController from '../controller/register.controller.js';
router.post("/",registerController.save);

 router.patch("/update",registerController.update);
 router.delete("/delete",registerController.deleteuser);
 router.post("/login",registerController.login);
export default router;