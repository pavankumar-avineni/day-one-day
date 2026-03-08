function Navbar() {

  return (

    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h2 className="text-xl font-semibold">
        Fitness Dashboard
      </h2>

      <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
        Logout
      </button>

    </div>

  )

}

export default Navbar