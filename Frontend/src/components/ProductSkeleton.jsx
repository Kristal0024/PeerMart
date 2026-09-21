import React from "react";

const ProductSkeleton = () => {

  // dummy array 
  const skeleton=Array.from({length:10})
  return (
    <div>
      {/* main div */}
      <div className="w-full min-h-80  px-2 sm:px-5 md:px-10 lg:px-20 py-10 bg-[#01060D]">
        {/* grids */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-5 h-full">
          {skeleton.map((_,index) => {
            return (
              // card
              <div
                key={index}
                className="h-fit w-full rounded-2xl flex flex-col overflow-hidden bg-[#0D151E] animate-pulse"
              >
                {/* image skeleton */}
                <div className="h-45 w-full overflow-hidden rounded-t-2xl bg-gray-700"></div>
                {/* texts content placeholders */}
                  <div className="flex flex-col p-3 gap-1">
                    <p className="h-4 w-3/4 bg-gray-700 rounded"></p>
                    <p className="h-4 w-1/3 bg-gray-700 rounded"></p>
                    <p className="h-4 w-1/2 bg-gray-700 rounded"></p>
                  </div>
                </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
