import React from "react";
import { FaEnvelope, FaPhone, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const contacts = [
    {
      id: 1,
      cicon: FaEnvelope,
      title: "Email",
      cvalue: "matheeshasenadeerams@gmail.com",
      clink: "mailto:matheeshasenadeerams@gmail.com",
    },
    {
      id: 2,
      cicon: FaPhone,
      title: "Phone",
      cvalue: "+94 76 020 6677",
      clink: "tel:+94760206677",
    },
    {
      id: 3,
      cicon: FaLinkedin,
      title: "LinkedIn",
      cvalue: "matheeshasen",
      clink: "#",
    },
  ];

  return (
    <section className="py-20 bg-gray-900" id="contact">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-2"
            data-aos="fade-down"
          >
            Let's Connect.
          </h2>
          <div
            className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"
            data-aos="zoom-in"
          ></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="">
            <p className="text-gray-400 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eveniet
              ducimus, asperiores magni culpa ab non impedit expedita architecto
              praesentium modi, quo odit, excepturi ipsam in debitis aut
              officiis nulla. Temporibus?
            </p>
            <div className="space-y-6">
              {contacts.map((cont) => {
                const ContIcon = cont.cicon;
                return (
                  <div key={cont.id} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <ContIcon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">
                        {cont.title}
                      </h4>
                      {cont.clink ? (
                        <a
                          href={cont.clink}
                          className="text-gray-400 text-sm hover:text-primary transition-colors"
                          target={
                            cont.title === "Location" ? "_self" : "_blank"
                          }
                          rel={
                            cont.title === "Location"
                              ? ""
                              : "noopener noreferrer"
                          }
                        >
                          {cont.cvalue}
                        </a>
                      ) : (
                        <p className="text-gray-400">{cont.cvalue}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact from */}
          <div className="bg-gray-800 rounded-lg p-6">
            <form action="">
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="text-white block mb-2 text-sm font-medium"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="text-white block mb-2 text-sm font-medium"
                >
                  Message
                </label>
                <textarea
                  id="email"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your Message..."
                  rows={4}
                  required
                />
              </div>
              <button type="submit"
                className="w-full px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary/80">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
