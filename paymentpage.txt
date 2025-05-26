"use client";
import React, { useEffect, useState } from "react";
import { fetchuser, fetchpayments } from "@/actions/useractions";
import { useSearchParams } from "next/navigation";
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
  const [searchQuery, setSearchQuery] = useState(""); // Search state

  // useEffect(() => {
  //   if (session === undefined || session === null) return;
  //   if (!session) {
  //     router.push("/login");
  //   } else {
  //     getData();
  //   }
  // }, [session, router]);

  useEffect(() => {
    // Wait until session is loaded
    if (session === undefined) return;

    // If no session exists, redirect to login
    if (session === null) {
      router.push("/login");
      return;
    }

    // If session exists but username doesn't match the page's username
    if (session.user?.name !== username) {
      router.push("/unauthorized"); // Or redirect to their dashboard: router.push(`/${session.user?.name}`);
      return;
    }

    // Only fetch data if authorized
    getData();
  }, [session, router, username]);

  const getData = async () => {
    const u = await fetchuser(username);
    setcurrentUser(u);
    const dbpayments = await fetchpayments(username);
    setPayments(dbpayments);
  };

  if (!username) {
    return <div>Error: Username is missing!</div>;
  }

  const handleChange = (e) => {
    setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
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

  const handleDelete = async (paymentId) => {
    if (window.confirm("Are you sure you want to delete this payment record?")) {
      try {
        const response = await fetch("/api/delete-payment", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            paymentId,
            username: session?.user?.name
          })
        });

        const result = await response.json();

        if (result.success) {
          alert("Payment record deleted successfully");
          getData(); // Refresh the list
        } else {
          alert("Failed to delete payment record");
        }
      } catch (error) {
        alert("An error occurred while deleting the payment record");
      }
    }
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
          customerName,
          phoneNumber: number,
          loanAmount,
          interestRate,
          startDate,
          endDate
        })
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

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const filteredPayments = payments.filter((payment) => {
    const query = searchQuery.toLowerCase();
    return (
      payment.customerName?.toLowerCase().includes(query) ||
      payment.phoneNumber?.toLowerCase().includes(query)
    );
  });

  return (
    <>
      {/* <div className="cover w-full bg-red-500 relative">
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
      </div> */}

      <div className="info flex  justify-center items-center mt-5 md:mt-5 gap-3 text-center px-4">
        <div className="font-bold text-xl sm:text-2xl">@ {username}</div>
        <div className="text-white">Let's help {username} to add a new loan record.</div>
        <div className="text-white font-bold text-sm sm:text-base">
          {payments.length} Payments raised.
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Loan Form */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-6 text-white">
            <h2 className="text-2xl font-bold">Create New Loan</h2>
            <p className="opacity-90">Fill in the details to add a new loan record</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Form Inputs */}
            {["customerName", "number", "loanAmount", "interestRate", "startDate", "endDate"].map((field, index) => (
              <div className="space-y-2 text-black" key={index}>
                <label className="block text-sm font-medium text-gray-700 capitalize">
                  {field.replace(/([A-Z])/g, ' $1')} {["loanAmount", "interestRate"].includes(field) ? field === "loanAmount" ? "(₹)" : "(%)" : ""}
                </label>
                <input
                  onChange={handleChange}
                  value={paymentform[field]}
                  name={field}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  type={["startDate", "endDate"].includes(field) ? "date" : field === "interestRate" || field === "loanAmount" ? "number" : "text"}
                  placeholder={field === "customerName" ? "John Doe" : ""}
                />
              </div>
            ))}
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

        {/* Search and List */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-500 p-6 text-white">
            <h2 className="text-2xl font-bold">Loan Records</h2>
            <p className="opacity-90">List of all customer loans and payments</p>
          </div>

          {/* Search Bar */}
          <div className="p-4 text-black">
            <input
              type="text"
              placeholder="Search by name or number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Filtered Customer List */}
          <div className="p-4 w-full">
            {filteredPayments.length === 0 ? (
              <div className="text-center py-8 w-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="mt-2 text-gray-500">No matching records found</p>
              </div>
            ) : (
              <div className="w-full overflow-hidden">
                <table className="min-w-full table-fixed">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Customer</th>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Phone</th>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Loan</th>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Interest</th>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Period</th>
                      <th scope="col" className="w-1/6 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider truncate">Total Due</th>
                      <th scope="col" className="w-[10%] px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPayments.map((payment, idx) => {
                      const { interestToBePaid, totalAmount } = calculateInterest(
                        Number(payment.loanAmount),
                        Number(payment.interestRate),
                        payment.startDate,
                        payment.endDate
                      );

                      return (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3 truncate max-w-[160px]">
                            <div className="font-medium text-gray-900 truncate" title={payment.customerName}>{payment.customerName}</div>
                          </td>
                          <td className="px-4 py-3 text-gray-500 truncate">
                            {payment.phoneNumber}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            ₹{payment.loanAmount}
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            <div>{payment.interestRate}%</div>
                            <div className="text-xs text-amber-600">(₹{interestToBePaid.toFixed(2)})</div>
                          </td>
                          <td className="px-4 py-3 text-gray-500 whitespace-nowrap">
                            <div className="text-sm">
                              {formatDate(payment.startDate)} → {formatDate(payment.endDate)}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-green-600 font-bold">
                            ₹{totalAmount.toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleDelete(payment._id)}
                              className="text-red-600 hover:text-red-900 inline-flex items-center justify-end"
                              title="Delete"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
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