// Single source of truth for doctor/clinic content.
// Items marked VERIFY come from the public Shafa.pk listing (checked 7 Dec 2026)
// and must be confirmed by Dr. Shakeel Ahmad before launch.

export const site = {
  name: "Dr. Shakeel Ahmad",
  specialty: "Cardiologist",
  specialtyUrdu: "امراضِ قلب کے ماہر",
  city: "Faisalabad",
  tagline: "Every heartbeat tells a story.",
  intro:
    "A consultant cardiologist in Faisalabad, providing diagnosis, treatment and long-term management of heart and blood-vessel conditions.", // VERIFY wording
  experienceYears: 24, // VERIFY
  pmdcVerified: true, // VERIFY: shown as "PMDC Verified" on Shafa.pk
  portrait: "/images/dr-shakeel-ahmad.jpg", // e.g. "/images/dr-shakeel-ahmad.jpg" - supply the real photograph
  qualifications: [
    { title: "MBBS", institution: "PMC Faisalabad" },
    { title: "FCPS (Cardiology)", institution: "College of Physicians and Surgeons Pakistan" },
    { title: "MPH", institution: "" },
  ], // VERIFY, including institutions and years
  clinic: {
    name: "Happy Heart Clinic",
    address: "Happy Heart Clinic, East Canal Expy, Block A, People's Colony No. 1, Faisalabad 38000, Pakistan", // as on Google listing; some directories list "Plot 532" - VERIFY
    hours: [{ days: "Monday to Saturday", time: "2:00 PM to 8:00 PM" }], // VERIFY
    closed: "Sunday",
    fee: "Rs. 2,000", // VERIFY
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Happy Heart Clinic, Block A, People's Colony No 1, Faisalabad"),
    phone: "", // clinic phone not supplied
  },
  whatsapp: process.env.NEXT_PUBLIC_DOCTOR_WHATSAPP ?? "",
  googleReviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "",
  googleReviewsViewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEWS_VIEW_URL ?? "",
  // Fallback: opens the clinic's Google Maps listing, where visitors can read or write reviews.
  // Replace with the direct "write a review" link (Google Business Profile > Get more reviews) when available.
  googleListingUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Happy Heart Clinic, Block A, People's Colony No 1, Faisalabad"),
  google: { rating: "4.8", count: 632, asOf: "7 December 2026" }, // supplied by the owner from the Google listing - VERIFY
  shafa: {
    profile: "https://www.shafa.pk/doctors/faisalabad/cardiologist/dr-shakeel-ahmad-faisalabad",
    reviews: "https://www.shafa.pk/doctor/dr-shakeel-ahmad-faisalabad/reviews",
    rating: "4.9",
    count: 11,
    asOf: "7 December 2026",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const slots = ["2:00 PM to 4:00 PM", "4:00 PM to 6:00 PM", "6:00 PM to 8:00 PM"];

export const consultationTypes = [
  "New consultation",
  "Follow-up visit",
  "Echocardiography",
  "Blood pressure review",
  "Other",
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  includes: string[];
  structure: string;
};

// Service names come from the Shafa listing. Descriptions are DRAFTS for the doctor to rewrite or approve.
export const services: Service[] = [
  {
    slug: "coronary-artery-disease",
    title: "Coronary artery disease and chest pain",
    summary: "Assessment of chest pain and care of the arteries that feed the heart muscle.",
    body: "Coronary arteries supply blood to the heart. When they narrow, patients may feel chest pain or pressure on effort. Assessment starts with a conversation and examination, followed by tests chosen for the individual.",
    includes: ["Chest pain management", "Angina", "Angiography", "Cardiac catheterization", "Angioplasty and stenting (PCI)"],
    structure: "Coronary arteries",
  },
  {
    slug: "echocardiography",
    title: "Echocardiography",
    summary: "Ultrasound imaging of the heart's chambers, valves and pumping function.",
    body: "Echocardiography uses sound waves to show how the heart is structured and how well it pumps, without radiation.",
    includes: ["Trans-thoracic echocardiography", "Stress echocardiography", "Portable echo home service"],
    structure: "Valves and chambers",
  },
  {
    slug: "blood-pressure-and-hypertension",
    title: "Blood pressure and hypertension",
    summary: "Diagnosis and long-term control of high blood pressure.",
    body: "Sustained high blood pressure strains the heart and vessels. Care combines accurate measurement, medication where needed and risk-factor guidance.",
    includes: ["Hypertension management", "Ambulatory BP monitoring", "Risk factor intervention"],
    structure: "Aorta",
  },
  {
    slug: "heart-rhythm",
    title: "Heart rate and rhythm",
    summary: "Evaluation of palpitations, irregular beats and rhythm control.",
    body: "The heart's electrical system sets its rhythm. Monitoring over 24 hours or longer can reveal irregularities that a short visit misses.",
    includes: ["Holter monitoring", "Heart rate and rhythm control"],
    structure: "Conduction system",
  },
  {
    slug: "heart-failure",
    title: "Heart failure",
    summary: "Ongoing medical management when the heart struggles to pump enough blood.",
    body: "Heart failure is a long-term condition. Treatment aims to ease symptoms such as breathlessness and swelling and to protect heart function.",
    includes: ["Medical management of heart failure"],
    structure: "Ventricles",
  },
];

// `mesh` = part of the 3D model's mesh name to highlight (the model has no separate chamber or valve meshes).
export const hotspots: { id: string; label: string; text: string; mesh?: string }[] = [
  { id: "aorta", label: "Aorta", mesh: "aorta", text: "The largest artery. It carries oxygen-rich blood from the left ventricle to the body." },
  { id: "pulmonary-artery", label: "Pulmonary artery", mesh: "pulmonary trunk", text: "Carries oxygen-poor blood from the right ventricle to the lungs." },
  { id: "pulmonary-veins", label: "Pulmonary veins", mesh: "pulmonary veins", text: "Bring oxygen-rich blood from the lungs back to the left atrium." },
  { id: "venae-cavae", label: "Venae cavae", mesh: "venae cavae", text: "The two large veins that return oxygen-poor blood from the body to the right atrium." },
  { id: "left-atrium", label: "Left atrium", text: "Receives oxygen-rich blood returning from the lungs." },
  { id: "right-atrium", label: "Right atrium", text: "Receives oxygen-poor blood returning from the body." },
  { id: "left-ventricle", label: "Left ventricle", text: "The strongest chamber. It pumps blood out through the aorta to the whole body." },
  { id: "right-ventricle", label: "Right ventricle", text: "Pumps blood to the lungs through the pulmonary artery." },
  { id: "mitral-valve", label: "Mitral valve", text: "Sits between the left atrium and left ventricle and keeps blood moving forward." },
  { id: "tricuspid-valve", label: "Tricuspid valve", text: "Sits between the right atrium and right ventricle and keeps blood moving forward." },
]; // DRAFT educational text - doctor must review
