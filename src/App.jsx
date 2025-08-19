import { useState } from "react";
import FormSection from "./components/FormSection";
import ResultsSection from "./components/ResultsSection";
import FeaturesSection from "./components/FeaturesSection";
import { useDogApi } from "./hook/useDogApi";

const App = () => {
  const [loading, error, generateDogNames] = useDogApi();

  const [formData, setFormData] = useState({
    gender: "",
    theme: "",
    breed: "",
    startingLetter: "",
    temperament: "",
  });

  const [generatedNames, setGeneratedNames] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const getDogNames = async () => {
    const prompt = `Generate exactly 10 unique dog names with these characteristics:
- Gender: ${formData.gender || "any"}
- Theme: ${formData.theme || "any"}
- Breed: ${formData.breed || "any breed"}
- Starting letter: ${formData.startingLetter || "any letter"}
- Temperament: ${formData.temperament || "any temperament"}

IMPORTANT INSTRUCTIONS:
1. Generate exactly 10 names, no more, no less
2. Make names creative but pronounceable
3. If a starting letter is specified, all names must begin with that letter
4. Align names with the specified theme when provided
5. Consider gender appropriateness
6. Match temperament characteristics in name style (e.g., playful names for playful dogs)
7. Return ONLY a numbered list of names without any additional text
8. Ensure names work well with the specified breed when provided

Generated names:`;

    const dogData = await generateDogNames(prompt);

    if (dogData && dogData.length > 0) {
      const namesWithData = dogData?.map((name) => ({
        name,
        gender: formData.gender,
        theme: formData.theme,
        breed: formData.breed,
        startingLetter: formData.startingLetter,
        temperament: formData.temperament,
      }));

      setGeneratedNames(namesWithData);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getDogNames();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorative elements with dog images */}
      <div className="absolute top-20 right-10 w-40 h-40 opacity-20">
        <img
          src="https://cdn-icons-png.flaticon.com/512/194/194279.png"
          alt="Dog silhouette"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="absolute bottom-10 left-10 w-32 h-32 opacity-20">
        <img
          src="https://cdn-icons-png.flaticon.com/512/194/194279.png"
          alt="Dog silhouette"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
                alt="Dog paw"
                className="w-16 h-16 text-indigo-600"
              />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            <span className="block py-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Dog Name Generator
            </span>
          </h1>
          <p className="mt-5 text-xl text-gray-600">
            Find the perfect name for your furry friend with our AI-powered name
            generator
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form Container */}
          <FormSection
            formData={formData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isGenerating={loading}
          />

          {/* Results Container */}
          <ResultsSection
            generatedNames={generatedNames}
            isGenerating={loading}
          />
        </div>

        {/* Feature Preview */}
        <FeaturesSection />

        {/* Footer */}
        <div className="mt-16 text-center text-gray-500">
          <p>Find the perfect name for your new best friend</p>
        </div>
      </div>
    </div>
  );
};

export default App;
