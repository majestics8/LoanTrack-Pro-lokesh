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
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (session === undefined) return;
    if (session === null) {
      router.push("/login");
      return;
    }
    if (session.user?.name !== username) {
      router.push("/unauthorized");
      return;
    }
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
          getData();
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
    <div className="min-h-screen bg-gray-50">
      {/* User Info Section */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-bold text-xl sm:text-2xl text-gray-800">@ {username}</div>
          <div className="text-gray-600 text-sm sm:text-base text-center sm:text-left">
            Let's help {username} to add a new loan record.
          </div>
          <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {payments.length} Payments raised
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Loan Form Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 sm:p-6 text-white">
            <h2 className="text-xl sm:text-2xl font-bold">Create New Loan</h2>
            <p className="opacity-90 text-sm sm:text-base">Fill in the details to add a new loan record</p>
          </div>

          <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {["customerName", "number", "loanAmount", "interestRate", "startDate", "endDate"].map((field, index) => (
              <div className="space-y-1 sm:space-y-2" key={index}>
                <label className="block text-sm font-medium text-gray-700 capitalize">
                  {field.replace(/([A-Z])/g, ' $1')} {["loanAmount", "interestRate"].includes(field) ? field === "loanAmount" ? "(₹)" : "(%)" : ""}
                </label>
                <input
                  onChange={handleChange}
                  value={paymentform[field]}
                  name={field}
                  className="w-full px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  type={["startDate", "endDate"].includes(field) ? "date" : field === "interestRate" || field === "loanAmount" ? "number" : "text"}
                  placeholder={field === "customerName" ? "John Doe" : ""}
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <button
                onClick={pay}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium py-2 sm:py-3 px-4 rounded-lg shadow-sm sm:shadow-md transition duration-200 text-sm sm:text-base"
              >
                Save Loan Details
              </button>
            </div>
          </div>
        </div>


        {/* Loan Records Card */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-500 p-4 sm:p-6 text-white">
            <h2 className="text-xl sm:text-2xl font-bold">Loan Records</h2>
            <p className="opacity-90 text-sm sm:text-base">List of all customer loans and payments</p>
          </div>

          {/* Search Bar */}
          <div className="p-4 sm:p-6 border-b">
            <input
              type="text"
              placeholder="Search by name or number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          {/* Payment Records */}
          <div className="overflow-x-auto">
            {filteredPayments.length === 0 ? (
              <div className="text-center py-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="mt-2 text-gray-500">No matching records found</p>
              </div>
            ) : (
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Phone</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Interest</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Period</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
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
                        <td className="px-4 py-3 max-w-[120px] sm:max-w-none truncate">
                          <div className="font-medium text-gray-900 truncate">{payment.customerName}</div>
                          <div className="text-gray-500 text-xs sm:hidden">{payment.phoneNumber}</div>
                        </td>
                        <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">
                          {payment.phoneNumber}
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          ₹{payment.loanAmount}
                        </td>
                        <td className="px-4 py-3 text-gray-500 hidden md:table-cell">
                          <div>{payment.interestRate}%</div>
                          <div className="text-xs text-amber-600">(₹{interestToBePaid.toFixed(2)})</div>
                        </td>
                        <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">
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
                            className="text-red-600 hover:text-red-900"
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;