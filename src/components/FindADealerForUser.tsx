import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchDealers, selectDealer, selectDealerLoading, selectDealerError } from '../store/DealerSlice';
import { Link } from 'react-router-dom';

const FindADealer: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const dealers = useSelector(selectDealer);
    const isLoading = useSelector(selectDealerLoading);
    const error = useSelector(selectDealerError);

    useEffect(() => {
        dispatch(fetchDealers());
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
        <div>
            <header className="h-[100px] w-full">
                <div className="w-full fixed top-0 left-0 top-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt="" />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/HomepageForUser">Home</Link></li>
                        <li><Link to="/AllModelForUser">All model</Link></li>
                        <li><Link to="/FindADealerForUser">Find a dealer</Link></li>
                        <li><Link to="/">logout</Link></li>
                    </nav>
                </div>
            </header>
            <div className="w-full min-h-[900px] bg-gray-200">
                <div className='w-[600px] min-h-[900px] bg-black absolute'>
                    <h1 className="text-3xl font-bold mb-4 text-white pl-20 pt-30">Find A Dealer</h1>
                    {dealers && dealers.length > 0 ? (
                        <div className="p-4">
                            {dealers.map((dealer) => (
                                <div key={dealer.id} className="bg-white rounded-lg p-4 mb-4">
                                    <h2 className="text-xl font-bold">{dealer.DealerName}</h2>
                                    <p className="text-gray-600">{dealer.Location}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-white pl-20">No dealers found</p>
                    )}
                </div>
                <img src="https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?_gl=1*v2sk8c*_ga*MTg2Mjg2ODEzLjE3NjE5MjIwNzU.*_ga_8JE65Q40S6*czE3NjE5MjIwNzQkbzEkZzEkdDE3NjE5MjIwNzckajU3JGwwJGgw" className='h-[900px] w-full object-cover'></img>
            </div>
        </div >
    );
};

export default FindADealer;