const FeaturesSection = () => {
  const features = [
    {
      icon: "🐕",
      title: "Personalized Names",
      description:
        "Get names tailored to your dog's breed, gender, and personality.",
      image: "https://cdn-icons-png.flaticon.com/512/194/194279.png",
    },
    {
      icon: "🎨",
      title: "Creative Themes",
      description:
        "Choose from various themes to find a name that matches your style.",
      image: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
    },
    {
      icon: "⚡",
      title: "Instant Results",
      description:
        "Generate perfect name suggestions in seconds with our smart algorithm.",
      image: "https://cdn-icons-png.flaticon.com/512/194/194279.png",
    },
  ];

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
        Why Choose Our Name Generator?
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:border-indigo-100 transition-all duration-200 relative overflow-hidden group"
          >
            <div className="absolute -bottom-8 -right-8 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
              <img
                src={feature.image}
                alt="Feature icon"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-indigo-600 text-3xl mb-4">{feature.icon}</div>
            <h3 className="font-semibold text-lg mb-2 text-gray-900">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesSection;
