import React from 'react';
import Footer from './components/Footer';
import { Routes, Route } from 'react-router-dom';

import Register from './components/Register';
import Login from './components/Login';
import Homepage from './components/Homepage';
import Homepageforuser from './components/HomepageForUser';
import CarDetailForAdmin from './components/CarDetailForAdmin';
import CarDetailForUser from './components/CarDetailForUser';
import FindADealer from './components/FindADealer';
import AllModel from './components/AllModel';
import FindADealerForAdmin from './components/FindADealerForAdmin';
import FindADealerForUser from './components/FindADealerForUser';
import AllModelForAdmin from './components/AllModelForAdmin';
import AllModelForUser from './components/AllModelForUser';
import HomepageForAdmin from './components/HomepageForAdmin';
import ReservationForm from './components/ReservationForm';

const App: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Homepage />} />
        <Route path="/HomepageForUser" element={<Homepageforuser />} />
        <Route path="/admin" element={<HomepageForAdmin />} />
        <Route path="/car/:id" element={<CarDetailForUser />} />
        <Route path="/cars/:id" element={<CarDetailForAdmin />} />
        <Route path="/FindADealer" element={<FindADealer />} />
        <Route path="/AllModel" element={<AllModel />} />
        <Route path="/FindADealerForAdmin" element={<FindADealerForAdmin />} />
        <Route path="/FindADealerForUser" element={<FindADealerForUser />} />
        <Route path="/AllModelForAdmin" element={<AllModelForAdmin />} />
        <Route path="/AllModelForUser" element={<AllModelForUser />} />
        <Route path="/Logout" element={<Homepage />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/reservation" element={<ReservationForm />} />
        <Route path="/reservation/:id" element={<ReservationForm />} />
      </Routes>
      <Footer />
    </div>
  );
};
export default App;