import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchCars, selectCars, selectCarLoading, selectCarError, updateCar, deleteCar, addCar } from '../store/CarSlice';
import { Link } from 'react-router-dom';

const AllModel: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const car = useSelector(selectCars);
    const isLoading = useSelector(selectCarLoading);
    const error = useSelector(selectCarError);

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editBrand, setEditBrand] = useState('');
    const [editModel, setEditModel] = useState('');
    const [editPrice, setEditPrice] = useState<string>('');
    const [editDescription, setEditDescription] = useState('');
    const [editImage, setEditImage] = useState('');

    const [newBrand, setNewBrand] = useState('');
    const [newModel, setNewModel] = useState('');
    const [newPrice, setNewPrice] = useState<string>('');
    const [newDescription, setNewDescription] = useState('');
    const [newImage, setNewImage] = useState('');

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
        <div>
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
            <div className="w-full min-h-[900px] bg-white mt-22">
                <div className='m-10 min-h-[900px] bg-gray-100 rounded-3xl p-8'>
                    <h1 className="text-3xl font-bold mb-8 text-center">All Models</h1>
                    <div className="bg-white border rounded-lg p-4 mb-8">
                        <h2 className="text-xl font-semibold mb-3">Add New Car</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <input className="border rounded px-3 py-2" placeholder="Brand" value={newBrand} onChange={(e) => setNewBrand(e.target.value)} />
                            <input className="border rounded px-3 py-2" placeholder="Model" value={newModel} onChange={(e) => setNewModel(e.target.value)} />
                            <input className="border rounded px-3 py-2" placeholder="Price" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
                            <input className="border rounded px-3 py-2" placeholder="Image URL" value={newImage} onChange={(e) => setNewImage(e.target.value)} />
                            <textarea className="border rounded px-3 py-2 md:col-span-2" placeholder="Description" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} />
                        </div>
                        <button
                            className="mt-3 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                            type="button"
                            onClick={() => {
                                const priceNum = Number(newPrice);
                                if (!newBrand.trim() || !newModel.trim() || !newDescription.trim() || !newImage.trim() || Number.isNaN(priceNum)) return;
                                dispatch(addCar({ brand: newBrand.trim(), model: newModel.trim(), price: priceNum, description: newDescription.trim(), image: newImage.trim() } as any));
                                setNewBrand(''); setNewModel(''); setNewPrice(''); setNewDescription(''); setNewImage('');
                            }}
                        >Add Car</button>
                    </div>

                    <div className="grid grid-cols-3 gap-8">
                        {car.map((c) => (
                            <div key={c.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
                                <div className="h-48 bg-gray-200">
                                    <img
                                        src={`${c.image}`}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <h2 className="text-2xl font-bold mb-2">{c.brand}</h2>
                                    <h3 className="text-xl text-gray-600 mb-4">{c.model}</h3>

                                    <div className="space-y-2">
                                        <p className="text-gray-700">
                                            <span className="font-semibold">Price:</span>{c.price?.toLocaleString()} Bath
                                        </p>
                                        <p className="text-gray-700 line-clamp-2">
                                            <span className="font-semibold">Description:</span> {c.description}
                                        </p>
                                    </div>
                                    {editingId === c.id && (
                                        <div className="mt-4 space-y-2">
                                            <input className="border rounded px-3 py-2 w-full" value={editBrand} onChange={(e) => setEditBrand(e.target.value)} placeholder="Brand" />
                                            <input className="border rounded px-3 py-2 w-full" value={editModel} onChange={(e) => setEditModel(e.target.value)} placeholder="Model" />
                                            <input className="border rounded px-3 py-2 w-full" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} placeholder="Price" />
                                            <input className="border rounded px-3 py-2 w-full" value={editImage} onChange={(e) => setEditImage(e.target.value)} placeholder="Image URL" />
                                            <textarea className="border rounded px-3 py-2 w-full" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} placeholder="Description" />
                                            <div className="flex gap-3">
                                                <button
                                                    className="bg-black text-white px-4 py-2 rounded"
                                                    type="button"
                                                    onClick={() => {
                                                        const priceNum = Number(editPrice);
                                                        if (!editBrand.trim() || !editModel.trim() || !editDescription.trim() || !editImage.trim() || Number.isNaN(priceNum)) return;
                                                        dispatch(updateCar({ id: c.id, brand: editBrand.trim(), model: editModel.trim(), price: priceNum, description: editDescription.trim(), image: editImage.trim() } as any));
                                                        setEditingId(null);
                                                    }}
                                                >Save</button>
                                                <button className="border px-4 py-2 rounded" type="button" onClick={() => setEditingId(null)}>Cancel</button>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-6 flex gap-4">
                                        <button
                                            className="flex-1 border border-black px-4 py-2 rounded-lg hover:bg-gray-50 transition"
                                            type="button"
                                            onClick={() => {
                                                setEditingId(c.id);
                                                setEditBrand(c.brand);
                                                setEditModel(c.model);
                                                setEditPrice(String(c.price ?? ''));
                                                setEditDescription(c.description ?? '');
                                                setEditImage(c.image ?? '');
                                            }}
                                        >Edit</button>
                                        <button
                                            className="flex-1 border border-red-500 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition"
                                            type="button"
                                            onClick={() => { if (confirm('Delete this car?')) dispatch(deleteCar(c.id as any)); }}
                                        >Delete</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllModel;