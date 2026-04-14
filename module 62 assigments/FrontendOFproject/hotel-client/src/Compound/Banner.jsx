
import { Link } from 'react-router-dom';

// 1. Create Context for state sharing if needed (e.g., active slide index)

const Banner = ({ children }) => {
  return (
    <div className="w-full">
      <div className="carousel w-full rounded-box overflow-hidden">
        {children}
      </div>
    </div>
  );
};

// 2. Slide Wrapper
const Slide = ({ id, nextId, prevId, bgImage, children }) => {
  return (
    <div id={id} className="carousel-item relative w-full h-[500px]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="max-w-2xl text-center px-6 text-white">
            {children}
          </div>
        </div>
      </div>
      
      {/* Navigation Arrows (DaisyUI) */}
      <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 justify-between">
        <a href={`#${prevId}`} className="btn btn-circle btn-ghost text-white hover:text-brand-navy bg-brand-lapis">❮</a>
        <a href={`#${nextId}`} className="btn btn-circle btn-ghost text-white hover:text-brand-navy bg-brand-lapis">❯</a>
      </div>
    </div>
  );
};

// 3. Sub-components for Content
const Title = ({ children }) => (
  <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeIn">
    {children}
  </h1>
);

const Description = ({ children }) => (
  <p className="text-lg md:text-xl mb-8 opacity-90 leading-relaxed">
    {children}
  </p>
);

const Action = ({ to, children }) => (
  <Link to={to} className="btn btn-primary bg-brand-lapis hover:bg-brand-navy text-white btn-lg px-8">
    {children}
  </Link>
);

// Assigning sub-components to the Banner object
Banner.Slide = Slide;
Banner.Title = Title;
Banner.Description = Description;
Banner.Action = Action;

export default Banner;