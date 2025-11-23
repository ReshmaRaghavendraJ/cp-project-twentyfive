import Navbarss from "./Navbarss";

export default function About() {
  return (
    <>
      <Navbarss />

      {/* Main Container */}
      <div className="min-h-screen bg-gray-100 px-6 py-12">
        
        {/* Heading Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-3">
            About Us
          </h1>
          <p className="text-gray-700 max-w-2xl mx-auto text-lg">
            We analyze population trends and present insights using clean visuals,
            accurate data, and user-friendly tools.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          
          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://images.indianexpress.com/2025/06/Census.jpg?w=414"
              alt="Growth"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Population Growth</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Visual representation of population trends over the years.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_pesvYdfgRYqI-dXvAEeob7KE8LH3FydQMA&s"
              alt="City"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Urban Expansion</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Insights about urbanization and city population density.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://im.rediff.com/news/2023/jan/30census.jpg"
              alt="Data"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Data Insights</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Clean data analysis and visual patterns for better decisions.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"
              alt="Charts"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Statistical Charts</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Bar charts, graphs, and pie charts showcasing statistics.
              </p>
            </div>
          </div>

          {/* Card 5 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d"
              alt="Tech"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Advanced Tools</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Tech-powered analysis system with latest tools.
              </p>
            </div>
          </div>

          {/* Card 6 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.03] transition-all">
            <img
              src="https://chintan.indiafoundation.in/wp-content/uploads/2021/08/picture-for-todays-article.png"
              alt="Team"
              className="h-44 w-full object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-xl text-blue-800">Our Team</h2>
              <p className="text-gray-600 mt-2 text-sm">
                Passionate team working behind the analysis system.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
