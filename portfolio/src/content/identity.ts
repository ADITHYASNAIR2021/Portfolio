import { college, profile, siteUrl, studio } from "./story";

// Keep a self-contained byline for clients that only parse the article script.
export const author = {
  "@type": "Person",
  "@id": siteUrl + "/#person",
  name: profile.name,
  url: siteUrl + "/",
  image: siteUrl + profile.image,
};
export const person = {
  ...author,
  givenName: "Adithya",
  familyName: "Nair",
  additionalName: "S",
  alternateName: ["Adithya S. Nair", "AdithyaSNair", "ADITHYASNAIR2021"],
  mainEntityOfPage: { "@id": siteUrl + "/#profile" },
  jobTitle: profile.role,
  description: profile.description,
  email: "mailto:" + profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kottayam",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  knowsLanguage: ["Malayalam", "English", "Hindi"],
  alumniOf: { "@type": "CollegeOrUniversity", name: college.name, url: college.url },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "BTech in " + college.programme,
    credentialCategory: "Bachelor’s degree",
    educationalLevel: "Undergraduate",
  },
  sameAs: [profile.github, profile.linkedin, profile.huggingface],
  knowsAbout: [
    "Medical image analysis",
    "Retrieval-augmented generation",
    "Large language models",
    "Computational pathology",
    "AI agent evaluation",
  ],
};
export const website = {
  "@type": "WebSite",
  "@id": siteUrl + "/#website",
  url: siteUrl + "/",
  name: profile.name,
  publisher: { "@id": author["@id"] },
  creator: {
    "@type": "Organization",
    "@id": studio.url + "#organization",
    name: studio.name,
    url: studio.url,
  },
  inLanguage: "en-IN",
};
