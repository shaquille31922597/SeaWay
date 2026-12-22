const App=()=> {
  return (
    <main className="bg-[#FAFAFA] overscroll-y-auto">
    <nav className="w-screen h-2 md:h-4 lg:h-6 content-center">
      <h1 className="font-bold text-sm md:text-lg lg:text-sm text-left ml-2 md:ml-4 lg:ml-2 mt-2">SEAWAY</h1>
    </nav>
    <header className="flex flex-nowrap flex gap-2 md:gap-5 justify-between mx-auto sm:mr-0 lg:mx-5 mt-10 sm:mt-15 md:mt-20">
      <div className=" w-60 shrink-[3] sm:w-90 md:w-120 lg:w-150 ml-2 md:ml-5 lg:ml-2 mt-10 sm:mt-15">
      <h1 className="font-bold text-4xl md:text-6xl lg:text-7xl text-left">SeaWay</h1>
      <h1 className="font-bold text-4xl mr-50 sm:mr-0 md:text-6xl lg:text-7xl sm:text-wrap text-left">Cargo Shipping Ltd</h1>
      <span className="flex flex-nowrap">
      <p className="font-bold ml-0 mr-50 sm:mr-0 text-xs sm:text-sm md:text-md mt-2 sm:mt-6 text-wrap md:text-nowrap text-left">
        Moving Across the World, Trusted by Millions Worldwide.</p>
        </span>
      <p className="font-bold text-xs sm:text-sm md:text-md mt-2 sm:mt-2">SeaWay, The Sea is Ours.</p>
      <span className="w-30 mt-0 sm:mt-15 md:mt-10">
      <button className="bg-blue-600 mt-8 sm:mt-15 md:mt-10 mr-3 rounded-3xl text-nowrap text-xs sm:text-sm lg:text-md font-bold py-1 px-6 sm:px-8 text-white">Book now</button>
      <button className="bg-gray-200 rounded-3xl text-nowrap text-xs sm:text-sm lg:text-md font-bold py-1 px-6 sm:px-8">Contact us</button>
      </span>
      <div className="flex flex-wrap mr-10 sm:mr-10 sm:mx-0 mt-5 sm:mt-13 md:mt-15 lg:mt-25 align-start sm:align-center gap-3 sm:gap-2">
        <div className="content-center">
          <h1 className="font-bold place-self-center text-md sm:text-lg md:text-2xl">1892</h1>
          <p className="font-bold text-nowrap place-self-content text-xs sm:text-sm md:text-md">Year Founded</p>
        </div>
        <div>
          <h1 className="font-bold place-self-center text-md sm:text-lg md:text-2xl">5m+</h1>
          <p className="font-bold text-nowrap place-self-center text-xs sm:text-sm md:text-md">Trusted Clients</p>
        </div>
        <div clasName="">
          <h1 className="font-bold place-self-center text-md sm:text-lg md:text-2xl">73</h1>
          <p className="text-nowrap font-bold place-self-center text-xs sm:text-sm md:text-md">Cargo Ships</p>
        </div>
        <div>
          <h1 className="font-bold place-self-center text-md sm:text-lg md:text-2xl">600m+</h1>
          <p className="font-bold text-nowrap place-self-center text-xs sm:text-sm md:text-md">Cargo Shipped</p>
        </div>
      </div>
      </div>
      <div className="w-auto  mr-5 sm:mr-10 md:mr-10 lg:mr-10">
        <div className="bg-gray-300 shrink-[10] place-self-center mt-6 sm:mt-0 rounded-4xl w-60 h-100 sm:w-70 h-100 sm:h-120 md:w-90 lg:w-100 md:h-140"></div>
        <div className="bg-gray-400 -translate-y-60 sm:-translate-y-80 md:-translate-y-90 lg:-translate-y-100 translate-x-35 sm:translate-x-48 
        md:translate-x-65 lg:translate-x-70 rounded-3xl w-30 md:w-35 lg:w-40 h-20 sm:h-20 md:h-20 lg:h-20"></div>
      </div>
    </header>
      <section className="bg-[#FAFAFA]">
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-center mt-6 md:mt-15">SeaWay</h1>
        <p className="text-center text-sm sm:text-sm md:text-md font-bold text-lg sm:mt-1 md:mt-2">The Sea is Ours.</p>
        <p className="text-center font-bold text-sm md:text-md mx-10 sm:mx-15 md:mx-30 lg:mx-40 mt-5 mb-5">Seaway Cargo Shipping Ltd was founded 
          and established in the year 1889, moving entrusted goods from continents to continents. Seaway has been here,
          holding memories and good sayings from our trusted clients. From handling full container storage, 
          to delivering oversized machineries, SeaWay offers amazing services to their trusted clients and their new clients,
          our services includes:</p>
      </section>
      <section className="bg-[#FAFAFA]">
        <div className="flex flex-wrap gap-1 md:mb-20 lg:mb-40 md:mx-2 lg:mx-5 justify-center">
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Shipping Internationally</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Shared or Full Containers</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">High Maintainence of Goods</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Warehousing</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Accountability</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Availability</div>
          </div>
          <div>
            <div className="bg-gray-400 w-60 sm:w-75 md:w-80 h-48 sm:h-55 md:h-60 rounded-4xl"></div>
            <div className="font-bold place-self-center text-xs sm:text-sm lg:text-md">Trust and Safe Delivery</div>
          </div>
        </div>
      </section>
      <section>
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-center mt-10">Why Choose SeaWay</h1>
        <p className="text-center sm:text-justify font-bold mb-5 sm:text-sm md:text-md mx-10 sm:mx-15 md:mx-30 lg:mx-70 mt-5">We own the Sea. You name it, we move it, We are SeaWay,
          We put our customer's trust ahead, giving our customers reassured reliability and smooth delivery. We are trusted
          by 5m+ customers worldwide, delivering and standing out for customers. You Can Become One Two</p>
        <div className="flex flex-nowrap justify-center md:mb-20 lg:mb-30 gap-5">
          <button className="bg-blue-600 text-white text-center font-bold text-sm lg:text-md rounded-3xl py-1 px-4">Become a Customer</button>
          <a href="" className="py-1 px-8 sm:px-10 font-bold text-center text-sm lg:text-md rounded-3xl bg-[#E5E5E5]">Call us</a>
        </div>
      </section>
      <section>
        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-center mt-10 sm:mt-10 lg:mt-15">We Are SeaWay,</h1>
        <p className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-center mb-5 sm:mb-10">You Name It, We Move It.</p>
      </section>
    <footer className="bg-black overscroll-y-auto">
      <h3 className="font-bold text-md sm:text-lg text-[#FAFAFA] ml-2 sm:ml-5 pt-4 text-left">SeaWay</h3>
      <p className="font-bold text-sm sm:text-sm md:text-md text-[#FAFAFA] ml-2 sm:ml-5 text-left">The Sea is Ours.</p>
      <div className="flex flex-nowrap h-auto w-srceen mt-5 mb-10 justify-between gap-3 sm:gap-15 md:gap-17 lg:gap-20">
        <div className="ml-2 sm:ml-5">
          <h1 className="text-[#FAFAFA] font-bold text-sm sm:text-md lg:text-lg">Our Services</h1>
          <ul>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md">Shipping FCL</li> 
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md">Shipping LCL</li>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md">High Maintainance of goods</li>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md">Warehousing</li>
          </ul>
        </div>
        <div>
          <h1 className="text-[#FAFAFA] font-bold sm:text-md md:text-lg">Address:</h1>
          <ul>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md"></li>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md"></li>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md"></li>
            <li className="text-[#FAFAFA] font-semibold text-xs sm:text-sm md:text-md"></li>
          </ul>
        </div>
        <div className="flex flex-nowrap mt-4 gap-1 sm:gap-2 md:gap-3 align-center mr-2 sm:mr-7">
          <div className="bg-gray-200 w-12 sm:w-15 h-12 sm:h-15 rounded-4xl"></div>
          <div className="bg-gray-200 w-12 sm:w-15 h-12 sm:h-15 rounded-4xl"></div>
          <div className="bg-gray-200 w-12 sm:w-15 h-12 sm:h-15 rounded-4xl"></div>
          <div className="bg-gray-200 w-12 sm:w-15 h-12 sm:h-15 rounded-4xl"></div>
        </div>
      </div>
      <p className="text-center text-[#FAFAFA] font-bold sm:text-md lg:text-lg pb-5 mt-5">All Rights Reserved 2026.</p>
    </footer>
    </main>
  )
}
export default App;