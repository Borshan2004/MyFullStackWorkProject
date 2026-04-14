const express = require('express');
const router = express.Router();//app
const client = require('../config/db');//client data


const roomsCollection = client.db('hotelDB').collection('rooms');

router.get('/',async(req,res)=>{

    const result = await roomsCollection.find().toArray();
    res.send(result);
})

router.get('/:id',async(req,res)=>{
    const id = req.params.id;
    const query = {_id: id};
    const result = await roomsCollection.findOne(query);
    res.send(result);
})



module.exports = router;