import React from "react";

const Footer: React.FC = () => {
    return (
        <div>
            <footer>
                <div className="w-full min-h-[200px] bg-gray-700 relative mt-[10px] flex justify-center gap-20 p-8">
                    <div className="text-white">
                        <p>Location and contact</p>
                        <p>Do you have any question?</p>
                        <button type="button" className="bg-white text-black w-[200px] h-[40px] rounded-3xl mt-6 hover:bg-gray-300 transition">
                            Get intouch</button>
                    </div>
                    <div className="text-white">
                        <p>Contact</p><br />
                        <button className="hover:text-emerald-400 transition" type="button">Contact US</button><br />
                        <button className="hover:text-emerald-400 transition" type="button">Enquire</button><br />
                        <button className="hover:text-emerald-400 transition" type="button">Find a retailer</button><br />
                        <button className="hover:text-emerald-400 transition" type="button">Investor</button><br />
                    </div>
                    <div className="text-white">
                        <p>Follow us on</p><br />
                        <button className="hover:text-red-500 transition" type="button">Youtube</button><br />
                        <button className="hover:text-blue-500 transition" type="button">Facebook</button><br />
                        <button className="hover:text-pink-500 transition" type="button">Instragran</button><br />
                        <button className="hover:text-gray-600 transition" type="button">X</button>
                    </div>
                    <div className="text-white">
                        <p>Choose & Buy</p><br />
                        <button className="hover:text-sky-400 transition" type="button">Car Configurator</button><br />
                        <button className="hover:text-sky-400 transition" type="button">New Cars Search</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Used Cars Search</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Download Brochure</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Online Store</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Financial Services</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Finance & Leasing</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Lifestyle Store</button><br />
                        <button className="hover:text-sky-400 transition" type="button">Book a Test Drive</button><br />
                    </div>
                    <div className="text-white">
                        <p>About us</p><br />
                        <button className="hover:text-gray-300 transition" type="button">Careers</button><br />
                        <button className="hover:text-gray-300 transition" type="button">Media</button><br />
                    </div>
                </div>
                <div className="w-full bg-black text-center text-gray-400 text-sm py-4 flex flex-col items-center">
                    <p>© 2025 Throne Auto. All rights reserved.</p>
                    <div className="mt-2 space-x-4 flex">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Cookie Policy</a>
                        <a href="#" className="hover:text-white">Terms & Conditions</a>
                        <a href="#" className="hover:text-white">anti-slavery statement</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;