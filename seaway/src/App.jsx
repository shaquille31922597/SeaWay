const App=()=> {
  return (
    <main className="bg-[#F5F5F5] w-screen h-screen">
    <nav className="w-screen h-6 content-center">
      <h1 className="font-bold text-sm text-left ml-2 mt-2">SEAWAY</h1>
    </nav>
    <header className="flex flex-nowrap justify-between mt-15">
      <div className="ml-15 mt-15">
      <h1 className="font-bold text-7xl text-left">SEAWAY</h1>
      <h1 className="font-bold text-7xl text-left">Cargo Shipping Ltd</h1>
      <p className="font-bold text-md mt-6 text-left">Moving Across the World, Trusted by Millions Worldwide.</p>
      <p className="font-bold text-md mt-2">SeaWay, The Sea is Ours.</p>
      <div className="flex flex-nowrap gap-15 mt-15">
      <button className="bg-black rounded-3xl font-bold py-1 px-8 text-white">Book</button>
      <button className="bg-gray-200 rounded-3xl font-bold py-1 px-8">Contact us</button>
      </div>
      <div className="flex flex-nowrap mt-15 gap-4">
        <div className="">
          <h1 className="font-bold place-self-center text-xl">32</h1>
          <p className="font-bold place-self-centertext-md">Cargo Ships</p>
        </div>
        <div>
          <h1 className="font-bold place-self-center text-xl">5m+</h1>
          <p className="font-bold text-md">Trusted Clients</p>
        </div>
        <div>
          <h1 className="font-bold place-self-center text-xl">1889</h1>
          <p className="font-bold text-md">Year founded</p>
        </div>
        <div>
          <h1 className="font-bold place-self-center text-xl">600m+</h1>
          <p className="font-bold text-md">Cargo Shipped</p>
        </div>
      </div>
      </div>
      <div className="mr-10">
        <div className="bg-gray-200 rounded-4xl w-100 h-140 mr-15"></div>
        <div className="bg-gray-400 -translate-y-100 translate-x-80 rounded-3xl w-40 h-20"></div>
      </div>
    </header>
      <section></section>
      <section></section>
    <footer></footer>
    </main>
  )
}
export default App;