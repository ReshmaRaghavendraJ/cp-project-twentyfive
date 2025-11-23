import Navbarss from "./Navbarss";

export default function Home() {
  const features = [
    { id: 1, title: "Data Visualization", desc: "Interactive charts and graphs for population growth trends.", icon: "📊" },
    { id: 2, title: "Urban & Rural Insights", desc: "Analyze population patterns across cities and villages.", icon: "🏙️" },
    { id: 3, title: "Research Reports", desc: "Access detailed analytical reports to plan better strategies.", icon: "📑" },
    { id: 4, title: "User Friendly", desc: "Easy-to-use interface for quick navigation and analysis.", icon: "🖥️" },
  ];

  const gallery = [
    { id: 1, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNSYiym6xRRFY0b2oZVNxMwjaNIK1f-7HhQbz3uGmSOQNO6DUg6_3IVsHUE_W9Z39lNGE&usqp=CAU" },
    { id: 2, img: "https://gumlet.assettype.com/downtoearth%2F2024-09-26%2F5yuyx2na%2FCensus?w=480&auto=format%2Ccompress&fit=max" },
    { id: 3, img: "https://ichef.bbci.co.uk/news/480/cpsprodpb/79f7/live/d8f353f0-41ca-11f0-a07f-59500c0c3fb6.jpg.webp" },
    { id: 4, img: "https://imgv2-1-f.scribdassets.com/img/document/881061216/original/d5daecfb66/1?v=1" },
    { id: 5, img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Hindu_population_pyramid_in_India_%282011%29._04.jpg/330px-Hindu_population_pyramid_in_India_%282011%29._04.jpg" },
    { id: 6, img: "https://www.deccanchronicle.com/h-upload/2024/06/10/1862019-bccommissionexpeditescastecensusprocess.webp" },
  ];    

  return (
    <>
      <Navbarss />

      {/* Hero Section */}
      <div className="bg-gray-600 text-white py-20">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h1 className="text-5xl font-bold mb-4">Population Growth Analysis System</h1>
          <p className="text-lg md:text-xl mb-8">
            Discover insights into urban and rural population trends to make informed decisions.
          </p>
          <button className="bg-white text-blue-800 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition duration-300">
            Explore Now
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-blue-800">Our Features</h2>
          <p className="text-gray-600 mt-2">Powerful tools to analyze and visualize population data effectively.</p>
        </div>

        <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 px-4">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-blue-800">{feature.title}</h3>
              <p className="text-gray-500 mt-2 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto text-center mb-12 px-4">
          <h2 className="text-3xl font-bold text-blue-800">Gallery</h2>
          <p className="text-gray-600 mt-2">Visual snapshots of population trends and insights.</p>
        </div>

        <div className="max-w-6xl mx-auto grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-4">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
            >
              <img src={item.img} alt="Gallery" className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-blue-800 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Start Exploring Population Trends Today!</h2>
        <button className="bg-white text-blue-800 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition duration-300">
          Get Started
        </button>
      </div>
    </>
  );
}
