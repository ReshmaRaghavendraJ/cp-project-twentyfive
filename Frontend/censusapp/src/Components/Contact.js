import Navbarss from "./Navbarss";

export default function Contact() {
  const contacts = [
    { id: 1, type: "Email", value: "info@populationanalysis.com", icon: "✉️" },
    { id: 2, type: "Phone", value: "+91 9876543210", icon: "📞" },
    { id: 3, type: "Address", value: "123 Main Street, Mysore, India", icon: "📍" },
    { id: 4, type: "Support", value: "support@populationanalysis.com", icon: "💬" },
  ];

  return (
    <>
      <Navbarss />
      <div className="bg-gray-100 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-800">Contact Us</h1>
          <p className="text-gray-600 mt-2 max-w-xl mx-auto">
            Reach out to us through any of the following ways. We're always ready to assist you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
          {contacts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg p-6 shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h2 className="text-xl font-semibold text-blue-800">{item.type}</h2>
              <p className="text-gray-500 mt-2 text-sm">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
