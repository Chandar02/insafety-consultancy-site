// app/sitemap.js
export default function sitemap() {
  const baseUrl = "https://www.insafetyservices.com";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/mnc-desk`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/major-hazard-risk-studies`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/safety-training-leadership`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/safety-audits-management-systems`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/workplace-transport-fleet-safety`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/electrical-safety-audit`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/physical-security-audit`,
      lastModified: new Date(),
    },
  ];
}
