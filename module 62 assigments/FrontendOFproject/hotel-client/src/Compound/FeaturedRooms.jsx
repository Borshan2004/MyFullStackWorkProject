import { Link } from "react-router-dom";

const FeaturedRooms = ({ rooms }) => {
  const featuredRooms = rooms
    .sort((a, b) => b.total_reviews - a.total_reviews)
    .slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Title */}
      <h2 className="text-3xl font-bold text-center mb-4">
        Featured Rooms
      </h2>
      <p className="text-center text-gray-500 mb-10">
        Explore our top-rated rooms with the best comfort and experience
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredRooms.map((room) => (
          <div key={room._id} className="card bg-base-100 shadow-xl">
            
            {/* Image */}
            <figure>
              <img
                src={room.images[0]}
                alt={room.room_name}
                className="h-56 w-full object-cover"
              />
            </figure>

            {/* Content */}
            <div className="card-body">
              <h2 className="card-title">
                {room.room_name}
              </h2>

              <p className="text-sm text-gray-500">
                {room.name}
              </p>

              <p className="text-gray-600 line-clamp-2">
                {room.description}
              </p>

              {/* Price + Reviews */}
              <div className="flex justify-between items-center mt-2">
                <span className="text-lg font-semibold  text-brand-lapis">
                  ${room.price_per_night}/night
                </span>
                <span className="text-sm text-gray-500">
                  ⭐ {room.total_reviews} reviews
                </span>
              </div>

              {/* Amenities (optional highlight) */}
              <div className="flex flex-wrap gap-1 mt-2">
                {room.amenities.slice(0, 3).map((item, i) => (
                  <span key={i} className="badge badge-outline">
                    {item}
                  </span>
                ))}
              </div>

              {/* Button */}
              <div className="card-actions justify-end mt-4">
                <Link
                  to={`/rooms/${room._id}`}
                  className="btn btn-primary bg-brand-lapis hover:bg-brand-navy text-white"
                >
                  View Details
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedRooms;