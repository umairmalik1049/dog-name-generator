const FormSection = ({
  formData,
  handleChange,
  handleSubmit,
  isGenerating,
}) => {
  return (
    <div className="w-full lg:w-2/5">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 rounded-full bg-indigo-200 opacity-50"></div>
        <div className="absolute bottom-0 left-0 -mb-6 -ml-6 w-24 h-24 rounded-full bg-purple-200 opacity-50"></div>

        {/* Dog image in form header */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white text-center">
          <div className="flex justify-center mb-2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/620/620851.png"
              alt="Dog with heart"
              className="w-12 h-12"
            />
          </div>
          <h2 className="text-xl font-bold">Tell us about your dog</h2>
        </div>

        <div className="px-6 py-8 sm:p-10 relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Gender Field */}
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-2">
                Gender
              </label>
              <div className="flex space-x-4">
                {["male", "female"].map((gender) => (
                  <div key={gender} className="flex items-center">
                    <input
                      id={`gender-${gender}`}
                      name="gender"
                      type="radio"
                      value={gender}
                      checked={formData.gender === gender}
                      onChange={handleChange}
                      className="h-5 w-5 text-indigo-600 border-gray-300 focus:ring-indigo-500 hidden"
                    />
                    <label
                      htmlFor={`gender-${gender}`}
                      className={`px-4 py-2 rounded-lg border cursor-pointer transition-all duration-200 flex items-center ${
                        formData.gender === gender
                          ? "bg-indigo-100 border-indigo-500 text-indigo-700"
                          : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="mr-2">
                        {gender === "male" ? "♂" : "♀"}
                      </span>
                      <span className="capitalize">{gender}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Theme Field */}
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-2">
                Name Theme
              </label>
              <div className="relative">
                <select
                  name="theme"
                  value={formData.theme}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg border appearance-none bg-white"
                >
                  <option value="">Select a theme</option>
                  {[
                    "popular",
                    "unique",
                    "pop culture",
                    "mythology",
                    "historical",
                  ].map((theme) => (
                    <option key={theme} value={theme} className="capitalize">
                      {theme}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 pt-1 text-gray-700">
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Breed Field */}
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-2">
                Breed
              </label>
              <div className="mt-1 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/194/194279.png"
                    alt="Dog icon"
                    className="h-5 w-5 text-gray-400"
                  />
                </div>
                <input
                  type="text"
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  placeholder="e.g., Golden Retriever, German Shepherd"
                  className="block w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Starting Letter Field */}
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-2">
                Starting Letter
              </label>
              <div className="relative">
                <select
                  name="startingLetter"
                  value={formData.startingLetter}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg border appearance-none bg-white"
                >
                  <option value="">Any letter</option>
                  {Array.from(Array(26)).map((_, i) => {
                    const letter = String.fromCharCode(65 + i);
                    return (
                      <option key={letter} value={letter}>
                        {letter}
                      </option>
                    );
                  })}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 pt-1 text-gray-700">
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Temperament Field */}
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-2">
                Temperament
              </label>
              <div className="relative">
                <select
                  name="temperament"
                  value={formData.temperament}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg border appearance-none bg-white"
                >
                  <option value="">Any temperament</option>
                  {["playful", "loyal", "protective", "calm", "energetic"].map(
                    (temperament) => (
                      <option
                        key={temperament}
                        value={temperament}
                        className="capitalize"
                      >
                        {temperament}
                      </option>
                    )
                  )}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 pt-1 text-gray-700">
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-75"
              >
                {isGenerating ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>Generate Dog Name</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormSection;
