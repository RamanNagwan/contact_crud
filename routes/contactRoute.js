import express from 'express';
import {contacts, contact, addContact, addedContact, updateContact, updatedContact, deletedContact} from '../controller/contactController.js';

const contactRoute = express.Router();

contactRoute.get('/', contacts);
contactRoute.get('/show-contact/:id', contact);
contactRoute.get('/add-contact', addContact);
contactRoute.post('/add-contact', addedContact);
contactRoute.get('/update-contact/:id', updateContact);
contactRoute.post('/update-contact/:id',updatedContact);
contactRoute.get('/delete-contact/:id', deletedContact );


export default contactRoute;