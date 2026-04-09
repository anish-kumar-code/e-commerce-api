import express from 'express';

const mobileRouter = express.Router();

mobileRouter.get('/mobileapp', (req,res)=>{
    res.send("Hey, i am mobile app route");
})

export default mobileRouter;