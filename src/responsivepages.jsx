function App() {
  return (
    <div className="space-y-12">

      {/* Navbar */}
      <nav className="flex flex-col md:flex-row gap-4 bg-gray-800 text-white p-4">
        <a href="#">Home</a>
        <a href="#">Features</a>
        <a href="#">Contact</a>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-6 p-6">
        <h2 className="text-xl md:text-3xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
          Tailwind Mini Project
        </h2>
        <img
          src="https://via.placeholder.com/300"
          className="rounded shadow-lg hover:scale-105 transition"
        />
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {[1, 2, 3].map((n) => (
          <div key={n} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Feature {n}</h3>
            <p className="text-gray-600">Feature description</p>
          </div>
        ))}
      </section>

      {/* Table */}
      <section className="p-6">
        <table className="w-full border">
          <tbody>
            {[1, 2, 3, 4].map((n, i) => (
              <tr key={i} className="even:bg-gray-100 hover:bg-gray-200">
                <td className="border p-2">Row {n}</td>
                <td className="border p-2">Data</td>
                <td className="border p-2">Info</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Contact Form */}
      <section className="p-6">
        <form className="space-y-4 max-w-sm">
          <input className="w-full border rounded px-3 py-2" placeholder="Name" />
          <input className="w-full border rounded px-3 py-2" placeholder="Email" />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Submit
          </button>
        </form>
      </section>

    </div>
  );
}

export default App;
