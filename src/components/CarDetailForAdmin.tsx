import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch } from '../store';
import { Link } from 'react-router-dom';
import { fetchCars, selectCars, selectCarLoading, selectCarError } from '../store/CarSlice';

const CarDetail: React.FC = () => {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const cars = useSelector(selectCars);
    const isLoading = useSelector(selectCarLoading);
    const error = useSelector(selectCarError);

    useEffect(() => {
        if (!cars || cars.length === 0) {
            dispatch(fetchCars());
        }
    }, [dispatch]);

    const numericId = Number(id);
    const car = cars.find((c: any) => Number(c.id) === numericId);

    if (isLoading) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-200">
                <div className="text-xl">Loading car...</div>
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

    if (!car) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-200">
                <div className="text-xl">Car not found</div>
            </div>
        );
    }

    return (

        <div className="w-full min-h-screen bg-white">
            <header className="h-[100px] w-full">
                <div className="w-full fixed top-0 left-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt="" />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/admin">Home</Link></li>
                        <li><Link to="/AllModelForAdmin">All model</Link></li>
                        <li><Link to="/FindADealerForAdmin">Find a dealer</Link></li>
                        <li><Link to="/Logout">Logout</Link></li>
                    </nav>
                </div>
            </header>
            <div className='mx-10 mt-24 mb-10 min-h-[600px] bg-gray-100 rounded-3xl p-8 flex gap-8'>
                <div className="w-1/2 h-[400px] bg-gray-200 rounded overflow-hidden">
                    <img src={`${car.image}`} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{car.brand}</h1>
                    <h2 className="text-xl text-gray-600 mb-4">{car.model}</h2>
                    <p className="text-gray-700 mb-2"><span className="font-semibold">Price:</span> {car.price?.toLocaleString()} Bath</p>
                    <p className="text-gray-700 whitespace-pre-line"><span className="font-semibold">Description:</span> {car.description}</p>
                </div>
            </div>
        </div>
    );
};

export default CarDetail;


