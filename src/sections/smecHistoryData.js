import smec16Logo from "../assets/smec-logos/smec16.jpg";
import smec17Logo from "../assets/smec-logos/smec17.jpg";

import smec19Logo from "../assets/smec-logos/smec19.jpg";


import smec22Logo from "../assets/smec-logos/smec22.jpg";

import smec24Logo from "../assets/smec-logos/smec24.jpg";
import smec25Logo from "../assets/smec-logos/smec25.jpg";
import smec26Logo from "../assets/smec-logos/smec26.jpg";
import smec27Logo from "../assets/smec-logos/smec27.jpg";


export const smecHistory = [
  { year: 2016, name: "SMEC '16", logo: smec16Logo },
  { year: 2017, name: "SMEC '17", logo: smec17Logo },

  { year: 2019, name: "SMEC '19", logo: smec19Logo },

  { year: 2022, name: "SMEC '22", logo: smec22Logo },

  { year: 2024, name: "SMEC '24", logo: smec24Logo },
  { year: 2025, name: "SMEC '25", logo: smec25Logo },
  { year: 2026, name: "SMEC '26", logo: smec26Logo },
  { year: 2027, name: "SMEC '27", logo: smec27Logo, current: true },
];

export const currentSmecEdition = smecHistory.find((edition) => edition.current);