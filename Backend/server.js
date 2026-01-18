require('dotenv').config();
const express = require('express')
const cookieParser = require('cookie-parser')
const cors = require('cors'); 
const redisClient = require('./src/config/redisClient');
const app = express();
const main = require('./src/config/db')
app.use(express.json())
app.use(cookieParser())

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

const authRouter = require('./src/routes/AuthRoutes');
const problemRouter = require('./src/routes/ProblemRoutes');
const submitRouter = require('./src/routes/SubmitRoutes');

app.use('/auth',authRouter);
app.use('/problem',problemRouter)
app.use('/problem',submitRouter)


const InitialiseConnection  = async ()=>{
    try{
        await Promise.all([main(),redisClient.connect()]);
        console.log("DB Connected Successfully");
        app.listen(process.env.PORT,cd ()=>{
        console.log("Server running at port:",process.env.PORT);
})
    }
    catch(err){
        console.log("error occured" + err)
    }
}

InitialiseConnection();

