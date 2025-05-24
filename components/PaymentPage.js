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
  // const [searchQuery, setSearchQuery] = useState("");


  useEffect(() => {
    if (session === undefined || session === null) return;
    if (!session) {
      router.push("/login");
    } else {
      getData();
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
          to_user: session?.user?.name,
          customerName: customerName,
          phoneNumber: number,
          loanAmount: loanAmount,
          interestRate: interestRate,
          startDate: startDate,
          endDate: endDate
        })
      });

      // const fetchSearchResults = async (query) => {
      //   try {
      //     const res = await fetch(`/api/searchCustomers?query=${query}`);
      //     const data = await res.json();
      //     if (data.success) {
      //       setPayments(data.customers); // Replace the current list
      //     }
      //   } catch (err) {
      //     console.error("Search failed:", err);
      //   }
      // };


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
      </div>

      {/* New Layout - Form at top, Customers below */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Loan Form Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
            <h2 className="text-2xl font-bold">Create New Loan</h2>
            <p className="opacity-90">Fill in the details to add a new loan record</p>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Customer Name</label>
              <input
                onChange={handleChange}
                value={paymentform.customerName}
                name="customerName"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="text"
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Contact Number</label>
              <input
                onChange={handleChange}
                value={paymentform.number}
                name="number"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="text"
                placeholder="+91 9876543210"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Loan Amount (₹)</label>
              <input
                onChange={handleChange}
                value={paymentform.loanAmount}
                name="loanAmount"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="number"
                placeholder="10000"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
              <input
                onChange={handleChange}
                value={paymentform.interestRate}
                name="interestRate"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="number"
                placeholder="12"
                step="0.01"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Start Date</label>
              <input
                onChange={handleChange}
                value={paymentform.startDate}
                name="startDate"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="date"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">End Date</label>
              <input
                onChange={handleChange}
                value={paymentform.endDate}
                name="endDate"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                type="date"
              />
            </div>

            <div className="md:col-span-2">
              <button
                onClick={pay}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md transition duration-200"
              >
                Save Loan Details
              </button>
            </div>
          </div>
        </div>

        {/* Customers List Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-500 p-6 text-white">
            <h2 className="text-2xl font-bold">Loan Records</h2>
            <p className="opacity-90">List of all customer loans and payments</p>
          </div>
          {/* <div className="bg-gradient-to-r from-green-600 to-green-500 p-6 text-white">
            <h2 className="text-2xl font-bold">Loan Records</h2>
            <p className="opacity-90 mb-4">List of all customer loans and payments</p>

            <input
              type="text"
              placeholder="Search customer by name"
              className="p-2 rounded text-black w-full sm:w-1/2"
              value={searchQuery}
              onChange={(e) => {
                const value = e.target.value;
                setSearchQuery(value);
                fetchSearchResults(value);
              }}
            />
          </div> */}


          <div className="p-6">
            {payments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="mt-4">No loan records found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Amount</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Period</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Due</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {payments.map((p, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <img className="h-10 w-10 rounded-full" src="profile.gif" alt="" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{p.customerName}</div>
                              <div className="text-sm text-gray-500">{p.phoneNumber || 'N/A'}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ₹{p.loanAmount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {p.interestRate}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{new Date(p.startDate).toLocaleDateString()}</div>
                          <div className="text-sm text-gray-500">to {new Date(p.endDate).toLocaleDateString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                          ₹{p.totalAmount?.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;