import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, logout, email, isVerified } = useAuth();

  if (!isVerified || !email) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please verify your email first</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg"
          >
            Go to Registration
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheckCircle className="text-green-500 text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome!</h1>
          <p className="text-green-600 text-lg font-semibold mt-2">You have successfully logged in</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="space-y-4">
            <div>
              <p className="text-gray-600 text-sm">Email Address</p>
              <p className="text-gray-800 font-semibold text-lg">{email}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <p className="text-green-600 font-semibold">Email Verified</p>
              </div>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Login Status</p>
              <p className="text-gray-800 font-semibold">Active</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
          <p className="text-blue-800 text-sm">
            Your email has been verified successfully and you are now logged in to your account.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2"
        >
          <FaSignOutAlt /> Logout
        </button>

        <p className="text-center text-gray-600 text-xs mt-4">
          © 2026 Email Verification System. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Home;
