import React from "react";
import {
  Download,
  Utensils,
  Bike,
  ShoppingBasket,
  LineChart,
  Store,
  Calendar,
} from "lucide-react";

export default function Dashboard() {
  const periods = [
    { title: "Today's Performance" },
    { title: "This Week" },
    { title: "Monthly Overview" },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#2b3445]">
            Restaurant Analytics
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, Administrator.
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#344256] rounded-xl p-6 text-white flex items-center shadow-sm relative overflow-hidden">
          <div className="p-4 bg-white/10 rounded-full mr-4 z-10">
            <Utensils className="h-8 w-8 text-white" />
          </div>
          <div className="z-10">
            <p className="text-gray-300 text-sm font-medium">
              Total Restaurants
            </p>
            <h3 className="text-3xl font-bold mt-1">3</h3>
          </div>
          <Store className="absolute -bottom-4 -right-2 h-32 w-32 text-white/5" />
        </div>

        <div className="bg-[#38b259] rounded-xl p-6 text-white flex items-center shadow-sm relative overflow-hidden">
          <div className="p-4 bg-white/20 rounded-full mr-4 z-10">
            <Bike className="h-8 w-8 text-white" />
          </div>
          <div className="z-10">
            <p className="text-green-100 text-sm font-medium">
              Delivery Partners
            </p>
            <h3 className="text-3xl font-bold mt-1">2</h3>
          </div>
          <Bike className="absolute -bottom-4 -right-2 h-32 w-32 text-white/10" />
        </div>
      </div>

      {/* Performance Grids */}
      <div className="space-y-8">
        {periods.map((period, index) => (
          <div key={index}>
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="h-5 w-5 text-[#144726]" />
              <h2 className="text-lg font-bold text-[#2b3445]">
                {period.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Food Orders Card */}
              <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl p-6 text-white shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white/80 text-sm font-medium">
                      Food Orders
                    </p>
                    <h3 className="text-3xl font-bold mt-1">0</h3>
                  </div>
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Utensils className="h-6 w-6" />
                  </div>
                </div>
                <p className="text-xs mt-6 text-white/90 flex items-center">
                  ↑ Live tracking enabled
                </p>
              </div>

              {/* Product Orders Card */}
              <div className="bg-gradient-to-r from-sky-400 to-cyan-400 rounded-xl p-6 text-white shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white/80 text-sm font-medium">
                      Product Orders
                    </p>
                    <h3 className="text-3xl font-bold mt-1">0</h3>
                  </div>
                  <div className="p-2 bg-white/20 rounded-lg">
                    <ShoppingBasket className="h-6 w-6" />
                  </div>
                </div>
                <p className="text-xs mt-6 text-white/90 flex items-center">
                  ↻ Updated just now
                </p>
              </div>

              {/* Combined Total Card */}
              <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl p-6 text-white shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white/80 text-sm font-medium">
                      Combined Total
                    </p>
                    <h3 className="text-3xl font-bold mt-1">0</h3>
                  </div>
                  <div className="p-2 bg-white/20 rounded-lg">
                    <LineChart className="h-6 w-6" />
                  </div>
                </div>
                <button className="text-xs mt-6 text-white flex items-center hover:underline">
                  View detailed analytics {">"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
