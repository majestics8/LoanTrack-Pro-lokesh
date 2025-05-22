"use client";
import React, { useEffect, useState } from "react";
import { fetchuser, fetchpayments } from "@/actions/useractions";
import { useSearchParams } from "next/navigation";
import { Bounce } from "react-toastify";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const PaymentPage = ({ username }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [paymentform, setPaymentform] = useState({
    customerName: "",
    number: "",
    loanAmount: "",
    interestRate: "",
    startDate: "",
    endDate: "",
  });
  const [currentUser, setcurrentUser] = useState({});
  const [payments, setPayments] = useState([]);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (session === undefined || session === null) return;
    if (!session) {
      router.push("/login");
    } else {
      getData(); // <-- only call when session is ready
    }
  }, [session, router]);

  useEffect(() => {
    getData();
  }, []);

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

  const calculateInterest = (loanAmount, interestRate, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const durationDays = (end - start) / (1000 * 60 * 60 * 24);

    if (durationDays <= 0) return { interestToBePaid: 0, totalAmount: loanAmount };

    const interestToBePaid = (loanAmount * (interestRate / 100) * durationDays) / 365;
    const totalAmount = Number(loanAmount) + interestToBePaid;
    return { interestToBePaid, totalAmount };
  };

  const pay = async () => {
    // Basic validation
    const {
      customerName,
      number,
      loanAmount,
      interestRate,
      startDate,
      endDate,
    } = paymentform;

    if (
      !customerName ||
      !number ||
      !loanAmount ||
      !interestRate ||
      !startDate ||
      !endDate
    ) {
      alert("Please fill out all fields.");
      return;
    }

    if (
      isNaN(Number(loanAmount)) ||
      isNaN(Number(interestRate)) ||
      new Date(startDate) >= new Date(endDate)
    ) {
      alert("Please enter valid numeric values and dates.");
      return;
    }

    // Calculate interest and total amount
    const { interestToBePaid, totalAmount } = calculateInterest(
      Number(loanAmount),
      Number(interestRate),
      startDate,
      endDate
    );

    try {
      const response = await fetch("/api/save-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          customerName,
          number,
          loanAmount: Number(loanAmount),
          interestRate: Number(interestRate),
          startDate,
          endDate,
          interestToBePaid,
          totalAmount,
        }),
      });

      const result = await response.json();

      if (result.success) {
        alert(
          `Loan saved! Interest to be paid: ₹${interestToBePaid.toFixed(
            2
          )}, Total amount: ₹${totalAmount.toFixed(2)}`
        );
        setPaymentform({
          customerName: "",
          number: "",
          loanAmount: "",
          interestRate: "",
          startDate: "",
          endDate: "",
        });
        getData();

        setTimeout(() => {
          router.push(`/${username}`);
        }, 2000);
      } else {
        alert("Failed to save loan.");
      }
    } catch (error) {
      alert("An error occurred.");
    }
  };

  return (
    <>
      <div className="cover w-full bg-red-500 relative">
        <img
          className="object-cover w-full h-[50vh]"
          src="https://blog.snappa.com/wp-content/uploads/2024/09/FB-Cover-Photo-Blog-Post-Image-1.jpg"
          alt=""
        />
        <div className="absolute -bottom-16 sm:-bottom-20 left-1/2 transform -translate-x-1/2 border-white overflow-hidden border-2 rounded-full size-28 sm:size-36">
          <img
            className="rounded-full object-cover w-full h-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRij6dtiHizH96qpCOe8WeXXP3yLyQJkPdGVg&s"
            alt=""
          />
        </div>
      </div>

      <div className="info flex flex-col justify-center items-center mt-24 md:mt-28 gap-3 text-center px-4">
        <div className="font-bold text-xl sm:text-2xl">@ {username}</div>
        <div className="text-slate-600">Let's help {username} get a chai!</div>
        <div className="text-slate-600 text-sm sm:text-base">
          {payments.length} Payments raised.
        </div>

        <div className="payments flex flex-col md:flex-row gap-6 w-full max-w-5xl my-10 px-4">
          <div className="supporters w-full md:w-1/2 bg-slate-500 rounded-lg text-white p-4 md:p-6">
            <h2 className="font-bold text-xl sm:text-2xl mb-2">Top 10 Supporters</h2>
            <ul className="mx-3 text-sm sm:text-base">
              {payments.length === 0 && <li>No payments yet</li>}
              {payments.map((p, i) => (
                <li key={i} className="my-4 flex items-center gap-3">
                  <img width={33} src="profile.gif" alt="user avatar" />
                  <span>
                    {p.customerName} loaned ₹{p.loanAmount} at {p.interestRate}%
                    interest from {new Date(p.startDate).toLocaleDateString()} to{" "}
                    {new Date(p.endDate).toLocaleDateString()}. Interest to pay: ₹
                    {p.interestToBePaid?.toFixed(2)}. Total: ₹{p.totalAmount?.toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="makePayments w-full md:w-1/2 bg-slate-500 rounded-lg text-white p-4 md:p-6">
            <h2 className="font-bold text-xl sm:text-2xl mb-2">Add a Loan</h2>
            <div className="flex flex-col gap-3 mt-2 text-black">
              <input
                onChange={handleChange}
                value={paymentform.customerName}
                name="customerName"
                className="w-full rounded-lg p-3 bg-slate-300 text-black"
                type="text"
                placeholder="Enter Customer Name"
              />
              <input
                onChange={handleChange}
                value={paymentform.number}
                name="number"
                className="w-full rounded-lg p-3 bg-slate-300 text-black"
                type="text"
                placeholder="Enter Contact Number"
              />
              <input
                onChange={handleChange}
                value={paymentform.loanAmount}
                name="loanAmount"
                className="w-full rounded-lg p-3 bg-slate-300 text-black"
                type="number"
                placeholder="Enter Loan Amount"
              />
              <input
                onChange={handleChange}
                value={paymentform.interestRate}
                name="interestRate"
                className="w-full rounded-lg p-3 bg-slate-300 text-black"
                type="number"
                placeholder="Enter Interest Rate (%)"
                step="0.01"
              />
              <label>
                Start Date:
                <input
                  onChange={handleChange}
                  value={paymentform.startDate}
                  name="startDate"
                  className="w-full rounded-lg p-3 bg-slate-300 text-black"
                  type="date"
                />
              </label>
              <label>
                End Date:
                <input
                  onChange={handleChange}
                  value={paymentform.endDate}
                  name="endDate"
                  className="w-full rounded-lg p-3 bg-slate-300 text-black"
                  type="date"
                />
              </label>

              <button
                onClick={pay}
                className="text-white bg-green-600 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              >
                Save Loan
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
