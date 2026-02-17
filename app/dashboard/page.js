"use client"
import React from 'react'
import { useEffect } from 'react';
import { useSession, signIn, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation';
import { fetchuser, updateProfile } from '@/actions/userActions';
function Dashboard() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    username: "",
    razorpayKeyId: "",
    razorpayKeySecret: ""
  });
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (status === "authenticated" && session?.user) {
      getData();
    }
  }, [status, router, update]);
  const getData = async (params) => {
    let u = await fetchuser(session.user.name);
    setForm({
      name: u.name || "",
      email: u.email || "",
      username: u.username || "",
      razorpayKeyId: u.razorpayKeyId || "",
      razorpayKeySecret: u.razorpayKeySecret || ""
    });
  }
  const handleChange = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value
    });
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateProfile(session.user.name, form);
    update();
    alert("Profile updated successfully.");
  }
  return (
    <>
      <div className='flex flex-col items-center justify-center mt-4'>

        <div className='w-1/3'>
          <h1 className='font-bold text-xl text-center mb-4'>Welcome to your Dashboard</h1>
          <form onSubmit={handleSubmit} className='flex flex-col items-start justify-start' action="">
            Name <input onChange={handleChange} value={form.name?form.name:""} className='mt-4 p-1.5 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none w-full' type="text" name="name" id="name" /><br />
            Email <input onChange={handleChange} value={form.email?form.email:""} className='mt-4 p-1.5 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none w-full' type="email" name="email" id="email" /><br />
            Username <input onChange={handleChange} value={form.username?form.username:""} className='mt-4 p-1.5 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none w-full' type="text" name="username" id="username" /><br />
            Razorpay Key ID <input onChange={handleChange} value={form.razorpayKeyId?form.razorpayKeyId:""} className='mt-4 p-1.5 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none w-full' type="text" name="razorpayKeyId" id="razorpayKeyId" /><br />
            Razorpay Secret <input onChange={handleChange} value={form.razorpayKeySecret?form.razorpayKeySecret:""} className='mt-4 p-1.5 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none w-full' type="text" name="razorpayKeySecret" id="razorpayKeySecret" /><br />
            <button className='bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md w-full' type="submit">Save</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default Dashboard;