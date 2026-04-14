import React, { useState } from 'react';
import Banner from '../Compound/Banner';
import { useEffect } from 'react';
import HotelMap from '../Compound/HotelMap';
import FeaturedRooms from '../Compound/FeaturedRooms';
import ReviewSection from '../Compound/ReviewSection';


const Home = () => {

    const [rooms, setRooms] = useState([])


    useEffect(() => {

        fetch('http://localhost:5000/rooms')
            .then(res => res.json())
            .then(data => setRooms(data))

    }, [])

    console.log(rooms)
    return (
        <div>



            <section className="w-full lg:container mx-auto py-10 ">

                <Banner>
                  
                    <Banner.Slide
                        id="slide1"
                        prevId="slide3"
                        nextId="slide2"
                        bgImage="https://images.unsplash.com/photo-1618773928121-c32242e63f39"
                    >
                        <Banner.Title>Luxury Executive Suites</Banner.Title>
                        <Banner.Description>
                            Experience unparalleled comfort in the heart of the city with our premium services.
                        </Banner.Description>
                        <Banner.Action to="/rooms">Explore Rooms</Banner.Action>
                    </Banner.Slide>

                   
                    <Banner.Slide
                        id="slide2"
                        prevId="slide1"
                        nextId="slide3"
                        bgImage="https://images.unsplash.com/photo-1590490360182-c33d57733427"
                    >
                        <Banner.Title>Cozy Family Lounges</Banner.Title>
                        <Banner.Description>
                            Perfect for weekend getaways with your loved ones. Affordable and spacious.
                        </Banner.Description>
                        <Banner.Action to="/rooms">View Selection</Banner.Action>
                    </Banner.Slide>


                   
                    <Banner.Slide
                        id="slide3"
                        prevId="slide2"
                        nextId="slide1"
                        bgImage="https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    >
                        <Banner.Title>Your Sanctuary
                            Awaits You</Banner.Title>
                        <Banner.Description>
                            Every detail considered, every moment curated. Discover private rooms where the world outside fades to a gentle quiet
                        </Banner.Description>
                        <Banner.Action to="/rooms">View Selection</Banner.Action>
                    </Banner.Slide>

                </Banner>
            </section>


            <section>
                <div className="container mx-auto py-16 px-4">
                    <FeaturedRooms rooms={rooms} />
                </div>
            </section>




            <section>
                <div>


                    <section className="container mx-auto py-16 px-4">
                        <div className="text-center mb-10">
                            <h2 className="text-4xl font-bold mb-4">Our Locations</h2>
                            <p className="text-gray-500">Find the perfect stay in the most convenient spots across the city.</p>
                        </div>

                        <HotelMap hotels={rooms} />
                    </section>
                </div>
            </section>

            <section>
                <ReviewSection></ReviewSection>
            </section>



        </div>


    );
};

export default Home;