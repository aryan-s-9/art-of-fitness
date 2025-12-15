import { Award, GraduationCap, Shield, Star } from "lucide-react";

const certifications = [
  {
    icon: Award,
    title: "NASM Certified Personal Trainer",
    organization: "National Academy of Sports Medicine",
    year: "2020",
  },
  {
    icon: GraduationCap,
    title: "Nutrition Specialist",
    organization: "Precision Nutrition Level 1",
    year: "2021",
  },
  {
    icon: Shield,
    title: "Strength & Conditioning Specialist",
    organization: "NSCA-CSCS",
    year: "2019",
  },
  {
    icon: Star,
    title: "Yoga Alliance RYT-200",
    organization: "Registered Yoga Teacher",
    year: "2022",
  },
];

const stats = [
  { number: "500+", label: "Clients Trained" },
  { number: "10+", label: "Years Experience" },
  { number: "98%", label: "Success Rate" },
  { number: "15+", label: "Certifications" },
];

export function Certifications() {
  return (
    <section className="py-5 bg-white" id="certifications">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">
            Certifications & Credentials
          </h2>
          <p
            className="lead text-secondary mx-auto"
            style={{ maxWidth: 700 }}
          >
            Backed by industry-leading certifications and years of experience
          </p>
        </div>

        {/* Stats */}
        <div className="row text-center mb-5">
          {stats.map((stat, index) => (
            <div key={index} className="col-6 col-md-3 mb-4">
              <div className="fs-1 fw-bold text-warning">
                {stat.number}
              </div>
              <div className="text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="row g-4">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;

            return (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body">

                    {/* Icon */}
                    <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center mb-3"
                         style={{ width: 56, height: 56 }}>
                      <Icon size={28} />
                    </div>

                    <h5 className="fw-bold mb-2">
                      {cert.title}
                    </h5>

                    <p className="text-secondary small mb-1">
                      {cert.organization}
                    </p>

                    <p className="text-warning fw-semibold mb-0">
                      {cert.year}
                    </p>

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
