export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">Our Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Service 1 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-16 h-16 bg-pink-200 rounded-full mb-4 flex items-center justify-center">
              <span className="text-2xl">💅</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Nail Art & Care</h2>
            <p className="text-gray-600 mb-4">
              Professional nail treatments and stunning designs to make your hands look fabulous.
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• Gel manicures and pedicures</li>
              <li>• Custom nail art designs</li>
              <li>• Nail strengthening treatments</li>
            </ul>
          </div>
          {/* Service 2 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-16 h-16 bg-purple-200 rounded-full mb-4 flex items-center justify-center">
              <span className="text-2xl">🎨</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Makeup Application</h2>
            <p className="text-gray-600 mb-4">
              Expert makeup services for any occasion, from natural looks to glamorous transformations.
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• Bridal makeup</li>
              <li>• Special event makeup</li>
              <li>• Makeup lessons</li>
            </ul>
          </div>
          {/* Service 3 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-16 h-16 bg-green-200 rounded-full mb-4 flex items-center justify-center">
              <span className="text-2xl">🌿</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Facial Treatments</h2>
            <p className="text-gray-600 mb-4">
              Rejuvenate your skin with our range of facial treatments using premium products.
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• Hydrating facials</li>
              <li>• Anti-aging treatments</li>
              <li>• Acne treatment facials</li>
            </ul>
          </div>
          {/* Service 4 */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="w-16 h-16 bg-yellow-200 rounded-full mb-4 flex items-center justify-center">
              <span className="text-2xl">💇</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Hair Styling</h2>
            <p className="text-gray-600 mb-4">
              Complete hair care services to keep your locks healthy and stylish.
            </p>
            <ul className="text-gray-600 space-y-2">
              <li>• Haircuts and styling</li>
              <li>• Hair coloring</li>
              <li>• Hair treatments</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
