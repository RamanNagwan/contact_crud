import express from 'express';
import mongoose from 'mongoose';
import { User } from './model/contact_model.js';

const app = express();
const port = 3004;

mongoose.connect('mongodb://127.0.0.1:27017/contact')
    .then(() => {
        console.log('database has been connected');
    }).catch(err => console.error(`MongoDB connection error ${err}`));

// middelware
app.use(express.static('static'));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

// view engine
app.set('view engine', 'ejs');


//show all contact (home)
app.get('/', async (req, res) => {
    const users = await User.find();
    res.render('home', { users });
});

// show single contact
app.get('/show-contact/:id', async (req, res) => {
    const showUser = await User.findOne({ _id: req.params.id });
    res.render('show-contact', { showUser });
});

//contact form
app.get('/add-contact', (req, res) => {
    res.render('add-contact');
});

//contact add
app.post('/add-contact', (req, res) => {
    const userAdd = User.insertOne({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address
    })
    res.redirect('/');
});


// Update GET
app.get('/update-contact/:id', async (req, res) => {
    const id = req.params.id;
    const user = await User.findOne({ _id: id });
    // console.log(req.params);
    res.render('update-contact', { user });
});

// Update POST
app.post('/update-contact/:id',async (req, res) => {
    const id = req.params.id;
    const updated = await User.findByIdAndUpdate(
        { _id: req.params.id },
        {
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address
        });
    res.redirect('/');
});

// Delete contact
app.get('/delete-contact/:id', async(req, res) => {
    const id = req.params.id
    const deleteContact = await User.findByIdAndDelete({_id:id});
    res.redirect('/');
})

// listen 
app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});

//mongodb+srv://contact:<db_password>@cluster0.sjwq4bi.mongodb.net/

//mongodb://atlas-sql-6a8c8146e9dfc8998a932e51-kt7xi.a.query.mongodb.net/sample_mflix?ssl=true&authSource=admin