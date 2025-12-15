import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section className="py-5 bg-light" id="contact">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">
            Get In Touch
          </h2>
          <p
            className="lead text-secondary mx-auto"
            style={{ maxWidth: 720 }}
          >
            Ready to start your fitness journey? Reach out and let’s make it happen
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Form */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-4 p-lg-5">

                <h3 className="fw-bold mb-4">
                  Send a Message
                </h3>

                <form>
                  <div className="mb-3">
                    <label className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-lg"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      Phone
                    </label>
                    <input
                      type="tel"
                      className="form-control form-control-lg"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      className="form-control form-control-lg"
                      placeholder="Tell me about your fitness goals..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning btn-lg w-100"
                  >
                    Send Message
                  </button>
                </form>

              </div>
            </div>
          </div>

          {/* Contact Info + Map */}
          <div className="col-lg-6 d-flex flex-column gap-4">

            {/* Info */}
            <div className="card border-0 shadow-lg">
              <div className="card-body p-4 p-lg-5">

                <h3 className="fw-bold mb-4">
                  Contact Information
                </h3>

                <div className="d-flex align-items-start mb-3">
                  <MapPin className="text-warning me-3" />
                  <div>
                    <p className="mb-0">123 Fitness Street</p>
                    <p className="mb-0">Los Angeles, CA 90001</p>
                  </div>
                </div>

                <div className="d-flex align-items-center mb-3">
                  <Phone className="text-warning me-3" />
                  <p className="mb-0">(555) 123-4567</p>
                </div>

                <div className="d-flex align-items-center mb-3">
                  <Mail className="text-warning me-3" />
                  <p className="mb-0">coach@fitnesscoach.com</p>
                </div>

                <div className="d-flex align-items-start">
                  <Clock className="text-warning me-3 mt-1" />
                  <div>
                    <p className="mb-0">Mon – Fri: 6:00 AM – 9:00 PM</p>
                    <p className="mb-0">Sat – Sun: 8:00 AM – 6:00 PM</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Map */}
            <div className="card border-0 shadow-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799160891!2d-118.69192993824695!3d34.02016130580021!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1639589940000!5m2!1sen!2sus"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
