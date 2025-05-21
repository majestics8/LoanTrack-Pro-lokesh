import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="flex flex-col justify-center items-center h-[40vh] gap-5 text-white text-center px-4">
        <div className="font-bold flex justify-center items-center gap-4 text-2xl md:text-3xl">
          Customer Management System
          <span>
            <img src="/coin.gif" width={60} alt="chai" className="w-16 h-auto" />
          </span>
        </div>
        <p className="text-sm md:text-base">
          This website is a crowdfunding platform for Creators. Get funded by your fans and followers.
        </p>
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

    

      <div className="text-white flex flex-col justify-center items-center container mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Learn more About Us</h2>
        <div className="w-full max-w-screen-md aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/QtaorVNAwbI?si=LSFZxGPSIeb1RtgX"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </>
  );
}
