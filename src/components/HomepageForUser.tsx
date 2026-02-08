import React from 'react';
import '../car.css'
import { Link } from 'react-router-dom';

const Homepage: React.FC = () => {
    return (
        <div className='w-full bg-white'>
            <header>
                <div className="fixed top-0 left-0 right-0 z-50 h-20 flex items-center justify-between bg-black">
                    <img className="ml-6 h-12 object-contain"
                        src="https://scontent.fbkk8-4.fna.fbcdn.net/v/t1.15752-9/541146999_31574516585480182_1243687828517123090_n.png?_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHRmGvWtietFhdIb-LLmLNv7Z1htpORzfXtnWG2k5HN9dDe-Iae2vk0ABYAF_ttCM1Jap3lToXpZQQ-PUc3s-wm&_nc_ohc=LMj18_XJbMgQ7kNvwHcL466&_nc_oc=AdkoZzcj3eVvT7UOIYHDThOKZ--F01BDk4uiy9PngsV9W0KrsCJVkcI1SC3ifwi-Tzc&_nc_zt=23&_nc_ht=scontent.fbkk8-4.fna&oh=03_Q7cD3QF0vnxstUIcI9jZpp5CDeVvC5QGnpANhHyvCwAbFMmyyQ&oe=68E0C60E"
                        alt="" />
                    <nav className="flex gap-10 justify-between text-white px-5">
                        <li><Link to="/HomepageForUser">Home</Link></li>
                        <li><Link to="/AllModelForUser">All model</Link></li>
                        <li><Link to="/FindADealerForUser">Find a dealer</Link></li>
                        <li><Link to="/">LogOut</Link></li>
                    </nav>
                </div>
            </header>
            <main className="pt-20">
                <div className="relative mb-[150px]">
                    <p className="absolute text-white text-5xl left-20 lg:bottom-40 sm:bottom-60">
                        <span className="text-2xl">
                            Ultimate</span><br />
                        McLaren Elva
                    </p>
                    <Link
                        className="absolute z-10 border h-[60px] lg:w-[200px] sm:w-[850px] bg-white left-20 lg:bottom-20 sm:bottom-40 rounded-lg hover:bg-gray-400 hover:text-white transition duration-150 flex items-center justify-center"
                        to="/car/2">
                        Explore
                    </Link>
                    <Link
                        className="absolute z-10 border h-[60px] lg:w-[200px] sm:w-[850px] bg-transparent lg:left-[290px] sm:left-20 bottom-20 rounded-lg hover:bg-white hover:text-black transition duration-150 text-white flex items-center justify-center   "
                        to="/reservation/2">
                        Reservation
                    </Link>
                    <video autoPlay muted loop
                        src="https://mclaren.scene7.com/is/content/mclaren/video_engagement_loop-0x540-2000k"
                        className="w-screen h-screen object-cover"></video>
                </div>
                <div className="m-8">
                    <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4 items-start">
                        <div
                            className="mt-[70px] top-[150px] lg:left-[200px] sm:left-[60px] bg-transparent h-[510px] sticky p-4 rounded-2xl w-64 col-span-1">
                            <ul className="space-y-2 text-xl">
                                <div className="bg-orange-400 w-[10px] h-[290px] absolute left-[-5px]"></div>
                                <li>
                                    <a href="#McLaren"
                                        className="menuside w-full h-[50px] text-left text-slate-500 hover:text-white flex items-center px-4 rounded-3xl">
                                        McLaren
                                    </a>
                                </li>
                                <li>
                                    <a href="#Porsche"
                                        className="menuside w-full h-[50px] text-left text-slate-500 hover:text-white flex items-center px-4 rounded-3xl">
                                        Porsche
                                    </a>
                                </li>
                                <li>
                                    <a href="#Lamborghini"
                                        className="menuside w-full h-[50px] text-left text-slate-500 hover:text-white flex items-center px-4 rounded-3xl">
                                        Lamborghini
                                    </a>
                                </li>
                                <li>
                                    <a href="#Aston_Martin"
                                        className="menuside w-full h-[50px] text-left text-slate-500 hover:text-white flex items-center px-4 rounded-3xl">
                                        Aston Martin
                                    </a>
                                </li>
                                <li>
                                    <a href="#Nissan"
                                        className="menuside w-full h-[50px] text-left text-slate-500 hover:text-white flex items-center px-4 rounded-3xl">
                                        Nissan
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="grid lg:grid-cols-2 lg:col-span-2 sm:grid-cols-1 sm:col-span-1 bg-white gap-6 p-6">
                            <div className="">
                                <p className="quicksand text-5xl mb-7" id="McLaren">McLaren - 750S</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>0-100 km/h (0-62 MPH)</span>
                                            <span>2.8s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>0-200 km/h (0-124 MPH)</span>
                                            <span>7.2s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>1/4 Mile (0-400m)</span>
                                            <span>10.1s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Top Speed</span>
                                            <span>332 km/h (206 MPH)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>100-0 km/h (62-0 MPH)</span>
                                            <span>30 m (98 ft)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>200-0 km/h (124-0 MPH)</span>
                                            <span>113 m (371 ft)</span>
                                        </p>
                                    </div>
                                    <img src="https://mclaren.scene7.com/is/image/mclaren/mclaren_automotive_750s_front_right_profile:crop-2x1?fmt=png-alpha&wid=1940&hei=970"
                                        alt="" className="image" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/1">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/1">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="">
                                <p className="quicksand text-5xl mb-7" id="McLaren">McLaren - Senna</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>0-100 km/h (0-62 MPH)</span>
                                            <span>2.8s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>0-200 km/h (0-124 MPH)</span>
                                            <span>6.8s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Top Speed</span>
                                            <span>335kph (208mph)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Power</span>
                                            <span>800PS (789bhp)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Torque</span>
                                            <span>800Nm (590lbft)</span>
                                        </p>
                                    </div>
                                    <img src="https://mclaren.scene7.com/is/image/mclaren/McLaren%20Senna%20-%201:crop-2x1?wid=1940&hei=970"
                                        alt="" className="image" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/3">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/3">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" w-full mt-10" id="Porsche">
                                <p className="quicksand text-5xl mb-[76PX]">Porsche - 911 Carrera Cabriolet</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>Number of cylinders</span>
                                            <span>6</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>DISPLACEMENT</span>
                                            <span>2,981 cm³</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Power (kW),(PS)</span>
                                            <span>290 kW , 394 PS</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>TOP SPEED</span>
                                            <span>291 km/h</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>ACCELERATION 0-100 KM/H</span>
                                            <span>4.3 s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Fuel consumption urban</span>
                                            <span>15.6 l/100 km</span>
                                        </p>
                                    </div>
                                    <img src="https://www.imc.co.th/img/model/640_2020041314331911.jpg" alt=""
                                        className="image w-full bg-gray-100 h-[300px] object-cover " />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[600px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/4">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/4">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" w-full mt-10" id="Porsche">
                                <p className="quicksand text-5xl mb-7">Porsche - Cayenne Turbo E-Hybrid Coupé</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>Number of cylinders</span>
                                            <span>8</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>DISPLACEMENT</span>
                                            <span>3,996 cm³</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Power (kW),(PS)</span>
                                            <span>441 kW , 599 PS</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>TOP SPEED</span>
                                            <span>295 km/h</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>ACCELERATION 0-100 KM/H</span>
                                            <span>3.7 s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Gross battery energy content</span>
                                            <span>25.9 kWh</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Fuel consumption (weighted) combined</span>
                                            <span>2.5 l/100 km</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>CO₂ emissions (weighted) combined</span>
                                            <span>57 g/km</span>
                                        </p>
                                    </div>
                                    <img src="https://pictures.porsche.com/rtt/iris?COSY-EU-100-1711coMvsi60AAt5FwcmBEgA4qP8iBUDxPE3Cb9pNXuBuNXdMGF4tl3U0%25z8rMHIspMBvMZq6G5OtgSv31nBJaA4qh4NSEGewirQ91wRmWBi2dN7gVdc0ALUlhDflu1spAnPqsQiZJyNO7MctBvonm4f8dXFyziPED6u6cIN9nReRH6o4y7z7f3F%25vUqE8PuWXsOBQiZJyNlI9ctBvof54f8dXFYSIPED6ukdWN9nReAAVo4y7zQLfF%25vUqYo7uWXsO5XJeV6iTJ88zhp4NdTxf4KxJhMuYxNmOcuLAlWRDdV2O"
                                        alt="" className="image w-full bg-gray-100 h-[300px] object-cover" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[600px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/5">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/5">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:col-span-2 w-full mt-10">
                                <p className="quicksand text-5xl mb-7" id="Lamborghini">Lamborghini-revuelto</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>DISPLACEMENT</span>
                                            <span>6498.5 cmยณ (396.6 cu in)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>MAX POWER (COMBINED ICE+EE)</span>
                                            <span>1015 CV/ 747 kW</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>TOP SPEED</span>
                                            <span>350 km/h</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>ACCELERATION 0-100 KM/H</span>
                                            <span>2.5 s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Combined consumption*</span>
                                            <span>15 l/100km (WLTP)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Combined CO2 efficiency className*</span>
                                            <span>G (WLTP)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Combined power consumption*</span>
                                            <span>26,5 kWh/100 Km (WLTP)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Combined fuel consumption with discharged battery*</span>
                                            <span>17,9 l/100km (WLTP)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Combined CO2 efficiency className*</span>
                                            <span>G (WLTP)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>CO2 efficiency className with discharged battery*</span>
                                            <span>G (WLTP)</span>
                                        </p>
                                    </div>
                                    <img src="https://medialamborghini-meride-tv.akamaized.net/meride/lamborghini/video/images/folder1/1252/vlcsnap-2023-03-17-16h18m30s840.jpg"
                                        alt="" className="image bg-gray-100 h-[450px]" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[600px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150flex items-center justify-center"
                                            to="/car/6">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/6">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" mt-10">
                                <p className="quicksand text-5xl mb-7" id="Aston_Martin">Aston Martin <br />Vantage S</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>Maximum Power</span>
                                            <span>680PS* / 670BHP at 6000rpm</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Torque</span>
                                            <span>800NM from 2000-5000rpm</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>0-62mph (0-100km/h)</span>
                                            <span>3.4s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Speed</span>
                                            <span>202mph (325 km/h)</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>*Power output for China:665PS,in accordance with local regulations.*</span>
                                        </p>
                                    </div>
                                    <img src="https://images.ctfassets.net/p77iaapls74f/7wj6aozcjIy03OcmVs3iZa/7d06412eba94ed2287a5e3a823cd331d/Vantage_S.png"
                                        alt="" className="image" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/7">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/7">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" mt-10">
                                <p className="quicksand text-5xl mb-7" id="Aston_Martin">Aston Martin - DB5</p>
                                <div className="container mt-[76px]">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>0 – 60 mph</span>
                                            <span>7.1s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Top Speed</span>
                                            <span>142 mph</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Weight</span>
                                            <span>1468kg</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Engine</span>
                                            <span>4.0-liter (3,995 cc) straight-six </span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Power</span>
                                            <span>282 bhp (210 kW) at 5,500 rpm</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Torque</span>
                                            <span>288 lb⋅ft (390 N⋅m) at 3,850 rpm</span>
                                        </p>
                                    </div>
                                    <img src="https://cf.autodeft2.pw/uploads/images/Aston%20Martin%20DB5%20007%20Car%20will%20auction%20in%20UK%20(4).png"
                                        alt="" className="image h-[284px]" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/8">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/8">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" mt-10" id="Nissan">
                                <p className="quicksand text-5xl mb-7" id="Nissan">Nissan - GTR</p>
                                <div className="container mt-[76px]">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>Max power (PS (kW)/rpm)</span>
                                            <span>555 (408) / 6,800</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Max torque (Nm (kg.m.)/rpm)</span>
                                            <span>632 (64.5) / 3,300-5,800</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>0-62mph (0-100km/h)</span>
                                            <span>2.5s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Speed</span>
                                            <span>205mph (330 km/h)</span>
                                        </p>
                                    </div>
                                    <img src="https://www.nissanusa.com/content/dam/Nissan/us/experience_nissan/newsevents/skyline-to-gt-r/2024-nissan-gtr-special-edition.jpg.ximg.l_6_m.smart.jpg"
                                        alt="" className="image h-[284px]" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/9">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/9">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className=" mt-10" id="Nissan">
                                <p className="quicksand text-5xl mb-7" id="Aston_Martin">Nissan - Skyline R34 GTR</p>
                                <div className="container">
                                    <div className="overlay saira text-white">
                                        <p className="flex justify-between">
                                            <span>Horsepower</span>
                                            <span>280 PS (276 horsepower) at 6,800 rpm</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Torque</span>
                                            <span>392 Nm (289 lb-ft) at 4,400 rpm</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>0-62mph (0-100km/h)</span>
                                            <span>4.4s</span>
                                        </p>
                                        <p className="flex justify-between">
                                            <span>Maximum Speed</span>
                                            <span>165mph (265 km/h)</span>
                                        </p>
                                    </div>
                                    <img src="https://anthonysdiecasts.com.au/cdn/shop/files/77463w_33a05e97-2226-423b-9533-db318f3d9339_1200x1200.jpg?v=1710829893"
                                        alt="" className="image h-[284px]" />
                                </div>
                                <div>
                                    <p className="quicksand text-3xl mx-10 mb-5"></p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            className="border h-[50px] w-[300px] bg-black text-white rounded-3xl hover:bg-white hover:text-black transition duration-150 flex items-center justify-center"
                                            to="/car/10">
                                            Explore
                                        </Link>
                                        <Link
                                            className="border h-[50px] w-[250px] rounded-3xl hover:bg-black hover:text-white transition duration-150 flex items-center justify-center"
                                            to="/reservation/10">
                                            Reservation
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main >
        </div >
    )

}

export default Homepage;