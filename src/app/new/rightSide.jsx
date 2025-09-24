

export default function Sideoooo() {

  

    

    
  return (
        
      <>
              <div>
          
<div className="mt-3 mb-4">
  <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-2">
    Period Number
  </label>

  <div className="flex items-center gap-2">
    {/* Input */}
    <input
      id="period"
      min={0}
      type="number"
      placeholder="Enter number"
      className="block flex-1 rounded-2xl border border-gray-300 bg-white px-3 py-2 text-gray-800 placeholder-gray-400 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all sm:text-sm"
    />

    {/* Dropdown */}
    <div className="relative w-28">
      <select
        id="currency"
        name="currency"
        aria-label="Currency"
        className="block w-full appearance-none rounded-2xl border border-gray-300 bg-blue-300 px-3 py-2 pr-7 text-sm text-white shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
      >
        <option value="DAYS">Days</option>
        <option value="WEEKS">Weeks</option>
        <option value="MONTHS">Months</option>
        <option value="YEARS">Years</option>
      </select>
      {/* Dropdown Icon */}
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-white"
      >
        <path
          d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z"
          clipRule="evenodd"
          fillRule="evenodd"
        />
      </svg>
    </div>
  </div>
</div>

        </div>

      

      </>

  )
}
