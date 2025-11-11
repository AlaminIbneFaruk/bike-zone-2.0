import React from "react";


export default function ContactPage() {
  return (
    <div className="relative w-full overflow-hidden py-12">
      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
          {/* Contact Info Card */}
          <div className="card backdrop-blur-md card-border p-6">
            <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-white mb-6">
              Have a question? Reach out to us and we’ll get back to you as soon
              as possible.
            </p>
            <div className="flex flex-col space-y-4 text-white">
              <div>
                <h3 className="font-semibold">Email:</h3>
                <p>support@bikezone.com</p>
              </div>
              <div>
                <h3 className="font-semibold">Phone:</h3>
                <p>+1 234 567 890</p>
              </div>
              <div>
                <h3 className="font-semibold">Address:</h3>
                <p>123 Bike Lane, Cycle City, USA</p>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="card glass p-6 delay-150">
            <h2 className="text-3xl font-bold text-white mb-4">
              Send a Message
            </h2>
            <form className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="input input-bordered w-full text-black bg-white/70"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="input input-bordered w-full text-black bg-white/70"
              />
              <input
                type="text"
                placeholder="Subject"
                className="input input-bordered w-full text-black bg-white/70"
              />
              <textarea
                placeholder="Message"
                className="textarea textarea-bordered w-full text-black bg-white/70"
              ></textarea>
              <button className="btn btn-primary mt-2 animate-bounce">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
