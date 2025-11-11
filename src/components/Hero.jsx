import { NavLink } from 'react-router';
const Hero = () => {
  return (
    <div className="hero items-start justify-center ">
      <div className="hero min-h-screen ">
        <div className="hero-content flex-col">
          <div>
            <h1 className="text-7xl font-bold">Welcome to Bike Zone</h1>
            <p className="py-6 w-1/2">
              Discover the best bikes and accessories for your cycling
              adventures. Join our community of bike enthusiasts and find
              everything you need to ride in style and comfort.
            </p>
            <NavLink to="/dashboard/shop" className="btn btn-primary btn-wide animate-bounce">Get Started</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
