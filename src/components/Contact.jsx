import React, { useState } from 'react';
import { useToast } from '@chakra-ui/react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: 'Message sent!',
        description: 'Thank you for your message. I will get back to you soon.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 bg-gradient-accent bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl mb-4 text-text-primary">Let's work together!</h3>
            <p className="text-text-secondary leading-relaxed mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <div className="space-y-6">
              {[
                { icon: 'fas fa-envelope', text: 'unishunish143@gmail.com' },
                { icon: 'fas fa-phone', text: '+91 8608911084' },
                { icon: 'fas fa-map-marker-alt', text: 'Chennai, India' },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 text-text-secondary">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-secondary text-primary text-xl">
                    <i className={item.icon}></i>
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label htmlFor="name" className="block mb-2 text-text-primary font-medium">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-dark-secondary border rounded-lg text-text-primary text-base font-sans transition-all duration-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                  errors.name ? 'border-red-500' : 'border-border-color'
                }`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <span id="name-error" className="block text-red-500 text-sm mt-2" role="alert">
                  ⚠ {errors.name}
                </span>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-text-primary font-medium">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-dark-secondary border rounded-lg text-text-primary text-base font-sans transition-all duration-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                  errors.email ? 'border-red-500' : 'border-border-color'
                }`}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <span id="email-error" className="block text-red-500 text-sm mt-2" role="alert">
                  ⚠ {errors.email}
                </span>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block mb-2 text-text-primary font-medium">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-dark-secondary border rounded-lg text-text-primary text-base font-sans transition-all duration-300 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                  errors.subject ? 'border-red-500' : 'border-border-color'
                }`}
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <span id="subject-error" className="block text-red-500 text-sm mt-2" role="alert">
                  ⚠ {errors.subject}
                </span>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-text-primary font-medium">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-dark-secondary border rounded-lg text-text-primary text-base font-sans transition-all duration-300 resize-y min-h-[120px] focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                  errors.message ? 'border-red-500' : 'border-border-color'
                }`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <span id="message-error" className="block text-red-500 text-sm mt-2" role="alert">
                  ⚠ {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3 rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 bg-gradient-primary text-white flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Sending...
                </>
              ) : (
                <>
                  <i className="fas fa-paper-plane"></i> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
