
import React from "react";

import sponsor1 from "../assets/sponsors/sponsor1.jpg";
import sponsor2 from "../assets/sponsors/arshad royal.webp";
import sponsor3 from "../assets/sponsors/deadlineesport.jpg";
import sponsor4 from "../assets/sponsors/greeno.webp";
import sponsor5 from "../assets/sponsors/jazz.webp";
import sponsor6 from "../assets/sponsors/mcdonalds.jpg";
import sponsor7 from "../assets/sponsors/tapnstream.jpg";
import sponsor8 from "../assets/sponsors/techtics.jfif";

import "../App.css";

const sponsors = [
  { name: "Sponsor 1", logo: sponsor1 },
  { name: "Sponsor 2", logo: sponsor2 },
  { name: "Sponsor 3", logo: sponsor3 },
  { name: "Sponsor 4", logo: sponsor4 },
  { name: "Sponsor 5", logo: sponsor5 },
  { name: "Sponsor 6", logo: sponsor6 },
  { name: "Sponsor 7", logo: sponsor7 },
  { name: "Sponsor 8", logo: sponsor8 },
];

export default function SponsorsTicker() {
  return (
    <section className="sponsors-section">
      <div className="sponsors-container">

        <div className="sponsors-heading">
          <span className="sponsors-kicker">
            THE PEOPLE BEHIND THE EVENT
          </span>

          <h2>
            OUR <span>SPONSORS.</span>
          </h2>

          <p>
            Together with our partners, making SMEC a bigger
            platform for ideas, innovation and competition.
          </p>
        </div>

      </div>

      <div className="sponsors-marquee">
        <div className="sponsors-track">

          {[0, 1].map((group) => (
            <div
              className="sponsors-group"
              key={group}
              aria-hidden={group === 1 ? "true" : undefined}
            >
              {sponsors.map((sponsor, index) => (
                <div
                  className={`sponsor-wall-block sponsor-block-${index + 1}`}
                  key={`${group}-${sponsor.name}`}
                >
                  <div className="sponsor-wall-inner">
                    <img
                      src={sponsor.logo}
                      alt={group === 0 ? sponsor.name : ""}
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
