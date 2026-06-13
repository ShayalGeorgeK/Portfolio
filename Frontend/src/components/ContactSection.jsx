import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkedAlt, FaPaperPlane, FaPhone } from "react-icons/fa";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

const ContactSection = () => {

  const serviceId = import.meta.env.VITE_EMAIL_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAIL_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      serviceId,
      templateId,
      form.current,
      publicKey
    )
    .then(() => {
      alert("Message sent successfully!");
      form.current.reset();
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to send message");
    });
  };


  const contactInfo = [
    {
      id: 1,
      icon: FaEnvelope,
      title: "Email",
      value: "shayalgeorge@gmail.com",
      link: "mailto:shayalgeorge@gmail.com",
    },
    {
      id: 2,
      icon: FaLinkedin,
      title: "Linkedin",
      value: "Linkedin.com",
      link: "https://www.linkedin.com/in/shayal-george-5b9464238/",
    },
    {
      id: 3,
      icon: FaGithub,
      title: "Github",
      value: "Github.com",
      link: "https://github.com/ShayalGeorgeK/",
    },
    {
      id: 4,
      icon: FaPhone,
      title: "Phone",
      value: "+91 95269 71751",
      link: "tel:+919526971751",
    },
    {
      id: 5,
      icon: FaMapMarkedAlt,
      title: "Location",
      value: "Ernakulam, Kerala",
      link: null,
    },
  ];

  return (
    <section className="py-28 bg-gray-900" id="contact">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-2">Let's Connect.</h2>
          <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Looking for opportunities to start my journey as a developer and grow through real-world
              experiences. Let's connect and build something meaningful together!
            </p>
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.id} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-sm">{info.title}</h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-400 text-sm hover:text-primary transition-colors"
                          target={info.title === "Location" ? "_self" : "_blank"}
                          rel={info.title === "Location" ? "" : "noopener noreferrer"}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-400 text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* contact form */}
          <div className="bg-gray-800 rounded-lg p-6">
            <form ref={form} onSubmit={sendEmail}>
              <div className="mb-4">
                <label htmlFor="name" className="text-white block mb-2 text-sm font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="user_name"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="text-white block mb-2 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="user_email"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="text-white block mb-2 text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="user_message"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your Message..."
                  rows={4}
                  required
                />
              </div>
              <button
                type="Submit"
                className="w-full px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-primary/80 cursor-pointer"
              > <FaPaperPlane size={16} className="inline-block mr-2" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
