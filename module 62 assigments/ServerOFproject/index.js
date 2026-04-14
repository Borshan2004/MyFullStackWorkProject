const express = require('express');
const cors = require('cors');


const port = 5000;

const app = express();

const client= require('./config/db');


const roomsRoute = require('./routes/rooms.route');
const reviewsRoute = require('./routes/reviews.route');
const bookingsRoute = require('./routes/bookings.route');

app.use(cors());
app.use(express.json());



app.use('/rooms', roomsRoute);
app.use('/reviews', reviewsRoute);
app.use('/bookings', bookingsRoute);

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
  
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    app.listen(port, () => {
    console.log(`Hotel server is running on port ${port}`);
});
    
} 
catch (error) {
    // This catches errors during the initial connection
    console.error("Failed to connect to MongoDB", error);
  }

  
}
run().catch(console.dir);








app.get('/', (req, res) => {
    res.send('Hotel server is running');
});








