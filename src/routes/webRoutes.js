import express from 'express';
import { loginUser, registerUser } from '../controller/web/authController.js';

const webRouter = express.Router();

// webRouter.get('/abc', (req,res)=>{
//     res.send("Hey, i am web route");
// })

webRouter.post('/auth/registeruser', registerUser)
webRouter.post('/auth/loginuser', loginUser)

export default webRouter;