"use client";
import React, { useEffect, useState } from 'react';
// import Script from 'next/script';
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions';
import { useSearchParams } from 'next/navigation';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { useSession } from "next-auth/react";
import { useRouter } from 'next/navigation';

const PaymentPage = ({ username }) => {
    const { data: session } = useSession();
    const router = useRouter();
    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" });
    const [currentUser, setcurrentUser] = useState({});
    const [payments, setPayments] = useState([]);
    const searchParams = useSearchParams();

    // useEffect(() => {
    //     if (!session) {
    //         router.push('/login');
    //     }
    // }, [session, router]);
   useEffect(() => {
    if (session === undefined || session === null) return;
    if (!session) {
        router.push('/login');
    } else {
        getData(); // <-- only call when session is ready
    }
}, [session, router]);



    useEffect(() => {
        getData();
    }, []);

    // useEffect(() => {
    //     if (searchParams.get("paymentdone") === "true") {
    //         toast('Thanks for your donation!', {
    //             position: "top-right",
    //             autoClose: 5000,
    //             hideProgressBar: false,
    //             closeOnClick: true,
    //             pauseOnHover: true,
    //             draggable: true,
    //             theme: "light",
    //             transition: Bounce,
    //         });
    //     }

    //     // Redirect only if paymentdone param exists
    //     if (searchParams.get("paymentdone")) {
    //         router.push(`/${username}`);
    //     }
    // }, [searchParams, router, username]);

    if (!username) {
        return <div>Error: Username is missing!</div>;
    }

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
    };

    const getData = async () => {
        const u = await fetchuser(username);
        setcurrentUser(u);
        const dbpayments = await fetchpayments(username);
        setPayments(dbpayments);
    };

    const pay = async (amount) => {
        try {
            const response = await fetch('/api/save-payment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    name: paymentform.name,
                    message: paymentform.message,
                    amount: parseFloat(paymentform.amount)  // save as is
                })
            });

            const result = await response.json();

            if (result.success) {
                alert("Thanks for your donation!");
                setPaymentform({ name: "", message: "", amount: "" });
                getData(); // Refresh payments

                // Redirect after 2 seconds
                setTimeout(() => {
                    router.push(`/${username}`);
                }, 2000);
            } else {
                alert("Failed to save payment.");
            }
        } catch (error) {
            alert("An error occurred.");
        }
    };




    return (
        <>
            {/* <ToastContainer /> */}

            <div className='cover w-full bg-red-500 relative'>
                <img className='object-cover w-full h-[50vh]' src="https://blog.snappa.com/wp-content/uploads/2024/09/FB-Cover-Photo-Blog-Post-Image-1.jpg" alt="" />
                <div className='absolute -bottom-16 sm:-bottom-20 left-1/2 transform -translate-x-1/2 border-white overflow-hidden border-2 rounded-full size-28 sm:size-36'>
                    <img className='rounded-full object-cover w-full h-full' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRij6dtiHizH96qpCOe8WeXXP3yLyQJkPdGVg&s" alt="" />
                </div>
            </div>

            <div className="info flex flex-col justify-center items-center mt-24 md:mt-28 gap-3 text-center px-4">
                <div className='font-bold text-xl sm:text-2xl'>
                    @ {username}
                </div>
                <div className='text-slate-600'>
                    Let's help {username} get a chai!
                </div>
                <div className='text-slate-600 text-sm sm:text-base'>
                    {payments.length} Payments raised.
                </div>

                <div className="payments flex flex-col md:flex-row gap-6 w-full max-w-5xl my-10 px-4">
                    <div className='supporters w-full md:w-1/2 bg-slate-500 rounded-lg text-white p-4 md:p-6'>
                        <h2 className='font-bold text-xl sm:text-2xl mb-2'>Top 10 Supporters</h2>
                        <ul className='mx-3 text-sm sm:text-base'>
                            {payments.length === 0 && <li>No payments yet</li>}
                            {payments.map((p, i) => (
                                <li key={i} className='my-4 flex items-center gap-3'>
                                    <img width={33} src="profile.gif" alt="user avatar" />
                                    <span>
                                        {p.name} donated <span className='font-bold'>₹{p.amount}</span> with message &quot;{p.message}&quot;
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className='makePayments w-full md:w-1/2 bg-slate-500 rounded-lg text-white p-4 md:p-6'>
                        <h2 className='font-bold text-xl sm:text-2xl mb-2'>Make a Payment</h2>
                        <div className='flex flex-col gap-3 mt-2'>
                            <input onChange={handleChange} value={paymentform.name} name='name' className='w-full rounded-lg p-3 bg-slate-300 text-black' type="text" placeholder='Enter Name' />
                            <input onChange={handleChange} value={paymentform.message} name='message' className='w-full rounded-lg p-3 bg-slate-300 text-black' type="text" placeholder='Enter message' />
                            <input onChange={handleChange} value={paymentform.amount} name='amount' className='w-full rounded-lg p-3 bg-slate-300 text-black' type="text" placeholder='Enter Amount' />
                            <button
                                onClick={() => {
                                    if (!paymentform.name || !paymentform.amount || isNaN(paymentform.amount)) {
                                        toast.error("Please fill out all fields with valid values.");
                                        return;
                                    }
                                    pay(Number(paymentform.amount)); // send amount as is
                                }}
                                className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                            >
                                Donate ₹{paymentform.amount || "0"}
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PaymentPage;
