
import { useState } from "react";
import "../App.css";

const competitions = [
  // E-Games
  "CS 2",
  "CS 1.6",
  "FIFA",
  "Free Fire",
  "NFS",
  "PUBG",
  "Tekken 8",
  "Valorant",
  "WWE",

  // Geeks
  "Circuit Designing",
  "Code in Dark",
  "CTF",
  "Game Development",
  "Hackathon",
  "Logo Designing",
  "Mobile App Development",
  "Network Designing",
  "Pitch Deck",
  "Prompt Engineering",
  "Robo Soccer",
  "Speed Debugging",
  "Speed Programming",
  "UI/UX Designing",
  "Web Development",
  "Young Talent Hunt",

  // General Games
  "Arm Wrestling",
  "Brain Games",
  "Badminton",
  "Chess",
  "Creative Writing",
  "Deadlift",
  "Futsal",
  "Human Ludo",
  "Strike Aura",
  "Scrabble",
  "Sequence",
  "Sketching",
  "Table Tennis",
  "Treasure Hunt",
  "Tug of War",
];

const heardOptions = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "WhatsApp",
  "University",
  "Friends",
  "SMEC Team",
  "Other",
];

const initialValues = {
  category: "participant",

  // Participant
  name: "",
  institute: "",
  participantPhone: "",
  competition: "",

  // Sponsor
  companyName: "",
  companyDetails: "",
  companyPhone: "",
  contactPerson: "",
  contactPhone: "",
  contributionType: "",
  contributionDetails: "",
  contributionAmount: "",

  heardFrom: "",
};

const SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE";

