import {useState} from 'react';
import {RevealOnScroll} from '../RevealOnScroll';
import emailjs from 'emailjs-com';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  }); 

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      import.meta.env.VITE_SERVICE_ID,
      import.meta.env.VITE_TEMPLATE_ID, 
      e.target, 
      import.meta.env.VITE_PUBLIC_KEY)
    .then((product) => {
      alert("Message Sent");
      setFormData({name: "", email: "", message: ""});
    }).catch(() => {
      alert("Oops! Something went wrong. Please try again.")
    })
  } 

  return (
    <section
      id="section"
      className="min-h-screen flex justify-center items-center py-20"
    >
      <RevealOnScroll>
      <div className="w-150 px-4">
        <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text
        text-transparent text-center">
          Get In Touch
        </h3>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative">
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Name..."
              value={formData.name}
              className="w-full text-gray-300 bg-white/5 border border-white/10 rounded p-3 text-sm
              transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="example@gmail.com"
              value={formData.email}
              className="w-full text-gray-300 bg-white/5 border border-white/10 rounded p-3 text-sm
              transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="relative">
            <textarea
              id="message"
              name="message"
              required
              placeholder="Your message..."
              rows={5}
              value={formData.message}
              className="w-full text-gray-300 bg-white/5 border border-white/10 rounded p-3 text-sm
              transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            />
          </div>

          <div className="">
            <button
              type="submit"
              className="w-full bg-blue-500 py-3 rounded text-sm font-medium cursor-pointer transition
              hover:-translate-y-1"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
      </RevealOnScroll>
    </section>
  )
}

export default Contact
