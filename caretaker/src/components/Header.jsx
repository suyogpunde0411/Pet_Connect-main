import assests from "../assets/assests";

const Header = () => {
    return (
      <header className="relative mt-15 w-full h-[500px] bg-gray-200 flex items-center justify-center">
        <img 
          src={assests.header_img}
          alt="Cute pets" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative text-center text-white p-6">
          <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
            Welcome to PetConnect
          </h1>
          <p className="text-lg md:text-xl mt-4 drop-shadow-md">
            Find your perfect pet or connect with pet lovers around you.
          </p>
          <a
            href="/buy"
            className="mt-6 inline-block bg-blue-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-600 transition"
          >
            Explore Now
          </a>
        </div>
      </header>
    );
  };
  
  export default Header;