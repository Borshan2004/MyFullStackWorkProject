const express = require('express');
const router = express.Router();
const client = require('../config/db');
const { ObjectId } = require('mongodb');


const bookingsCollection = client.db('hotelDB').collection('bookings');


router.post('/', async (req, res) => {
    const booking = req.body;
    const result = await bookingsCollection.insertOne(booking);
    res.send(result);
})


router.get('/', async (req, res) => {
    const email = req.query.userEmail;
    // if(email!== req.decoded.email){
    //     return res.status(403).send('Access denied');
    // }

    let query = {};
    if (email) {
        query = { userEmail: email };
    }

    const result = await bookingsCollection.find(query).toArray();
    res.send(result);
})

router.get('/:id', async (req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await bookingsCollection.findOne(query);
    res.send(result);
})

router.delete('/:id', async (req, res) => {
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await bookingsCollection.deleteOne(query);
    res.send(result);
})

router.patch('/:id', async (req, res) => {
    const id = req.params.id;
    const filter = { _id: new ObjectId(id) };
    const updateDoc = {
        $set: {
            bookingDate: req.body.bookingDate
        }
    }
    const result = await bookingsCollection.updateOne(filter, updateDoc);
    res.send(result);
})






module.exports = router;