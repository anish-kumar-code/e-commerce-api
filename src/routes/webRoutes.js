import express from 'express';
import { loginUser, profile, registerUser } from '../controller/web/authController.js';

const webRouter = express.Router();

// webRouter.get('/abc', (req,res)=>{
//     res.send("Hey, i am web route");
// })

webRouter.post('/auth/registeruser', registerUser)
webRouter.post('/auth/loginuser', loginUser)
webRouter.post('/profile', profile)

export default webRouter;