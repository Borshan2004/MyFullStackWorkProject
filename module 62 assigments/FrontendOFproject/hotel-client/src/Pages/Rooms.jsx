import React, { useEffect, useState } from 'react';
import FeaturedRooms2 from '../Compound/FeaturedRooms2';

const Rooms = () => {
    
    const [roomsp, setRoomsp] = useState([])
    
    
        useEffect(() => {
    
            fetch('http://localhost:5000/rooms')
                .then(res => res.json())
                .then(data => setRoomsp(data))
    
        }, [])

    return (
        <div>
            <FeaturedRooms2 roomsp={roomsp}></FeaturedRooms2>
        </div>
    );
};

export default Rooms;