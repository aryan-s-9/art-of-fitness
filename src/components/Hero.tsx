import {
  ArrowRight,
  Play,
  Award,
  Users,
  Trophy,
  Check,
} from "lucide-react";

export function Hero() {
  return (
    <section
      className="bg-dark text-white d-flex align-items-center w-100"
      style={{ minHeight: "100vh", overflow: "hidden" }}
    >
      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* LEFT CONTENT */}
          <div className="col-lg-6">

            {/* BRAND NAME (INCREASED SIZE) */}
            <h1
              className="fw-bold text-warning mb-4"
              style={{ fontSize: "4.5rem" }}
            >
              Art of Fitness
            </h1>

            <h2 className="display-5 fw-bold mb-4">
              Transform Your Body With{" "}
              <span className="text-warning">Expert Coaching</span>
            </h2>

            <p className="lead text-secondary mb-4">
              Personalized fitness coaching for busy professionals
              who want real, sustainable results.
            </p>

            {/* Benefits */}
            <ul className="list-unstyled mb-4">
              {[
                "Customized plans, not generic workouts",
                "Focus on sustainable results",
                "Accountability and coaching support",
                "Flexible online & in-person options",
              ].map((item, index) => (
                <li key={index} className="d-flex align-items-center mb-2">
                  <span
                    className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{ width: 26, height: 26 }}
                  >
                    <Check size={14} />
                  </span>
                  <span className="fs-5">{item}</span>
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="d-flex flex-wrap gap-3 mb-5">
              <button className="btn btn-warning btn-lg d-flex align-items-center gap-2">
                Book a Free Consultation
                <ArrowRight size={20} />
              </button>

              <button className="btn btn-outline-light btn-lg d-flex align-items-center gap-2">
                <Play size={20} />
                Watch My Story
              </button>
            </div>

            {/* Stats */}
            <div className="row text-center">
              <div className="col-4">
                <Award size={36} className="text-warning mb-2" />
                <h4>500+</h4>
                <p className="text-secondary">Clients</p>
              </div>

              <div className="col-4">
                <Users size={36} className="text-warning mb-2" />
                <h4>10+</h4>
                <p className="text-secondary">Years Exp</p>
              </div>

              <div className="col-4">
                <Trophy size={36} className="text-warning mb-2" />
                <h4>98%</h4>
                <p className="text-secondary">Success</p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1732380011481-785a886ac5f6?auto=format&fit=crop&w=1080&q=80"
                alt="Fitness Coach Training"
                className="img-fluid w-100"
                style={{
                  height: "600px",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
