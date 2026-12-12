
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return(
  
    <div className="flex min-h-screen w-full bg-white">

      {/* Left Design */}
      <div className="relative flex w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-pink-50 to-purple-100 p-12">

        {/* Decorative Circles */}
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-pink-200/30"></div>

        <div className="absolute -bottom-32 -left-24 h-64 w-64 rounded-full bg-purple-200/40"></div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-lg font-bold text-white shadow-md">
            C
          </div>

          <span className="text-2xl font-bold text-purple-700">
            Circle<span className="text-pink-500">.</span>
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-lg">

          <div className="mb-6 inline-block rounded-full bg-pink-100 px-4 py-2 text-xs font-semibold tracking-wide text-purple-500">
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-800">
            Everything you need,
            <br />
            <span className="text-purple-500">
              all in one place.
            </span>
          </h1>

          <p className="max-w-md text-base leading-8 text-gray-500">
            Join a community built for growth, creativity,
            and productivity. Your journey starts with
            a single step.
          </p>

          {/* Feature Card */}
          <div className="mt-10 flex max-w-md items-center gap-4 rounded-2xl border border-pink-100 bg-white/70 p-5 shadow-sm backdrop-blur-sm">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-xl text-white">
              ✦
            </div>

            <div>
              <h3 className="text-sm font-bold text-gray-800">
                Built for your success
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                A better experience starts here.
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-purple-400">
          © 2026 Circle. All rights reserved.
        </div>

      </div>

      {/* Right Side */}
      <div className="relative flex w-1/2 flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-pink-50 to-purple-50">

        <div className="w-full max-w-md text-purple-500">
         <Outlet/>
        </div>

        {/* Terms Footer */}
      

      </div>

    </div>
 
  );
  }