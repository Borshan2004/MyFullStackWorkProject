import React, { use, useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { AuthContext } from '../AuthOperation/AuthContext';

const RoomDetails = () => {
    const { id } = useParams();
    const { userA } = useContext(AuthContext)
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingSuccess, setBookingSuccess] = useState(false);


    console.log('Current User:', userA); // Debugging line to check userA value

    // Mocking actual reviews since they aren't in your initial DB snippet
    // In a real app, these would come from your 'reviews' collection
    const [reviews, setReviews] = useState([]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [startDate, setStartDate] = useState(new Date());
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
        // Fetch room details
        fetch(`http://localhost:5000/rooms/${id}`)
            .then(res => res.json())
            .then(data => {
                setRoom(data);
                setLoading(false);
            });

    
      

    }, [id]);

    useEffect(() => {
           fetch(`http://localhost:5000/reviews/rrid/${id}`)
            .then(res => res.json())
            .then(data => setReviews(data)) // Debugging line to check reviews data;
     }, []);

     console.log('Fetched Reviews:', reviews); // Debugging line to check reviews data








    // Debugging line to check room data
    const handleBookingConfirm = async() => {

        const bookingData = {
            roomId: room._id,
            roomName: room.room_name,
            userEmail: userA?.email, // From your AuthContext
            bookingDate: startDate.toISOString(), // Standard format for DBs
            price: room.price_per_night,
            roomImage: room.images[0]
        };

        console.log('Booking Data to Save:', bookingData);



        try{

            const response = await fetch('http://localhost:5000/bookings', {
                method: 'POST',
                headers: {  
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookingData)
            });
            setBookingSuccess(true);
            console.log('Booking saved successfully:', response);

            if(response.ok){
                const fetchresponse = await fetch(`http://localhost:5000/rooms/${room._id}`, {
                    method: 'PATCH',
                    headers: {  
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ availability: false })
                })

                if(fetchresponse.ok){
                    setRoom({ ...room, availability: false });
                }
            }


        }
        catch(error){
            console.error('Error saving booking:', error);
            alert('Failed to save booking. Please try again.');
            return;
        }


        setIsBooking(true);
        // Here you would typically send the booking details to your backend
        // For this example, we'll just simulate a successful booking after 2 seconds
        setTimeout(() => {
            setIsBooking(false);
            setIsModalOpen(false);
            alert('Booking confirmed! (This is a simulation.)');
        }, 2000);
    };


    if (loading) return <div className="text-center p-20 text-xl font-bold">Loading Oceanstay Luxury...</div>;
    if (!room) return <div className="text-center p-20 text-xl text-red-500">Room not found.</div>;

    return (
        <div className="bg-white min-h-screen pb-24">
            {/* 1. Image Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 h-100 md:h-125">
                <img src={room.images[0]} alt="Main" className="w-full " />
                <div className="hidden md:grid grid-rows-2 gap-2">
                    <img src={room.images[1]} alt="Secondary" className="w-full h-full object-cover" />
                    {/* <div className="bg-slate-100 flex items-center justify-center text-slate-500 font-medium">
                        View All {room.images.length} Photos
                    </div> */}
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4  md:py-48 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column: Details */}
                <div className="lg:col-span-2">
                    <div className="mb-6">
                        <h1 className="text-4xl font-bold text-slate-900">{room.room_name}</h1>
                        <p className="text-lg text-blue-600 font-semibold">{room.name} • {room.location.lat}, {room.location.lng}</p>
                    </div>

                    <hr className="my-6" />

                    {/* Room Specs */}
                    <div className="flex flex-wrap gap-6 text-slate-700 mb-8">
                        <div className="border rounded-lg p-4 flex-1 min-w-30 text-center">
                            <span className="block text-sm text-slate-400">Type</span>
                            <span className="font-bold">{room.room_type}</span>
                        </div>
                        <div className="border rounded-lg p-4 flex-1 min-w-30 text-center">
                            <span className="block text-sm text-slate-400">Occupancy</span>
                            <span className="font-bold">{room.max_occupancy} Guests</span>
                        </div>
                        <div className="border rounded-lg p-4 flex-1 min-w-30 text-center">
                            <span className="block text-sm text-slate-400">Size</span>
                            <span className="font-bold">{room.room_size || 'N/A'}</span>
                        </div>
                    </div>

                    {/* Description */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold mb-4 text-slate-800">About this room</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{room.description}</p>
                    </section>

                    {/* Amenities */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold mb-4 text-slate-800">What this place offers</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {room.amenities.map((item, index) => (
                                <div key={index} className="flex items-center text-slate-600">
                                    <span className="mr-2 text-blue-500">✓</span> {item}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Special Offers */}
                    {room.special_offers && (
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-10">
                            <p className="text-yellow-800 font-medium italic">✨ Special Offer: {room.special_offers}</p>
                        </div>
                    )}

                    {/* Reviews Section */}
                    <section className="mt-12 border-t pt-10">
                        <h2 className="text-2xl font-bold mb-6 text-slate-800">
                            User Reviews ({room.total_reviews})
                        </h2>

                        {reviews.length > 0 ? (
                            <div className="space-y-6">
                                {reviews.map((rev, i) => (
                                    <div key={i} className="border-b pb-6">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold">
                                                {rev.username[0]}
                                            </div>
                                            <div>
                                                <p className="font-bold">{rev.username}</p>
                                                <p className="text-xs text-slate-400">{rev.date}</p>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 italic">"{rev.comment}"</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-slate-50 rounded-xl p-10 text-center border-2 border-dashed border-slate-200">
                                <p className="text-slate-500 text-lg">No reviews for this room yet.</p>
                                <p className="text-sm text-slate-400">Be the first to share your experience after your stay!</p>
                            </div>
                        )}
                    </section>
                </div>

                {/* Right Column: Booking Card (Sticky) */}
                <div className="relative">
                    <div className="sticky top-10 border rounded-2xl shadow-xl p-6 bg-white border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-2xl font-bold">${room.price_per_night} <span className="text-sm font-normal text-slate-500">/ night</span></span>
                            <span className="text-sm text-blue-600 font-semibold">{room.availability ? 'Available' : 'Sold Out'}</span>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            disabled={!room.availability}
                            className={`px-8 py-3 rounded-lg font-bold text-white ${room.availability ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
                                }`}
                        >
                            {room.availability ? 'Book Now' : 'Room Already Booked'}
                        </button>
                        <p className="text-center text-xs text-slate-400 mt-4">You won't be charged yet</p>
                    </div>
                </div>
            </div>

            {/* --- BOOKING MODAL --- */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden transition-all transform scale-100">
                        {/* Modal Header */}
                        <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
                            <h2 className="text-xl font-bold">Confirm Your Stay</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
                        </div>

                        {/* Modal Body: Summary */}
                        <div className="p-6">
                            <div className="flex gap-4 mb-6">
                                <img src={room.images[0]} className="w-24 h-24 object-cover rounded-lg" alt="room" />
                                <div>
                                    <h3 className="font-bold text-lg text-slate-800">{room.room_name}</h3>
                                    <p className="text-sm text-slate-500 line-clamp-2">{room.description}</p>
                                </div>
                            </div>

                            <div className="space-y-4 border-t pt-4">
                                <div className="flex justify-between">
                                    <span className="text-slate-500">Price per night</span>
                                    <span className="font-bold text-slate-800">${room.price_per_night}</span>
                                </div>

                                {/* Date Picker Section */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-semibold text-slate-700">Select Booking Date:</label>
                                    <DatePicker
                                        selected={startDate}
                                        onChange={(date) => setStartDate(date)}
                                        minDate={new Date()} // Prevent booking in the past
                                        className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className='p-6'>
                            <p>Email: {userA?.email}</p>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 bg-slate-50 flex gap-3">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-3 border border-slate-300 rounded-xl font-semibold text-slate-600 hover:bg-white"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleBookingConfirm}
                                disabled={isBooking}
                                className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200"
                            >
                                {isBooking ? 'Processing...' : 'Confirm Booking'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );


};

export default RoomDetails;