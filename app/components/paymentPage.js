"use client"
import React, { use, useEffect } from 'react'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import Script from 'next/script'
import { initiate, fetchuser, fetchpayments } from '@/actions/userActions'
const paymentPage = ({ username }) => {
    // const { data: session } = useSession();
    const [ currentuser, setCurrentuser] = useState({});
    const [ payments, setPayments] = useState([]);
    const [paymentform, setPaymentform] = useState({ name: '', amount: '', message: '' });
    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
    }
    useEffect(() => {
        getData();
    }, []);
    const getData = async (params) => {
        let u = await fetchuser(username);
        setCurrentuser(u);
        let dbPayments = await fetchpayments(username);
        setPayments(dbPayments);
    }
    const pay = async (amount) => {
        let a = await initiate(amount, username, paymentform);
        const orderId = a.id;
        var options = {
            "key": process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "Get me a chai", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": "/api/razorpay",
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        };
        var rzp1 = new Razorpay(options);
        rzp1.open();
    }
        return (
            <>
                <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
                <div className=']'>
                    <div className='cover relative w-full flex flex-col justify-center items-center '>
                        <img className="object-cover w-full h-[50vh]" src="/cover.avif" alt="" />
                        <div className='absolute bottom-[-40] flex flex-col justify-center items-center'>
                            <img className='rounded-full w-22 h-22 border border-amber-300' src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAYFBMVEUAAAD////4+Pjm5ub09PSXl5egoKBjY2OysrLb29vJycn7+/sfHx+/v7/T09Pp6em4uLg7OzswMDCCgoJaWlomJiYYGBiPj48RERFFRUV6enqsrKxAQEBUVFRvb28rKytpG4vvAAAFKElEQVR4nO2c65KiMBCFEQIISkS8IqPz/m+5UrszNeTG6aQNTtWe/zv1bQh9PZisArWTTX7ru3Ny3Xb9IW/kLvQvrlZJ0L/O8vIjUdSXRShXAFQ2dCrQN1gbxOUNJfK9DWnUR5FGhxKFi+iv1pu4UFK7SSbdq5hQBwRpVB4NKitRpiR5eF14OlSFIz3VZTGg6i0JKtnL10PVNKRR9OtOhKqvdKiOTEWDot2nL22pt50ElUHhSddRvBCKEAumur0OCkgtNq1fBVV5XPIvfZKuFQHq7s/0DO2vgWpDmJKEEkNhKNGHQZWE+gqGasKYSEcFQ1lLX1R3fiiPnKcKzzYoFFzX2YVXfCCUCH56lGQDQslwJsLzA6FyDig414BQzh4P1ZEXSnxyQH3yQskzBxRc7GFQgXnvn65oUMegAiqpn2pZoS48UMM7QhWsUAxJZhSaaKJCXf5DgeJ9fG/59jHFKTQjY1BrHqiaFcpn2KLrjA7QMKjdiQPqhHZZYD3FUA0nSQ8yoVA3Dig0y6BQwa3oKLgdBaF2DDd9z93NbB7hUAeUCW5GGWpPNErhUCK4Sj/BTPiAIzjToLUwBWpH3DSo+iBMiPFJXuBRUUaxOFQadFR7AhNlEBsUQElrIwJUSKzCYxQRapV6p2U4FdOhvKdUJ+Iei7bF8ozr1D0kcd/nNTxD+wVfKB8qMhN9h0zutuDSLgCK2tk0dCYfX0JL6CL2eL0SBrWq4CVb6WcO8rKVpDlUHZ89rpM/1DOMHueZHr7+G3//VDODVXrdpkCo1aZxLN8fAUiBnjxRHA05el8OAS6zYKinqiYvu59Aee3jA/KCEpms26FYV2ZLm9hVUlY72wEJORRDK2UGniACJdaH+9dypvR4pZr79zleoAA/CyVaJVRSA2KlbMAe9ayBcA5q0KN3R/KIXPQ4Oxst3FCNuQA+ws+wMe/kSnfZ54LaWMuUE1YjpdY/cHb+AQdU5to89sBhNa4MWTo6ZjuUekHV/+thpg+fc146XhgrFOB0u9hPK63nm0T7EM0GVSE93va4NoZDkUMV18NGZYHCN9m3dhrlhVzDLjmbqcoCRZkGn/pH3srqKTlcyp4yXbO8g2Yopl3MrCyrbiNUFonJNiEyQjGMglEZy3gTFINXCtanqfoyQXn6Xv1kWuEaoFhWHrgMgV2HSoHuiVOGo9KhYt6oUVv9VulQkQ/K9AJqUBnLZpaibh4qVjD/IS2sq1AiyLbsJ22erUL5fTAQJq2wUqEWeHr681Ohor97o9T3T4EKXaD5SV1IKFCRU8w/qbZGBYrF+UpX44LasJgi6CpcUBxmah/dXFDx6uCpeuGAWuaeJ2pRNYVa6J6r4XMK5f2xVajWDqjAb2P8dbBDLfXyqf75CVS1SJIZtbdD8fgBfdSlVqjFIkJyyqxQw2JQZ2mFWqTC+6vaCrVY7FTcVRMoJjO1jwYr1EKFy6jCBsVhUWSHShdLfb8OapH+6o2h8v9QoH7XRX/LOPWeuW+50uVqrxLessjLWL5E8dF0GDRtsaIuQH7q5oB6yw55iTHsqM414FgqfCof/imTPJ4PjqlSvxxTp8OLTBPU6b4KFXuHNapTV37abmaBjkazPmlQm+ixSv8hIX3fV0UO63fdXGLYIcuoA6EPg1vGaAFg+ckGTHeTYclolgj9CR5cZguO2esimL6GnpPlozGbf0pGKI0PNq+Z3f42Z6MORrI7GF3uxSw/vujKz3ie3T7PNKuHQ9lt2Qa01+3+cWnljOf5D1peRPKWrlewAAAAAElFTkSuQmCC" alt="" />
                        </div>
                    </div>
                    <div className='info flex flex-col items-center justify-center gap-2'>
                        <div className='flex items-center justify-center mt-10 font-serif text-gray-200 text-xl font-semibold'>
                            @{username.toLowerCase().split(' ').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                        </div>
                        <div className='text-gray-400'>
                            <h3>One of the major contributors</h3>
                        </div>
                        <div className='text-gray-400'>
                            <p className='text-sm'>{payments.length} Payments. {currentuser.username} has raised ₹{payments.reduce((total, payment) => total + payment.amount, 0)}</p>
                        </div>
                    </div>
                </div>
                <div className="payment flex gap-3 border border-gray-600 rounded-lg m-2 p-2 justify-center mt-4 bg-gray-900">
                    <div className="supporters w-[80%] p-4 border border-gray-600 rounded-lg">
                        <ul className=' p-4 max-h[400px] overflow-y-auto flex flex-col'>
                            <h3 className='text-gray-200 font-semibold pb-2'>Supporters</h3>
                            {payments.length > 0 && payments.map((payment) => (
                                <li key={payment.oid} className="m-1 flex items-start gap-2 flex-wrap border-b border-gray-600 pb-2">
                                    <img className="invert shrink-0 mt-1" width={20} src="/avatar.svg" alt="" />
                                    <span className="flex-1 [overflow-wrap:anywhere]">
                                        {payment.name} donated <span className="font-semibold">₹{payment.amount}</span> {payment.message && <>with a message
                                            <span className="italic"> "{payment.message}"</span></>}
                                    </span>
                                </li>
                            ))}
                            {payments.length === 0 && <li className="text-gray-400">No supporters yet. Be the first one to donate!</li>}                           
                        </ul>
                    </div>
                    <div className="makePayment w-[80%] p-4 border border-gray-600 rounded-lg h-full">
                        <form className='flex flex-col gap-4 p-4 '>
                            <h3 className='text-gray-200 font-semibold'>Make a Donation</h3>
                            <input onChange={handleChange} value={paymentform.name} name='name' className='p-2 rounded-md bg-gray-800 border border-gray-600 text-gray-200 focus:ring focus:ring-blue-200 outline-none' type="text" placeholder='Your Name' />
                            <input onChange={handleChange} value={paymentform.amount} name='amount' className='p-2 rounded-md bg-gray-800 border border-gray-600 text-gray-200 no-spinner focus:ring focus:ring-blue-200 outline-none' type="number" inputMode="numeric" min="0" step={0.01} placeholder='Amount in $' />
                            {/* choose from these amounts */}
                            <div className='flex gap-2'>
                                <button className='bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-md' type="button" onClick={() => pay(20)}>Pay ₹20</button>
                                <button className='bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-md' type="button" onClick={() => pay(50)}>Pay ₹50</button>
                                <button className='bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-md' type="button" onClick={() => pay(100)}>Pay ₹100</button>
                            </div>
                            <textarea onChange={handleChange} value={paymentform.message} name='message' className='p-2 rounded-md bg-gray-800 border border-gray-600 text-gray-200 focus:ring focus:ring-blue-200 outline-none' placeholder='Message (optional) '></textarea>
                            <button onClick={() => pay(paymentform.amount)} className='bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md disabled:bg-slate-500' type="button" disabled={paymentform.name.length < 3 || paymentform.amount <= 0}>Donate</button>
                        </form>
                    </div>
                </div>
            </>
        )
    }

    export default paymentPage;
