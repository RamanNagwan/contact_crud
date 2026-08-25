import express from 'express';
import connection from './config/database.js';
import contactRoute from './routes/contactRoute.js'
import dotenv from 'dotenv';
// require('dotenv').config()

const app = express();
const port = process.env.PORT || 3005;

//database connection
connection();

// dotenv
dotenv.config();

// middelware
app.use(express.static('static'));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
app.use('/',contactRoute);

// view engine
app.set('view engine', 'ejs');


// route



// listen 
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});

//mongodb+srv://contact:<db_password>@cluster0.sjwq4bi.mongodb.net/

//mongodb://atlas-sql-6a8c8146e9dfc8998a932e51-kt7xi.a.query.mongodb.net/sample_mflix?ssl=true&authSource=admin