import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center h-[60vh] gap-5 text-white text-center px-4">
        <div className="font-bold mt-8 flex justify-center items-center gap-4 text-2xl md:text-3xl">
          LoanTrack Pro
          <span>
            <img src="/coin.gif" width={60} alt="chai" className="w-16 h-auto" />
          </span>
        </div>
      
        {/* Description with visual enhancements */}
        <div className="space-y-4 max-w-4xl text-left">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 shadow-sm">
            <p className="text-gray-700 md:text-lg leading-relaxed">
              <span className="font-semibold text-blue-600">LoanTrack Pro</span> is an intuitive loan management app designed for <span className="font-medium text-gray-800">individuals</span>, <span className="font-medium text-gray-800">small lenders</span>, and <span className="font-medium text-gray-800">community fund collectors</span> (like Banks and Societies) to effortlessly track loans, interest, and payments.
            </p>

            <div className="mt-4 flex items-start">
              <div className="mt-1 mr-2 text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-gray-600 md:text-lg leading-relaxed">
                Whether you're managing personal loans between friends or running a small lending business, this app eliminates paperwork and complex spreadsheets by providing a <span className="font-semibold text-blue-600">clean, automated solution</span>.
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              Start Here
            </button>
          </Link>
          <Link href={"/about"}>
            <button
              type="button"
              className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              Read More
            </button>
          </Link>
        </div>
      </div>      
    </>
  );
}
