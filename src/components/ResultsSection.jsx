const ResultsSection = ({ generatedNames, isGenerating }) => {
  return (
    <div className="w-full lg:w-3/5">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden p-6 h-full">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            Suggested Dog Names
          </h2>
          {generatedNames.length > 0 && (
            <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
              {generatedNames.length} results
            </span>
          )}
        </div>

        {isGenerating ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-center">
              <svg
                className="animate-spin h-12 w-12 text-indigo-600 mx-auto"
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
              <p className="mt-4 text-gray-600">
                Finding the perfect names for your dog...
              </p>
            </div>
          </div>
        ) : generatedNames.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedNames.map((dog, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-indigo-100 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-2xl">
                      {dog.gender === "male" ? "🐕" : "🐩"}
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-xl font-bold text-indigo-800">
                      {dog.name}
                    </h3>
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium mr-1">Breed:</span>{" "}
                        {dog.breed.length == 0 ? "Not Selected" : dog.breed}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium mr-1">Temperament:</span>
                        <span className="capitalize">
                          {dog.temperament.length == 0
                            ? "Not Selected"
                            : dog.temperament}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="font-medium mr-1">Theme:</span>
                        <span className="capitalize">
                          {dog.theme.length == 0 ? "Not Selected" : dog.theme}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-800">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/102/102279.png"
                      alt="Save icon"
                      className="w-5 h-5"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto w-48 h-48 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-6">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4560/4560404.png"
                alt="Dog search"
                className="w-32 h-32"
              />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              No names generated yet
            </h3>
            <p className="text-gray-600">
              Fill out the form and click "Generate Dog Name" to find perfect
              names for your dog!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsSection;
