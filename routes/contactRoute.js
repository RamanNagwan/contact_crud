import express from 'express';
import { contacts, contact, addContact, addedContact, updateContact, updatedContact, deletedContact } from '../controller/contactController.js';
import { body, validationResult } from 'express-validator';

const contactRoute = express.Router();

//Validation Rules
const contactValidation = [
    body('email').isEmail().withMessage('Please enter valid email')
        .notEmpty().withMessage('Email field is required'),
    body('first_name').notEmpty().withMessage('first name required'),
    body('last_name').notEmpty().withMessage('last name is required'),
    body('phone').notEmpty().withMessage('Phone number is required')
        .isNumeric().withMessage('Please enter valid number')
];


contactRoute.get('/', contacts);
contactRoute.get('/show-contact/:id', contact);
contactRoute.get('/add-contact', addContact);
contactRoute.post('/add-contact', contactValidation, addedContact);
contactRoute.get('/update-contact/:id', updateContact);
contactRoute.post('/update-contact/:id', updatedContact);
contactRoute.get('/delete-contact/:id', deletedContact);


export default contactRoute;