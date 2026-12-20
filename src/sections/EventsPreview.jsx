
import { Link } from "react-router-dom";
import { categories } from "./eventsData";
import "../App.css";


function CategoryIllustration({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <svg
      viewBox="0 0 200 160"
      width="200"
      height="160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...common}
    >
      {type === "e-games" && (
        <>
          <path
            d="M54 55C42 55 34 65 30 82L22 112C18 129 31 138 43 128L67 108H133L157 128C169 138 182 129 178 112L170 82C166 65 158 55 146 55H54Z"
            fill="currentColor"
            fillOpacity=".08"
          />
          <path d="M54 55C42 55 34 65 30 82L22 112C18 129 31 138 43 128L67 108H133L157 128C169 138 182 129 178 112L170 82C166 65 158 55 146 55H54Z" />
          <path d="M57 76V98M46 87H68" strokeWidth="4" />
          <circle cx="139" cy="80" r="5" />
          <circle cx="151" cy="94" r="5" />
          <path d="M89 55V42H111V55M100 42V30" />
          <circle cx="100" cy="25" r="5" />
        </>
      )}

      {type === "geeks" && (
        <>
          <rect x="55" y="35" width="90" height="90" rx="12" fill="currentColor" fillOpacity=".08" />
          <rect x="72" y="52" width="56" height="56" rx="5" />
          <path d="M84 70L94 80L84 90M101 91H116" strokeWidth="2.5" />
          <path d="M80 35V22M100 35V18M120 35V22M80 125V138M100 125V142M120 125V138" />
          <path d="M55 55H42M55 75H38M55 95H42M145 55H158M145 75H162M145 95H158" />
          <circle cx="100" cy="18" r="3" fill="currentColor" />
          <circle cx="38" cy="75" r="3" fill="currentColor" />
          <circle cx="162" cy="75" r="3" fill="currentColor" />
          <circle cx="100" cy="142" r="3" fill="currentColor" />
        </>
      )}

      {type === "general-games" && (
        <>
          <path d="M66 42H134V58C134 83 120 99 100 108C80 99 66 83 66 58V42Z" fill="currentColor" fillOpacity=".08" />
          <path d="M66 42H134V58C134 83 120 99 100 108C80 99 66 83 66 58V42Z" />
          <path d="M82 62L95 76L120 51" strokeWidth="3" />
          <path d="M100 108V127M77 137H123M86 127H114" strokeWidth="2" />
          <path d="M66 55H43C43 75 53 86 76 89M134 55H157C157 75 147 86 124 89" />
          <path d="M43 55L36 43M157 55L164 43" />
          <path d="M80 42V30H120V42" />
        </>
      )}
    </svg>
  );
}

export default function EventsPreview() {
  return (
    <section className="events-section" id="events">
      <div className="events-section__top">
        <div className="events-section__intro">
          <p className="section-kicker">
            <span /> THE COMPETITION <span />
          </p>

          <h2>
            CHOOSE YOUR <em>ARENA.</em>
          </h2>

          <p className="events-intro">
            Three arenas. 40 competitions. One place to prove what you can do.
          </p>
        </div>

        <Link className="events-all-link" to="/events">
          Explore all events <b>↗</b>
        </Link>
      </div>

      <div className="category-grid">
        {categories.map((c, i) => (
          <Link
            className={`category-card category-card--${c.id}`}
            to={`/events?category=${c.id}`}
            key={c.id}
          >
            <div className="category-art" aria-hidden="true">
              <div className="category-art__top">
                <span>SMEC ’27</span>
                <span>ARENA 0{i + 1}</span>
              </div>

              <div className="category-art__visual">
                <span className="art-orbit art-orbit--one" />
                <span className="art-orbit art-orbit--two" />
                <span className="art-glow" />

                <div className="category-illustration">
                  <CategoryIllustration type={c.id} />
                </div>
              </div>

              <div className="category-art__number">
                0{i + 1}
              </div>
            </div>

            <div className="category-card__body">
              <div className="category-card__meta">
                {/* <span>CATEGORY 0{i + 1}</span> */}
                <span>{String(c.count).padStart(2, "0")} EVENTS</span>
              </div>

              <h3>{c.title}</h3>

              <p className="category-card__tagline">
                {c.tagline}
              </p>

              <p className="category-card__description">
                {c.description}
              </p>

              <span className="category-card__cta">
                Explore category <b>↗</b>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="events-section__foot">
        01 — 03 <span /> FIND YOUR COMPETITION
      </div>
    </section>
  );
}
