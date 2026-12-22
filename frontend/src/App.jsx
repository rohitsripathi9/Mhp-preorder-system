import React, { Suspense, lazy, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';
import Testimonials from './components/Testimonial/Testimonials';

const Cart = lazy(() => import('./pages/Cart/Cart'));
const PlaceOrder = lazy(() => import('./pages/PlaceOrder/PlaceOrder'));
const Verify = lazy(() => import('./pages/Verify/Verify'));
const MyOrders = lazy(() => import('./pages/MyOrders/myOrders'));
const PaymentSuccess = lazy(() => import('./pages/PaymentSuccess/PaymentSuccess'));
const LoginPopup = lazy(() => import('./components/LoginPopup/LoginPopup'));

const App = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <Suspense fallback={null}>
        {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      </Suspense>
      <div className='app'>
        <Navbar setShowLogin={setShowLogin} />
        <Suspense fallback={<div style={{ padding: '40px 0', textAlign: 'center' }}>Loading...</div>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/order' element={<PlaceOrder />} />
            <Route path='/verify' element={<Verify />} />
            <Route path='/myorders' element={<MyOrders />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
          </Routes>
        </Suspense>
      </div>
      <Testimonials />
      <Footer />
    </>
  );
};

export default App;
