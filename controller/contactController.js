import {User} from '../model/contact_model.js';

//show all contact (home)
export const contacts = async (req, res) => {
    const users = await User.find();
    res.render('home', { users });
};

//show contact
export const contact = async (req, res) => {
    const showUser = await User.findOne({ _id: req.params.id });
    res.render('show-contact', { showUser });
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
export const updateContact =  async (req, res) => {
    const id = req.params.id;
    const user = await User.findOne({ _id: id });
    res.render('update-contact', { user });
};


// update contact POST
export const updatedContact = async (req, res) => {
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
}

// deleted contact
export const deletedContact = async(req, res) => {
    const id = req.params.id
    const deleteContact = await User.findByIdAndDelete({_id:id});
    res.redirect('/');
}