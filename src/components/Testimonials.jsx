import SectionTitle from "./SectionTitle";

const testimonials = [
  {
    name: "John Miller",
    role: "Cycling Enthusiast",
    image: "/User1.jpg",
    text: "Bike Zone exceeded my expectations! The bike I purchased is smooth, reliable, and perfect for my weekend rides. Highly recommended for anyone passionate about cycling.",
  },
  {
    name: "Asma Bano",
    role: "Mother & Happy Customer",
    image: "/User2.jpg",
    text: "I bought a bike for my son from Bike Zone and he absolutely loves it! The staff helped me choose the right size and style. It’s safe, sturdy, and stylish—thank you for making my son’s birthday special!",
  },
  {
    name: "Harpreet Singh",
    role: "Sikh Rider",
    image: "/User3.jpg",
    text: "As a Sikh and a bike lover, I appreciate the variety and quality at Bike Zone. My new bike is comfortable for long rides and the service was excellent. Waheguru ji ka Khalsa, Waheguru ji ki Fateh!",
  },
];

const Testimonials = () => {
  return (
    <div className=" py-10">
      <SectionTitle title="Testimonials" subtitle="What our customers say" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center"
          >
            <img
              src={t.image}
              alt={t.name}
              className="w-40 h-40 rounded-full mb-4 object-cover border-4 border-primary"
            />
            <h3 className="text-lg font-bold">{t.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{t.role}</p>
            <p className="text-gray-700 italic">"{t.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
