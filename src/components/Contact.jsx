import React, { useEffect, useRef, useState } from "react";
import { Headphones, Leaf, Mail, MapPin, Pencil, Phone, Send, Tag, User, Clock, Package, RefreshCcw, MessageCircle } from "lucide-react";
import { submitSupport } from "../api";

const ImageWithLoader = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <div className={`image-placeholder ${className}`} />}
      <img
        src={src}
        alt={alt}
        className={className}
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      />
    </>
  );
};

const Contact = ({ onShowToast, apiToken, scrollTarget = null, onDidScrollToTarget = () => { } }) => {
  const pageRef = useRef(null);
  const messageSectionRef = useRef(null);
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!apiToken) {
      if (onShowToast) {
        onShowToast("Please login to send a message", "error");
      } else {
        alert("Please login to send a message");
      }
      return;
    }

    const payload = {
      name: formData.firstName,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      type: "general",
      images: []
    };

    try {
      setIsSubmitting(true);
      await submitSupport(payload, apiToken);

      if (onShowToast) {
        onShowToast("Thank you for your message! We will get back to you soon.", "success");
      } else {
        alert("Thank you for your message! We will get back to you soon.");
      }

      setFormData({ firstName: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Contact message submission failed:", err);
      const msg = (err && err.response && err.response.data && err.response.data.message) 
        ? err.response.data.message 
        : "Something went wrong while sending your message. Please try again.";
      if (onShowToast) {
        onShowToast(msg, "error");
      } else {
        alert(msg);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (scrollTarget !== "message") return;

    const el = messageSectionRef.current;
    if (!el) return;

    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        const headerEl = document.querySelector("header");
        const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0;
        const extraOffset = 24;
        const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerHeight - extraOffset);

        window.scrollTo({ top, behavior: "smooth" });
        onDidScrollToTarget();
      });

      return () => cancelAnimationFrame(raf2);
    });

    return () => cancelAnimationFrame(raf1);
  }, [scrollTarget, onDidScrollToTarget]);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const targets = el.querySelectorAll('.lp-anim');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lp-visible');
          } else {
            entry.target.classList.remove('lp-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="contact-page" ref={pageRef}>
      <section className="contact-hero-section">
        <img className="contact-corner-leaves contact-corner-leaves-left" src="/corner-palm-leaves.png" alt="" aria-hidden="true" />
        <img className="contact-corner-leaves contact-corner-leaves-right" src="/corner-palm-leaves.png" alt="" aria-hidden="true" />
        <div className="contact-hero-grid">
          <div className="contact-hero-copy lp-anim lp-fade-left">
            <div className="contact-hero-topline">
              <span className="hero-label-divider" />
              <span className="contact-hero-label">LET'S CONNECT</span>
              <span className="hero-label-divider" />
            </div>
            <h1 className="contact-hero-title">Get in Touch</h1>
            <p className="hero-highlight">We'd love to hear from you.</p>
            <p className="contact-hero-subtitle">
              Whether you have a question about our products, orders, or just want to say hello.
              Our team is always happy to help!
            </p>

          </div>
          <div className="contact-hero-illustration lp-anim lp-fade-right">
            <ImageWithLoader src="/contact-scroll-illustration.png" alt="Contact illustration" />
          </div>
        </div>
      </section>

      <section className="contact-main-section">
        <div className="contact-container">
          <div className="contact-info-brown-card lp-anim lp-fade-up lp-delay-2">
            <h2>Contact Information</h2>
            
            <div className="info-item">
              <div className="info-icon-circle">
                <Phone size={24} />
              </div>
              <div className="info-text">
                <h4>Phone & WhatsApp</h4>
                <p>Mon-Sat from 9am to 6pm</p>
                <strong>+91 98765 43210</strong>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-circle">
                <Mail size={24} />
              </div>
              <div className="info-text">
                <h4>Email</h4>
                <p>We'll get back to you within 24 hours</p>
                <strong>hello@svasthyafresh.com</strong>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-circle">
                <MapPin size={24} />
              </div>
              <div className="info-text">
                <h4>Our Office</h4>
                <p>123 Nature's Way, Green Valley, Bangalore, Karnataka, India - 560001</p>
              </div>
            </div>
          </div>

          <div className="contact-form-white-card lp-anim lp-fade-up lp-delay-3" ref={messageSectionRef} id="contact-send-message">
            <h2>Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="contact-form-refined">
              <div className="form-row-refined">
                <div className="form-group-refined">
                  <label htmlFor="firstName">Name</label>
                  <User size={16} aria-hidden="true" />
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Name"
                    required
                  />
                </div>
                <div className="form-group-refined">
                  <label htmlFor="email">Email</label>
                  <Mail size={16} aria-hidden="true" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                  />
                </div>
              </div>

              <div className="form-group-refined">
                <label htmlFor="subject">Subject</label>
                <Tag size={16} aria-hidden="true" />
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group-refined">
                <label htmlFor="message">Message</label>
                <Pencil size={16} aria-hidden="true" />
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows="6"
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit-refined" disabled={isSubmitting}>
                <Send size={18} className="send-icon" /> {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-help-section lp-anim lp-fade-up lp-delay-4">
        <div className="contact-help-container">
          <div className="contact-help-title-row">
            <h2>Still have questions?</h2>
          </div>
          <div className="contact-help-grid">
            <a href="#" className="contact-help-card">
              <span className="help-card-icon"><Package size={24} /></span>
              <div className="help-card-content">
                <h3>Orders & Shipping</h3>
                <p>Track orders, delivery times, shipping info</p>
              </div>
              <span className="help-card-arrow">→</span>
            </a>
            <a href="#" className="contact-help-card">
              <span className="help-card-icon"><RefreshCcw size={24} /></span>
              <div className="help-card-content">
                <h3>Returns & Refunds</h3>
                <p>Easy returns, refund policy & process</p>
              </div>
              <span className="help-card-arrow">→</span>
            </a>
            <a href="#" className="contact-help-card">
              <span className="help-card-icon"><Leaf size={24} /></span>
              <div className="help-card-content">
                <h3>Product Queries</h3>
                <p>Ingredients, benefits and product info</p>
              </div>
              <span className="help-card-arrow">→</span>
            </a>
            <a href="#" className="contact-help-card">
              <span className="help-card-icon"><MessageCircle size={24} /></span>
              <div className="help-card-content">
                <h3>General Help</h3>
                <p>Any other questions? We're here for you</p>
              </div>
              <span className="help-card-arrow">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
