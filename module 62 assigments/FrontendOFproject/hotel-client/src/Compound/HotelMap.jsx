import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for marker icons not appearing in React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const HotelMap = ({ hotels }) => {
    // Default center (Dhaka area based on your data)
    const center = [23.7937, 90.4066];

    return (
        <div className="h-[500px] w-full rounded-xl shadow-lg border-2 border-base-300 overflow-hidden">
            <MapContainer center={center} zoom={12} className="h-full w-full">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {hotels.map((hotel) => (
                    <Marker 
                        key={hotel._id} 
                        position={[hotel.location.lat, hotel.location.lng]}
                    >
                        <Popup>
                            <div className="p-2">
                                <h2 className="font-bold text-lg">{hotel.name}</h2>
                                <p className="text-sm text-gray-600">{hotel.room_name}</p>
                                <img src={hotel.images[0]} alt={hotel.name} className="w-full h-auto rounded-md" />
                                <p className="font-semibold text-primary mt-1">${hotel.price_per_night} / night</p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default HotelMap;