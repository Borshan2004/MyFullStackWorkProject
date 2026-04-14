import React, { useContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../AuthOperation/AuthContext';

const MyBookings = () => {
    // Sample data provided
    const [bookings, setBookings] = useState([]);
    const { userA } = useContext(AuthContext)


    console.log('new bida if',bookings)

    useEffect(() => {

        fetch(`http://localhost:5000/bookings?userEmail=${userA?.email}`)
            .then(response => response.json())
            .then(data => setBookings(data))
            .catch(error => console.error('Error fetching bookings:', error));

    }, [userA?.email])

    // Handle Cancel Booking
    const handleCancel = async(id1,id2) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, cancel it!"
        }).then(async (result) => {

            await fetch(`http://localhost:5000/bookings/${id1}`, {
                method: 'DELETE'
            })
                .then(response => response.json())
                .then(async data => {
                    if(data.deletedCount > 0){
                         const fetchresponse = await fetch(`http://localhost:5000/rooms/${id2}`, {
                    method: 'PATCH',
                    headers: {  
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ availability: true })
                })
                    }
                    
                })

                


            if (result.isConfirmed) {
                // Logic: Send DELETE request to Node.js API here
                const remaining = bookings.filter(booking => booking._id !== id);
                setBookings(remaining);
                Swal.fire("Cancelled!", "Your booking has been removed.", "success");
            }
        });
    };




    const handleReview = async (room) => {
        const { value: formValues } = await Swal.fire({
            title: `Review for ${room.roomName}`,
            html:
                `<div class="text-left">
                    <label class="block text-sm font-medium mb-1">User Name</label>
                    <input id="swal-input1" class="swal2-input w-full m-0" value="${userA?.displayName || 'Anonymous'}" readonly>
                    
                    <label class="block text-sm font-medium mt-4 mb-1">Rating (1-5)</label>
                    <input id="swal-input2" type="number" min="1" max="5" class="swal2-input w-full m-0" placeholder="Enter rating 1-5">
                    
                    <label class="block text-sm font-medium mt-4 mb-1">Comment</label>
                    <textarea id="swal-input3" class="swal2-textarea w-full m-0" placeholder="Write your experience..."></textarea>
                </div>`,
            focusConfirm: false,
            showCancelButton: true,
            confirmButtonText: 'Submit Review',
            preConfirm: () => {
                const rating = document.getElementById('swal-input2').value;
                const comment = document.getElementById('swal-input3').value;

                if (!rating || rating < 1 || rating > 5) {
                    Swal.showValidationMessage('Please enter a valid rating between 1 and 5');
                    return false;
                }
                if (!comment) {
                    Swal.showValidationMessage('Please write a comment');
                    return false;
                }

                return {
                    username: userA?.displayName || 'Anonymous',
                    rating: parseInt(rating),
                    comment: comment,
                    timestamp: new Date().toISOString(),
                    roomId: room.roomId, // The actual room ID to show on details page
                    userEmail: userA?.email
                };
            }
        });

        if (formValues) {
            // Send to Backend
            fetch('http://localhost:5000/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formValues)
            })
                .then(res => res.json())
                .then(data => {
                    if (data.insertedId) {
                        Swal.fire("Success!", "Thank you for your review.", "success");
                    }
                })
                .catch(err => {
                    console.error(err);
                    Swal.fire("Error", "Failed to submit review", "error");
                });
        }
    };



    // Handle Update Date
    const handleUpdateDate = async (id) => {

        console.log('Updating date for booking ID:', id); // Debugging line to check booking ID

        const { value: date } = await Swal.fire({
            title: "Select a new booking date",
            input: "date",
            inputLabel: "New Date",
            showCancelButton: true

           
            
        });
 
        console.log('Selected date:', date); // Debugging line to check selected date

        if (date) {
            // Logic: Send PATCH request to Node.js API here
            await fetch(`http://localhost:5000/bookings/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ bookingDate: date })
            });

            setBookings(bookings.map(b => b._id === id ? { ...b, bookingDate: date } : b));
            Swal.fire("Updated!", `Date changed to ${date}`, "success");
        }
    };

    return (
        <div className="container mx-auto p-4 lg:p-10">
            <h2 className="text-3xl font-bold mb-6 text-center">My Booked Rooms</h2>

            <div className="overflow-x-auto shadow-xl rounded-box border border-base-200">
                <table className="table w-full">
                    {/* Table Head */}
                    <thead className="bg-base-200">
                        <tr>
                            <th>Room</th>
                            <th>Price</th>
                            <th>Booking Date</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((room) => (
                            <tr key={room._id} className="hover:bg-base-100 transition-colors">
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle w-16 h-16">
                                                <img src={room.roomImage} alt={room.roomName} />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{room.roomName}</div>
                                            <div className="text-sm opacity-50">ID: {room.roomId.slice(-6)}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="font-semibold text-primary">
                                    ${room.price}
                                </td>
                                <td>
                                    {new Date(room.bookingDate).toLocaleDateString()}
                                </td>
                                <td className="flex flex-wrap gap-2 justify-center">
                                    <button
                                        onClick={() => handleUpdateDate(room._id)}
                                        className="btn btn-sm btn-outline btn-info">
                                        Update Date
                                    </button>

                                    <button
                                        onClick={() => handleCancel( room._id,room.roomId)}
                                        className="btn btn-sm btn-outline btn-error">
                                        Cancel
                                    </button>

                                    <button onClick={()=>handleReview(room)} className="btn btn-sm btn-primary">
                                        Review
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {bookings.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-xl opacity-60">You haven't booked any rooms yet.</p>
                </div>
            )}
        </div>
    );
};

export default MyBookings;