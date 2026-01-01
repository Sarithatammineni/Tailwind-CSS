<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {[...Array(6)].map((_, i) => (
    <div key={i} className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold">Card {i + 1}</h3>
      <p className="text-gray-600">Responsive grid card</p>
    </div>
  ))}
</div>
