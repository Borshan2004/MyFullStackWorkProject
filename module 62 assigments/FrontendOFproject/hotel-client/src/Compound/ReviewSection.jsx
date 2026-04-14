import React, { useEffect, useState } from 'react';

const ReviewSection = () => {


    const [reviews, setReviews] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:5000/reviews')
        .then(res => res.json())
        .then(data => setReviews(data))
    },[])

  // Array of colors to cycle through for the dashed borders
  const borderColor = ['border-brand-lapis'];

  return (
    <section className="py-12 bg-base-100">
      <div className="max-w-4xl mx-auto px-4 space-y-12">
        {reviews.slice(0, 6).map((review, index) => {
          const isEven = index % 2 === 0;
        //   const borderColor = colors[index % colors.length];

          return (
            <div 
              key={review._id} 
              className={`flex flex-col md:flex-row items-center gap-6 ${!isEven ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Profile Image */}
              <div className="avatar">
                <div className="w-24 h-24 rounded-full ring ring-offset-base-100 ring-offset-2 ring-gray-200">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${review.user_name}`} 
                    alt={review.user_name} 
                  />
                </div>
              </div>

              {/* Speech Bubble */}
              <div className={`relative p-8 border-2 border-dashed rounded-[3rem] ${borderColor} bg-white shadow-sm flex-1`}>
                {/* Quote Icon */}
                <span className="absolute top-4 left-6 text-4xl opacity-20 font-serif">“</span>
                
                <div className="space-y-4">
                  <p className="italic text-gray-600 text-lg leading-relaxed">
                    {review.comment}
                  </p>
                  
                  <div className="divider m-0"></div> 
                  
                  <div className={`flex flex-col ${!isEven ? 'items-start' : 'items-end'} text-xs uppercase tracking-widest font-bold text-gray-500`}>
                    <p>
                      <span className="text-black">{review.user_name}</span>, 
                      Rating: {review.rating}/5
                    </p>
                    <p>{new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>

                {/* Custom tail for the bubble using CSS */}
                <div className={`absolute top-1/2 -translate-y-1/2 md:w-4 h-4 bg-white border-b-2 border-l-2 border-dashed ${borderColor} rotate-45 
                  ${isEven ? '-left-2.25' : '-right-2.25 rotate-225'}`}>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ReviewSection;