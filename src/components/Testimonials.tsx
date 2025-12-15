import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jessica Martinez",
    role: "Marketing Executive",
    image:
      "https://images.unsplash.com/photo-1641971215196-1bcd619d5d09?auto=format&fit=crop&w=400&q=80",
    text:
      "Working with this coach has been life-changing! The personalized approach and constant motivation helped me achieve goals I never thought possible. I've never felt stronger or more confident.",
    rating: 5,
  },
  {
    name: "Robert Thompson",
    role: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?auto=format&fit=crop&w=400&q=80",
    text:
      "The expertise and dedication are unmatched. Not only did I lose weight, but I gained a complete understanding of proper nutrition and exercise. Best investment in myself I've ever made!",
    rating: 5,
  },
  {
    name: "Amanda Foster",
    role: "Teacher",
    image:
      "https://images.unsplash.com/photo-1761619187897-a38e2fb9b230?auto=format&fit=crop&w=400&q=80",
    text:
      "After years of struggling with consistency, I finally found a program that works for my busy schedule. The support and accountability have been instrumental in my transformation.",
    rating: 5,
  },
  {
    name: "Chris Anderson",
    role: "Business Owner",
    image:
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=400&q=80",
    text:
      "Professional, knowledgeable, and genuinely caring. The training sessions are challenging yet enjoyable. I've seen incredible improvements in both my physical and mental health.",
    rating: 5,
  },
  {
    name: "Lauren White",
    role: "Nurse",
    image:
      "https://images.unsplash.com/photo-1670164747721-d3500ef757a6?auto=format&fit=crop&w=400&q=80",
    text:
      "The holistic approach to fitness, including nutrition coaching, has transformed not just my body but my entire lifestyle. I have more energy and feel amazing every day!",
    rating: 5,
  },
  {
    name: "Mark Davis",
    role: "Accountant",
    image:
      "https://images.unsplash.com/photo-1732380011481-785a886ac5f6?auto=format&fit=crop&w=400&q=80",
    text:
      "From day one, I felt supported and understood. The customized workout plans and nutritional advice were exactly what I needed. Highly recommend to anyone serious about their fitness!",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-5 bg-white" id="testimonials">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">
            What Clients Say
          </h2>
          <p
            className="lead text-secondary mx-auto"
            style={{ maxWidth: 720 }}
          >
            Don’t just take my word for it — hear from those who’ve transformed their lives
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="row g-4">
          {testimonials.map((t, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm position-relative">

                {/* Quote Icon */}
                <Quote
                  size={48}
                  className="position-absolute top-0 end-0 m-3 text-warning opacity-25"
                />

                <div className="card-body p-4">

                  {/* Profile */}
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="rounded-circle me-3"
                      width={64}
                      height={64}
                      style={{ objectFit: "cover" }}
                    />
                    <div>
                      <h5 className="mb-0 fw-bold">
                        {t.name}
                      </h5>
                      <small className="text-secondary">
                        {t.role}
                      </small>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="d-flex mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="text-warning me-1"
                        fill="currentColor"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-secondary mb-0">
                    {t.text}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
