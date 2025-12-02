 
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import SignUp from './Pages/SignUp';
import LogIn from './Pages/LogIn';
import Profile from './Pages/Profile';
import Settings from './Pages/Settings';
import {Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import { useThemeStore } from "./store/useThemeStore";
import { useEffect } from "react";
import {Loader} from 'lucide-react';
import { Toaster } from "react-hot-toast";
 



function App() {
  const {authUser, checkAuth, isCheckingAuth} = useAuthStore();
  const {theme} = useThemeStore();


  useEffect(() => {
    checkAuth()
  }, [checkAuth]);

  console.log(authUser);

  if(isCheckingAuth && !authUser )return (
    <div className="flex item-center justify-center h-screen">
      <Loader className="size-10 animate-spin" />
      <p className="ml-4 text-lg font-semibold">Loading...</p>
    </div>
  )
  
  
  return (
    <div data-theme={theme}>
      <Navbar />
      <Routes>
        <Route path="/" element={authUser ? <Home /> : <Navigate to='/login' />} />
        <Route path="/signup" element={!authUser ? <SignUp />: <Navigate to='/' />} />
        <Route path="/login" element={!authUser ? <LogIn /> : <Navigate to='/' />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={authUser ? <Profile /> : <Navigate to='/login' />} />
      </Routes>
       <Toaster />
    </div>
  );
}

export default App;
