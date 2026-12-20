export const credentials = [
  {
    title: "Cyber Essentials certified",
    detail: "Basic level",
    url: "https://iasme.co.uk/cyber-essentials/ncsc-certificate-search/",
  },
  {
    title: "ICO registered",
    detail: "ZC180642",
    url: "https://ico.org.uk/ESDWebPages/Entry/ZC180642",
  },
  {
    title: "UK registered company",
    detail: "Company No. 17019407",
    url: "https://find-and-update.company-information.service.gov.uk/company/17019407",
  },
] as const;
export const organisationCredentials = {
  "@id": "https://dastute.co.uk/#organisation",
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "ICO registration",
      value: credentials[1].detail,
      url: credentials[1].url,
    },
    {
      "@type": "PropertyValue",
      propertyID: "Companies House",
      value: "17019407",
      url: credentials[2].url,
    },
  ],
  hasCertification: {
    "@type": "Certification",
    name: "Cyber Essentials",
    description: "Cyber Essentials at the basic level",
    url: "https://dastute.co.uk/trust-centre#credentials",
  },
};
