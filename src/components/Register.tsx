//Register.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from './RegisterForm';

const Register: React.FC = () => {
    return (
        <div className="bg-black overflow-hidden">
            <main className="relative h-screen flex items-center justify-center">
                <header className='z-20'>
                    <div className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between bg-black">
                        <img className="ml-6 h-12 object-contain"
                            src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                            alt="" />
                        <nav className="flex gap-10 justify-between text-white px-5">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/AllModel">All model</Link></li>
                            <li><Link to="/FindADealer">Find a dealer</Link></li>
                            <li><Link to="/login">Login</Link></li>
                        </nav>
                    </div>
                </header>
                <video
                    autoPlay
                    muted
                    loop
                    src="https://mclaren.scene7.com/is/content/mclaren/video_engagement_loop-0x540-2000k"
                    className="absolute inset-0 w-full h-full object-cover z-0"
                ></video>
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <RegisterForm />
            </main>
        </div>
    );
};

export default Register;