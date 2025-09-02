import { ShoppingBag, Star, Tag, Truck } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Truck className="w-8 h-8 text-amber-600" />,
      title: "Free Shipping",
      description: "On orders over $50",
    },
    {
      icon: <ShoppingBag className="w-8 h-8 text-amber-600" />,
      title: "Easy Returns",
      description: "30-day return policy",
    },
    {
      icon: <Star className="w-8 h-8 text-amber-600" />,
      title: "Quality Products",
      description: "Curated selection",
    },
    {
      icon: <Tag className="w-8 h-8 text-amber-600" />,
      title: "Best Prices",
      description: "Competitive pricing",
    },
  ];
  return (
    <div className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="bg-amber-100 p-3 rounded-full mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
