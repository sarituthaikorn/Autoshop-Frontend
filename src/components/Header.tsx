import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    return (
        <div>
            <header className="h-[100px]">
                <div className="sticky top-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt="" />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/AllModel">All model</Link></li>
                        <li><Link to="/FindADealer">Find a dealer</Link></li>
                        <li><Link to="/admin">Login</Link></li>
                    </nav>
                </div>
            </header>
        </div>
    )
};

export default Header;