const express = require('express');
const router = express.Router();    
const client = require('../config/db');
const { ObjectId } = require('mongodb');

const reviewsCollection = client.db('hotelDB').collection('reviews');


router.get('/',async(req,res)=>{
    const result = await reviewsCollection.find().toArray();
    res.send(result);
})

router.get('/:id',async(req,res)=>{
    const id = req.params.id;
    const query = {_id: new ObjectId(id)};
    const result = await reviewsCollection.findOne(query);
    res.send(result);
})

router.get('/rrid/:id',async(req,res)=>{
    const id = req.params.id;
    const query = {room_id: id};
    const result = await reviewsCollection.findOne(query);
    res.send(result);
})

router.post('/',async(req,res)=>{
    const review = req.body;
    const result = await reviewsCollection.insertOne(review);
    res.send(result);
})


router.patch('/:id',async(req,res)=>{

    const id = req.params.id;
    const filter = {_id: new ObjectId(id)};
    const updateDoc = {
        $set: {
            date: req.body.date
        }
    }
    const result = await reviewsCollection.updateOne(filter,updateDoc);
    res.send(result);

})

module.exports = router;