export default function Contact() {
  const [formData, setFormData] = useState(initialValues);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePhoneChange = (field, value) => {
    updateField(field, value.replace(/\D/g, "").slice(0, 15));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (SCRIPT_URL.startsWith("PASTE_")) {
      setError("Google Apps Script URL has not been configured yet.");
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        submittedAt: new Date().toISOString(),
      };

      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      setFormData(initialValues);
      setSuccess(true);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="contact-page">

      <section className="contact-hero">
        <span className="contact-kicker">
          BE PART OF THE EXPERIENCE
        </span>

        <h1>
          LET'S <span>CONNECT.</span>
        </h1>

        <p>
          Whether you want to compete, collaborate or support
          SMEC '27, we'd love to hear from you.
        </p>
      </section>

      <section className="contact-form-section">

        <div className="contact-form-intro">
          <span>SMEC '27 REGISTRATION</span>
          <h2>Tell us about yourself.</h2>
          <p>
            Select your category and fill in the required
            information. Our team will get back to you.
          </p>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-category">
            <label>I AM INTERESTED AS A *</label>

            <div className="category-options">

              <button
                type="button"
                className={`category-option ${formData.category === "participant"
                  ? "selected"
                  : ""
                  }`}
                onClick={() => {
                  updateField("category", "participant");
                  setSuccess(false);
                  setError("");
                }}
              >
                <span className="category-icon">01</span>
                <span>
                  <strong>Participant</strong>
                  <small>Join the competitions</small>
                </span>
              </button>

              <button
                type="button"
                className={`category-option ${formData.category === "sponsor"
                  ? "selected"
                  : ""
                  }`}
                onClick={() => {
                  updateField("category", "sponsor");
                  setSuccess(false);
                  setError("");
                }}
              >
                <span className="category-icon">02</span>
                <span>
                  <strong>Sponsor</strong>
                  <small>Partner with SMEC</small>
                </span>
              </button>

            </div>
          </div>

          <div className="contact-fields">

            {formData.category === "participant" ? (
              <>
                <div className="form-heading">
                  <h3>Participant Details</h3>
                  <p>Enter your personal and competition details.</p>
                </div>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Institute / University *</label>
                    <input
                      type="text"
                      required
                      maxLength={150}
                      placeholder="Enter your institute name"
                      value={formData.institute}
                      onChange={(e) =>
                        updateField("institute", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Active Contact Number *</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      title="Enter 10 to 15 digits without spaces."
                      required
                      placeholder="03XXXXXXXXX"
                      value={formData.participantPhone}
                      onChange={(e) =>
                        handlePhoneChange(
                          "participantPhone",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Select Competition *</label>
                    <select
                      required
                      value={formData.competition}
                      onChange={(e) =>
                        updateField("competition", e.target.value)
                      }
                    >
                      <option value="" disabled>
                        Choose your competition
                      </option>

                      <optgroup label="E-Games">
                        {competitions.slice(0, 9).map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="Geeks">
                        {competitions.slice(9, 25).map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="General Games">
                        {competitions.slice(25).map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                </div>
              </>
            ) : (
              <>
                <div className="form-heading">
                  <h3>Sponsorship Details</h3>
                  <p>Tell us about your company and contribution.</p>
                </div>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Company Name *</label>
                    <input
                      type="text"
                      required
                      maxLength={150}
                      placeholder="Enter company name"
                      value={formData.companyName}
                      onChange={(e) =>
                        updateField("companyName", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Company Contact Number *</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      title="Enter 10 to 15 digits without spaces."
                      required
                      placeholder="Company contact number"
                      value={formData.companyPhone}
                      onChange={(e) =>
                        handlePhoneChange(
                          "companyPhone",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Company Details *</label>
                    <textarea
                      required
                      maxLength={1000}
                      rows={3}
                      placeholder="Tell us about your company, industry and services..."
                      value={formData.companyDetails}
                      onChange={(e) =>
                        updateField("companyDetails", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Person's Name *</label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Enter contact person's name"
                      value={formData.contactPerson}
                      onChange={(e) =>
                        updateField("contactPerson", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Person's Number *</label>
                    <input
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      title="Enter 10 to 15 digits without spaces."
                      required
                      placeholder="03XXXXXXXXX"
                      value={formData.contactPhone}
                      onChange={(e) =>
                        handlePhoneChange(
                          "contactPhone",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Contribution Type *</label>
                    <select
                      required
                      value={formData.contributionType}
                      onChange={(e) =>
                        updateField("contributionType", e.target.value)
                      }
                    >
                      <option value="" disabled>
                        Select contribution type
                      </option>
                      <option value="Financial">Financial</option>
                      <option value="Products / Gifts">Products / Gifts</option>
                      <option value="Services">Services</option>
                      <option value="Media / Promotion">Media / Promotion</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Contribution Amount (PKR) *</label>
                    <input
                      type="number"
                      min="1"
                      max="1000000000"
                      step="1"
                      required
                      placeholder="Enter amount in PKR"
                      value={formData.contributionAmount}
                      onChange={(e) =>
                        updateField("contributionAmount", e.target.value)
                      }
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Contribution Details *</label>
                    <textarea
                      required
                      maxLength={1000}
                      rows={3}
                      placeholder="Describe what you would like to contribute..."
                      value={formData.contributionDetails}
                      onChange={(e) =>
                        updateField("contributionDetails", e.target.value)
                      }
                    />
                  </div>

                </div>
              </>
            )}

            <div className="form-group heard-field">
              <label>Where Did You Hear About SMEC? *</label>
              <select
                required
                value={formData.heardFrom}
                onChange={(e) =>
                  updateField("heardFrom", e.target.value)
                }
              >
                <option value="" disabled>
                  Select an option
                </option>

                {heardOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <div className="form-success" role="status">
                <strong>Thank you for reaching out!</strong>
                <p>
                  The SMEC team will contact you soon.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={submitting}
            >
              {submitting ? "SUBMITTING..." : "SUBMIT DETAILS"}
              {!submitting && <span>→</span>}
            </button>

            <p className="form-note">
              * All fields are required.
            </p>

          </div>
        </form>

      </section>
    </main>
  );
}