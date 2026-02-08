import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchCars, selectCars, selectCarLoading, selectCarError } from '../store/CarSlice';
import { Link } from 'react-router-dom';

const AllModel: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const cars = useSelector(selectCars);
    const isLoading = useSelector(selectCarLoading);
    const error = useSelector(selectCarError);

    useEffect(() => {
        dispatch(fetchCars());
    }, [dispatch]);

    if (isLoading) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-200">
                <div className="text-xl">Loading dealers...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-200">
                <div className="text-xl text-red-600">Error: {error}</div>
            </div>
        );
    }
    return (
        <div className="w-full bg-white">
            <header className="h-[100px] w-full">
                <div className="w-full fixed top-0 left-0 top-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt="" />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/HomepageForUser">Home</Link></li>
                        <li><Link to="/AllModel">All model</Link></li>
                        <li><Link to="/FindADealer">Find a dealer</Link></li>
                        <li><Link to="/">Logout</Link></li>
                    </nav>
                </div>
            </header>
            <div className='mx-10 mt-24 bg-gray-100 rounded-3xl p-8'>
                <h1 className="text-3xl font-bold mb-8 text-center">All Models</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map((car) => (
                        <div key={car.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                            <div className="h-48 bg-gray-200">
                                <img
                                    src={car.image || `https://placehold.co/600x400?text=${encodeURIComponent(car.brand + ' ' + car.model)}`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h2 className="text-2xl font-bold mb-2">{car.brand}</h2>
                                <h3 className="text-xl text-gray-600 mb-4">{car.model}</h3>

                                <div className="space-y-2">
                                    <p className="text-gray-700">
                                        <span className="font-semibold">Price:</span> {car.price?.toLocaleString()} Bath
                                    </p>
                                    <p className="text-gray-700 line-clamp-2">
                                        <span className="font-semibold">Description:</span> {car.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex gap-4">
                                    <Link className="flex-1 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition flex items-center justify-center"
                                        to={`/car/${car.id}`}>
                                        Details
                                    </Link>
                                    <Link className="flex-1 border border-black px-4 py-2 rounded-lg hover:bg-gray-50 transition flex items-center justify-center"
                                        to={`/reservation/${car.id}`}>
                                        Reservation
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AllModel;