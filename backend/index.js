import express, { response } from "express";
import { port, mongodb } from './config.js';
import mongoose from "mongoose";
import { DT } from "./modules/module1.js";
import personroute from "./routes/personroute.js"
import cors from 'cors'



const app = express()

app.use(express.json());

/* import './routes/userroute.js'; */

// Removed Hapi.serve block as it was undefined and crashing the app
app.use(cors());

app.get('/', (request, response) => {
    console.log(request);
    return response.status(200).send('king euclides is cumming fiiiiirrrrrrssssstttt');
})


app.use('/data', personroute)



mongoose
    .connect(mongodb, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })

    .then(() => {
        console.log("connection secsseful")
        app.listen(port, () => {
            console.log(`${port}`);
        })
    })

    .catch((error) => {
        console.error(error);
    })
