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
  {
    name: "Sponsor 1",
    logo: sponsor1,
  },
  {
    name: "Sponsor 2",
    logo: sponsor2,
  },
  {
    name: "Sponsor 3",
    logo: sponsor3,
  },
  {
    name: "Sponsor 4",
    logo: sponsor4,
  },
  {
    name: "Sponsor 5",
    logo: sponsor5,
  },
  {
    name: "Sponsor 6",
    logo: sponsor6,
  },
  {
    name: "Sponsor 7",
    logo: sponsor7,
  },
  {
    name: "Sponsor 8",
    logo: sponsor8,
  },
];

export default function SponsorsTicker() {
  // Duplicate the logos for seamless infinite movement
  const repeatedSponsors = [...sponsors, ...sponsors];

  return (
    <div className="sponsors-ticker">
      <div className="sponsors-track">
        {repeatedSponsors.map((sponsor, index) => (
          <div
            className="sponsor-ticker-item"
            key={`${sponsor.name}-${index}`}
          >
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
