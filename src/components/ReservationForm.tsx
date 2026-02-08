import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch } from '../store';
import { fetchCars, selectCars, selectCarLoading } from '../store/CarSlice';
import { selectCurrentUser, fetchUsers, selectUsers, setCurrentUser, type User } from '../store/UserSlice';
import { addResehistory, selectResehistories, selectResehistoryLoading } from '../store/resehistory';
import { Link } from 'react-router-dom';

const ReservationForm: React.FC = () => {
    const { id: carIdParam } = useParams<{ id?: string }>();
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const cars = useSelector(selectCars);
    const carLoading = useSelector(selectCarLoading);
    const resehistoryLoading = useSelector(selectResehistoryLoading);
    const currentUser = useSelector(selectCurrentUser);
    const users = useSelector(selectUsers);

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [carName, setCarName] = useState('');
    const [price, setPrice] = useState<number | null>(null);
    const [carId, setCarId] = useState<number | undefined>(undefined);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    // ดึงข้อมูลรถและผู้ใช้
    useEffect(() => {
        if (!cars || cars.length === 0) {
            dispatch(fetchCars());
        }
        if (!users || users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch, cars, users]);

    // เติมข้อมูลอัตโนมัติเมื่อมีข้อมูล
    useEffect(() => {
        let userData = currentUser;

        // ถ้าไม่มี currentUser ใน Redux แต่มีใน localStorage ให้ใช้ข้อมูลจาก localStorage
        if (!userData) {
            const savedUser = localStorage.getItem('auth:user');
            if (savedUser) {
                try {
                    userData = JSON.parse(savedUser) as User;
                } catch (error) {
                    console.error('Error parsing saved user:', error);
                }
            }
        }

        // ถ้ายังไม่มี userData แต่มี users array ให้หา user จาก localStorage
        if (!userData && users.length > 0) {
            const savedUserId = localStorage.getItem('auth:userId');
            if (savedUserId) {
                const userId = Number(savedUserId);
                userData = users.find(u => u.id === userId) || null;
                if (userData) {
                    dispatch(setCurrentUser(userData));
                }
            }
        }

        // เติมข้อมูลผู้ใช้
        if (userData) {
            // รองรับทั้ง firstName/firstname และ lastName/lastname
            const first = (userData as any).firstName || (userData as any).firstname || (userData as any).FirstName || '';
            const last = (userData as any).lastName || (userData as any).lastname || (userData as any).LastName || '';
            setFirstName(first);
            setLastName(last);
        }

        // เติมข้อมูลรถ
        if (carIdParam && cars.length > 0) {
            const numericCarId = Number(carIdParam);
            const selectedCar = cars.find(c => Number(c.id) === numericCarId);

            if (selectedCar) {
                setCarId(numericCarId);
                // สร้าง carName จาก brand และ model
                const fullCarName = `${selectedCar.brand} ${selectedCar.model}`;
                setCarName(fullCarName);
                setPrice(selectedCar.price || null);
            }
        }
    }, [carIdParam, cars, currentUser, users, dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!firstName || !lastName || !carName) {
            setError('กรุณากรอกข้อมูลให้ครบถ้วน');
            return;
        }

        if (!carId) {
            setError('ไม่พบข้อมูลรถ');
            return;
        }

        try {
            const payload = {
                userId: currentUser?.id ?? 0,
                carId: carId ?? 0,
                status: 'pending',
                totalPrice: price ?? 0,
                pickupAt: null,
                returnAt: null,
            };

            await dispatch(addResehistory(payload)).unwrap();

            setSuccess(true);
            setTimeout(() => {
                navigate('/HomepageForUser');
            }, 2000);
        } catch (err: any) {
            setError(err.message || 'เกิดข้อผิดพลาดในการจอง');
        }
    };

    if (carLoading) {
        return (
            <div className="w-full min-h-screen bg-white flex items-center justify-center">
                <div className="text-xl">กำลังโหลดข้อมูล...</div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-white">
            <header className="h-20 w-full">
                <div className="w-full fixed top-0 left-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img
                        className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt=""
                    />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/HomepageForUser">Home</Link></li>
                        <li><Link to="/AllModelForUser">All model</Link></li>
                        <li><Link to="/FindADealerForUser">Find a dealer</Link></li>
                        <li><Link to="/">LogOut</Link></li>
                    </nav>
                </div>
            </header>

            <main className="pt-24 pb-10">
                <div className="max-w-2xl mx-auto bg-gray-100 rounded-3xl p-8">
                    <h1 className="text-3xl font-bold mb-6 text-center">แบบฟอร์มจองรถ</h1>

                    {success && (
                        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                            จองสำเร็จแล้ว! กำลังกลับไปหน้าหลัก...
                        </div>
                    )}

                    {error && (
                        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                                ชื่อ
                            </label>
                            <input
                                type="text"
                                id="firstName"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                                placeholder="กรอกชื่อ"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                                นามสกุล
                            </label>
                            <input
                                type="text"
                                id="lastName"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
                                placeholder="กรอกนามสกุล"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="carName" className="block text-sm font-medium text-gray-700 mb-2">
                                รุ่นรถ
                            </label>
                            <input
                                type="text"
                                id="carName"
                                value={carName}
                                onChange={(e) => setCarName(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                placeholder="รุ่นรถ"
                                readOnly={!!carId}
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                                ราคา
                            </label>
                            <input
                                type="text"
                                id="price"
                                value={price ? price.toLocaleString() + ' บาท' : ''}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                                readOnly
                                disabled
                            />
                        </div>

                        <div className="flex gap-4">
                            <button
                                type="submit"
                                disabled={resehistoryLoading || success}
                                className="flex-1 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {resehistoryLoading ? 'กำลังบันทึก...' : 'ยืนยันการจอง'}
                            </button>
                            <Link
                                to="/HomepageForUser"
                                className="flex-1 bg-gray-300 text-black py-3 rounded-lg hover:bg-gray-400 transition duration-150 text-center"
                            >
                                ยกเลิก
                            </Link>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default ReservationForm;
