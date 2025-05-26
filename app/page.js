import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-12 flex flex-col justify-center items-center min-h-[80vh] gap-8 text-center">
        {/* Header with logo */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
              LoanTrack Pro
            </h1>
            <img 
              src="/coin.gif" 
              alt="Coin animation" 
              className="w-12 h-12 sm:w-16 sm:h-16" 
            />
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-md">
            Smart loan management for everyone
          </p>
        </div>
      
        {/* Feature card */}
        <div className="w-full max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all hover:shadow-xl">
            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-6">
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  <span className="font-bold text-blue-600">LoanTrack Pro</span> is an intuitive loan management app designed for <span className="font-medium text-gray-800">individuals</span>, <span className="font-medium text-gray-800">small lenders</span>, and <span className="font-medium text-gray-800">community fund collectors</span> to effortlessly track loans, interest, and payments.
                </p>

                <div className="flex items-start bg-blue-50 rounded-lg p-4">
                  <div className="shrink-0 mt-0.5 mr-3 text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                    Whether you're managing personal loans between friends or running a small lending business, this app eliminates paperwork and complex spreadsheets by providing a <span className="font-semibold text-blue-600">clean, automated solution</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
          <Link href="/login" className="w-full sm:w-auto">
            <button
              type="button"
              className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-lg text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
            >
              Get Started
            </button>
          </Link>
          <Link href="/about" className="w-full sm:w-auto">
            <button
              type="button"
              className="w-full sm:w-auto px-8 py-3 bg-white border border-blue-500 text-blue-600 hover:bg-blue-50 font-medium rounded-lg text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
            >
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}