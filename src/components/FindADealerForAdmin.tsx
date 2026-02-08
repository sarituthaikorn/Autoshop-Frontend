import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchDealers, selectDealer, selectDealerLoading, selectDealerError, updateDealer, deleteDealer, addDealer } from '../store/DealerSlice';
import { Link } from 'react-router-dom';

const FindADealer: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const dealers = useSelector(selectDealer);
    const isLoading = useSelector(selectDealerLoading);
    const error = useSelector(selectDealerError);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editName, setEditName] = useState('');
    const [editLocation, setEditLocation] = useState('');
    const [newName, setNewName] = useState('');
    const [newLocation, setNewLocation] = useState('');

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
            <header className="h-[100px] w-full flex">
                <div className="w-full fixed top-0 left-0 top-0 z-50 h-20 flex items-center justify-between bg-black">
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
            <div className="w-full min-h-[900px] bg-gray-200 relative">
                <div className='w-[600px] min-h-[900px] bg-black absolute'>
                    <h1 className="text-3xl font-bold mb-4 text-white pl-20 pt-30">Find A Dealer</h1>
                    <div className="bg-white/10 backdrop-blur p-4 mx-4 rounded mb-4">
                        <div className="flex flex-col gap-2">
                            <input
                                className="border rounded px-3 py-2"
                                placeholder="Dealer Name"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                            />
                            <input
                                className="border rounded px-3 py-2"
                                placeholder="Location"
                                value={newLocation}
                                onChange={(e) => setNewLocation(e.target.value)}
                            />
                            <button
                                className="bg-white text-black px-4 py-2 rounded self-start hover:bg-gray-200"
                                type="button"
                                onClick={() => {
                                    const name = newName.trim();
                                    const loc = newLocation.trim();
                                    if (!name || !loc) return;
                                    dispatch(addDealer({ DealerName: name, Location: loc }));
                                    setNewName('');
                                    setNewLocation('');
                                }}
                            >
                                Add Dealer
                            </button>
                        </div>
                    </div>
                    {dealers && dealers.length > 0 ? (
                        <div className="p-4">
                            {dealers.map((dealer) => {
                                const isEditing = editingId === dealer.id;
                                return (
                                    <div key={dealer.id} className="bg-white rounded-lg p-4 mb-4 relative z-10 pointer-events-auto">
                                        {isEditing ? (
                                            <div className="space-y-2">
                                                <input
                                                    className="border rounded px-3 py-2 w-full"
                                                    value={editName}
                                                    onChange={(e) => setEditName(e.target.value)}
                                                    placeholder="Dealer Name"
                                                />
                                                <input
                                                    className="border rounded px-3 py-2 w-full"
                                                    value={editLocation}
                                                    onChange={(e) => setEditLocation(e.target.value)}
                                                    placeholder="Location"
                                                />
                                                <div className="flex gap-2">
                                                    <button
                                                        className="bg-black text-white px-4 py-2 rounded"
                                                        type="button"
                                                        onClick={() => {
                                                            if (!editName.trim() || !editLocation.trim()) return;
                                                            dispatch(updateDealer({ id: dealer.id, DealerName: editName.trim(), Location: editLocation.trim() }));
                                                            setEditingId(null);
                                                        }}
                                                    >
                                                        Save
                                                    </button>
                                                    <button
                                                        className="border px-4 py-2 rounded"
                                                        type="button"
                                                        onClick={() => setEditingId(null)}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-start justify-between gap-4">
                                                <div>
                                                    <h2 className="text-xl font-bold">{dealer.DealerName}</h2>
                                                    <p className="text-gray-600">{dealer.Location}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        className="border px-3 py-2 rounded hover:bg-gray-100"
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingId(dealer.id);
                                                            setEditName(dealer.DealerName);
                                                            setEditLocation(dealer.Location);
                                                        }}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="border px-3 py-2 rounded text-red-600 hover:bg-red-50"
                                                        type="button"
                                                        onClick={() => {
                                                            if (confirm('Delete this dealer?')) {
                                                                dispatch(deleteDealer(dealer.id));
                                                            }
                                                        }}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="text-white pl-20">No dealers found</p>
                    )}
                </div>
                <img src="https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?_gl=1*v2sk8c*_ga*MTg2Mjg2ODEzLjE3NjE5MjIwNzU.*_ga_8JE65Q40S6*czE3NjE5MjIwNzQkbzEkZzEkdDE3NjE5MjIwNzckajU3JGwwJGgw" className='h-[900px] w-full object-cover'></img>
            </div>
        </div>
    );
};

export default FindADealer;