import { User } from '../model/contact_model.js';
import mongoose from 'mongoose';

//show all contact (home)
export const contacts = async (req, res) => {
    try {
        const users = await User.find();
        res.render('home', { users });
    } catch (err) {
        res.render('500', { message: err })
    }
};

//show contact
export const contact = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.render('404', { message: "Invalid Id" });
    }
    try {
        const showUser = await User.findOne({ _id: req.params.id });
        res.render('show-contact', { showUser });
    } catch (err) {
        res.render('500', { message: err });
    }
}

// contact GET
export const addContact = (req, res) => {
    res.render('add-contact');
};

// contact POST
export const addedContact = (req, res) => {
    const userAdd = User.insertOne({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address
    })
    res.redirect('/');
};

// update contact GET
export const updateContact = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.render('404', { message: "Invalid Id" });
    }

    try {
        const id = req.params.id;
        const user = await User.findOne({ _id: id });
        res.render('update-contact', { user });
    } catch (err) {
        res.send('500', { message: "Contact not update, Something went worng" });
    }
};


// update contact POST
export const updatedContact = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.send('404', { message: 'Invalid Id' })
    }
    try {
        await User.findByIdAndUpdate(
            { _id: req.params.id },
            {
                first_name: req.body.first_name,
                last_name: req.body.last_name,
                email: req.body.email,
                phone: req.body.phone,
                address: req.body.address
            });
        res.redirect('/');
    } catch (err) {
        res.render('500', 'Internal server error');
    }
}

// deleted contact
export const deletedContact = async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        res.render('404', { message: 'Invalid Id' });
    }
    try{
        const id = req.params.id
        await User.findByIdAndDelete({ _id: id });
        res.redirect('/');
    }catch(err){
        res.render('500',{message:err});
    }
}