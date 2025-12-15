import { Monitor, User, Users, ArrowRight, Check } from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Monitor,
    title: "ONLINE FITNESS COACHING",
    description:
      "Get personalized workout plans and nutrition guidance from anywhere in the world. Perfect for those with busy schedules who want professional coaching without geographical limitations.",
    features: [
      "Customized workout programs",
      "Weekly check-ins and progress tracking",
      "Nutrition planning and meal prep guides",
      "24/7 support via app messaging",
      "Video form checks and corrections",
    ],
    image:
      "https://images.unsplash.com/photo-1571855193796-c58af0844132?auto=format&fit=crop&w=1080&q=80",
  },
  {
    icon: User,
    title: "PRIVATE PERSONAL TRAINING",
    description:
      "One-on-one personalized training sessions in a private setting. Get my full attention and expertise to maximize your results and achieve your goals faster.",
    features: [
      "Completely customized programs",
      "Real-time form correction and technique coaching",
      "Flexible scheduling to fit your lifestyle",
      "Private training environment",
      "Accountability and motivation",
    ],
    image:
      "https://images.unsplash.com/photo-1533560904424-a0c61dc306fc?auto=format&fit=crop&w=1080&q=80",
  },
  {
    icon: Users,
    title: "GROUP PERSONAL TRAINING",
    description:
      "Train with friends or join a small group for a more affordable option without sacrificing quality. Experience the energy and motivation of working out with others.",
    features: [
      "Small groups (max 4–6 people)",
      "More affordable than private training",
      "Community support and motivation",
      "Structured progressive programs",
      "Fun and engaging atmosphere",
    ],
    image:
      "https://images.unsplash.com/photo-1762769334319-e4b5124d8204?auto=format&fit=crop&w=1080&q=80",
  },
];

export function Services() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section className="py-5 bg-light" id="services">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">
            Services We Provide
          </h2>
          <p className="lead text-secondary mx-auto" style={{ maxWidth: 700 }}>
            Choose the coaching style that fits your lifestyle and goals
          </p>
        </div>

        {/* Services */}
        <div className="d-flex flex-column gap-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="card border-0 shadow-lg overflow-hidden"
              >
                <div className="row g-0 align-items-stretch">

                  {/* Image */}
                  <div className="col-lg-5 position-relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="img-fluid h-100 w-100"
                      style={{ objectFit: "cover", minHeight: 260 }}
                    />

                    {/* Icon Badge */}
                    <div className="position-absolute top-0 start-0 m-4 bg-white p-3 rounded shadow">
                      <Icon size={32} className="text-warning" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="col-lg-7 p-4 p-lg-5 d-flex flex-column justify-content-center">
                    <h3 className="fw-bold mb-3">
                      {service.title}
                    </h3>

                    <p className="text-secondary mb-4">
                      {service.description}
                    </p>

                    {/* Expanded Section */}
                    {expandedIndex === index && (
                      <div className="bg-warning bg-opacity-10 border border-warning rounded p-4 mb-4">
                        <h5 className="fw-bold text-warning mb-3">
                          What’s Included
                        </h5>
                        <ul className="list-unstyled mb-0">
                          {service.features.map((feature, fIndex) => (
                            <li
                              key={fIndex}
                              className="d-flex align-items-start mb-2"
                            >
                              <Check
                                size={18}
                                className="text-warning me-2 mt-1"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Button */}
                    <button
                      onClick={() =>
                        setExpandedIndex(
                          expandedIndex === index ? null : index
                        )
                      }
                      className="btn btn-warning btn-lg d-inline-flex align-items-center gap-2 w-fit"
                    >
                      {expandedIndex === index
                        ? "Show Less"
                        : "Click to Learn More"}
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
