import { ArrowRight, TrendingUp, Calendar } from "lucide-react";

// ✅ IMPORT IMAGES PROPERLY
import fatImg from "../assets/fat.jpg";
import fitImg from "../assets/fit.jpg";

const transformations = [
  {
    name: "Sarah Johnson",
    result: "Lost 35 lbs in 4 months",
    timeframe: "4 months",
    beforeImage: fatImg,
    afterImage: fitImg,
    story:
      "Transformed from feeling sluggish to running 5K races regularly. Gained incredible energy and confidence.",
    stats: { weight: "-35 lbs", bodyfat: "-12%", energy: "+150%" },
  },
  {
    name: "Mike Rodriguez",
    result: "Gained 20 lbs of muscle",
    timeframe: "6 months",
    beforeImage: fatImg,
    afterImage: fitImg,
    story:
      "Built strength and confidence through consistent training. Went from skinny to strong and muscular.",
    stats: { weight: "+20 lbs", muscle: "+18 lbs", strength: "+85%" },
  },
  {
    name: "Emily Chen",
    result: "Marathon Runner Achievement",
    timeframe: "12 months",
    beforeImage: fatImg,
    afterImage: fitImg,
    story:
      "From couch to completing her first marathon. Proved that anything is possible with dedication.",
    stats: { weight: "-22 lbs", endurance: "+200%", races: "5 completed" },
  },
  {
    name: "David Park",
    result: "Reduced body fat by 15%",
    timeframe: "5 months",
    beforeImage: fatImg,
    afterImage: fitImg,
    story:
      "Achieved peak fitness and improved overall health markers. Blood pressure normalized and energy skyrocketed.",
    stats: { weight: "-28 lbs", bodyfat: "-15%", fitness: "+120%" },
  },
];

export function Transformations() {
  return (
    <section className="py-5 bg-light" id="transformations">
      <div className="container">

        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3">
            Client Transformations
          </h2>
          <p className="lead text-secondary mx-auto" style={{ maxWidth: 720 }}>
            Real results from real people who committed to their fitness journey
          </p>
        </div>

        <div className="row g-4">
          {transformations.map((t, index) => (
            <div key={index} className="col-12 col-lg-6">
              <div className="card border-0 shadow-lg h-100">

                <div className="position-relative">
                  <div className="row g-0">
                    <div className="col-6 position-relative">
                      <img
                        src={t.beforeImage}
                        className="img-fluid w-100"
                        style={{ height: 300, objectFit: "cover" }}
                        alt="Before"
                      />
                      <span className="badge bg-danger position-absolute bottom-0 start-0 m-3">
                        BEFORE
                      </span>
                    </div>

                    <div className="col-6 position-relative">
                      <img
                        src={t.afterImage}
                        className="img-fluid w-100"
                        style={{ height: 300, objectFit: "cover" }}
                        alt="After"
                      />
                      <span className="badge bg-success position-absolute bottom-0 end-0 m-3">
                        AFTER
                      </span>
                    </div>
                  </div>

                  <div className="position-absolute top-50 start-50 translate-middle bg-white rounded-circle p-2 shadow">
                    <ArrowRight size={32} className="text-warning" />
                  </div>

                  <div className="position-absolute top-0 start-50 translate-middle-x mt-3 bg-white px-3 py-1 rounded-pill shadow d-flex align-items-center gap-2">
                    <Calendar size={16} className="text-warning" />
                    <small>{t.timeframe}</small>
                  </div>
                </div>

                <div className="card-body">
                  <h4 className="fw-bold mb-1">{t.name}</h4>

                  <p className="text-warning d-flex align-items-center gap-2 mb-3">
                    <TrendingUp size={18} />
                    {t.result}
                  </p>

                  <div className="row text-center bg-warning bg-opacity-10 rounded py-3 mb-3">
                    {Object.entries(t.stats).map(([key, value], i) => (
                      <div key={i} className="col">
                        <div className="fw-semibold text-warning">
                          {value}
                        </div>
                        <small className="text-secondary text-capitalize">
                          {key}
                        </small>
                      </div>
                    ))}
                  </div>

                  <p className="text-secondary mb-0">
                    {t.story}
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
