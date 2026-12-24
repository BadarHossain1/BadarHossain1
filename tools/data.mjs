// Every fact on the README, in one place. Checked against badar-hossain.me (src/data/profile.js and site.js).
export const SITE = "https://www.badar-hossain.me", BOOK = "https://www.ravenence.com/book?source=github", USER = "BadarHossain1";
export const PITCH = "I help businesses get named when customers ask Google and AI who to choose.";
export const LINES = ["Working with clients worldwide", "Websites that Google and AI can recommend", "I run the delivery, from scope to launch"];
export const REACH = "UK · USA · CANADA · AUSTRALIA";
// where Ravenence clients are: [longitude, latitude]. One signal travels round the world, visiting them in this order.
export const PLACES = [
  { id: "leeds", at: [-1.55, 53.8], name: "LEEDS, UK", who: ["Vitesse Supercars"] },
  { id: "melbourne", at: [144.96, -37.8], name: "MELBOURNE", who: ["Melbourne Clean Pro"] },
  { id: "usa", at: [-98, 39.5], name: "USA", who: ["Alignment AI"] },
  { id: "london", at: [-0.13, 51.5], name: "LONDON, UK", who: ["Five Star Mobile Valet", "SPH Services"] },
  { id: "vancouver", at: [-123.1, 49.3], name: "VANCOUVER", who: ["Code Sphere Network"] },
];
// long: a whole page that scrolls. pocket: a phone page that scrolls beside the wide picture. neither: a slow camera move.
// Sites with their own address come first.
export const CLIENTS = [
  { id: "vitesse-supercars", name: "Vitesse Supercars", what: "Supercar and luxury car hire", place: "Leeds, UK", href: "https://vitessesupercars.co.uk/", long: true },
  { id: "five-star-mobile-valet", name: "Five Star Mobile Valet", what: "Mobile car valeting", place: "London, UK", href: "https://www.fivestarmobilevalet.co.uk/", pocket: true },
  { id: "peace-events", name: "Peace Events", what: "Islamic talks, classes and events", place: "UK", href: "https://www.peace-events.co.uk/", long: true },
  { id: "certus-accountants", name: "Certus Accountants", what: "Accounting and tax advice", place: "London, UK", href: "https://certusaccountants.co.uk/", long: true },
  { id: "sph-services", name: "SPH Services", what: "Chauffeurs and private jets", place: "London, UK", href: "https://sphservices.co.uk", long: true },
  { id: "al-shifaa-remedies", name: "Al-Shifaa Remedies", what: "Black seed wellness shop", place: "UK", href: "https://www.al-shifaaremedies.com", pocket: true },
  { id: "peace-foundation", name: "Peace Foundation", what: "Volunteer-led aid charity", place: "UK", href: "https://www.peacefoundationuk.com/", long: true },
  { id: "code-sphere-network", name: "Code Sphere Network", what: "Managed IT and cybersecurity", place: "Vancouver, Canada", href: "https://codespherenetwork.com", pocket: true },
  { id: "alignment-ai", name: "Alignment AI", what: "AI systems for luxury builders", place: "USA", href: "https://www.alignment-ai.co", long: true },
  // this client's own address stopped working in December 2026, so it opens the case study
  { id: "melbourne-clean-pro", name: "Melbourne Clean Pro", what: "Commercial cleaning", place: "Melbourne, Australia", href: "https://www.ravenence.com/work/melbourne-clean-pro" },
];
export const PROJECTS = [
  { id: "aura", name: "AURA", what: "Fashion brand website", href: "https://aura-seven-nu.vercel.app/", long: true },
  { id: "cacao-atelier", name: "Cacao Atelier", what: "Handmade chocolate shop", href: "https://cacao-ateliar.vercel.app/", long: true },
  { id: "glow-customz", name: "Glow Customz", what: "Car lighting and styling shop", href: "https://glow-customz-woad.vercel.app/", long: true },
  { id: "chronora", name: "Chronora", what: "Premium watch shop", href: "https://chronora-timepieces-ck3y.vercel.app/", long: true },
  { id: "premier-group-travels", name: "Premier Group Travels", what: "Chauffeur and car hire", href: "https://pgt-nine.vercel.app/", long: true },
];
// GitHub does not give these out through its helper service, so update them here when a new one arrives
export const BADGES = [{ name: "Pair Extraordinaire", tier: "x3", icon: "pair" }, { name: "Pull Shark", tier: "x2", icon: "shark" }, { name: "Quickdraw", icon: "quick" }, { name: "YOLO", icon: "yolo" }];
// every place Badar has a profile. id is the button's file name
export const PROFILES = [
  ["website", "badar-hossain.me", "https://www.badar-hossain.me", "Badar Hossain's website"], ["ravenence", "Ravenence", "https://www.ravenence.com/team/badar-hossain", "Badar Hossain at Ravenence"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/in/badar-hossain1/", "Badar Hossain on LinkedIn"], ["x", "X", "https://x.com/badar_ravenence", "Badar Hossain on X"],
  ["crunchbase", "Crunchbase", "https://www.crunchbase.com/person/badar-hossain", "Badar Hossain on Crunchbase"], ["peerlist", "Peerlist", "https://peerlist.io/badar12041", "Badar Hossain on Peerlist"],
  ["devto", "Dev.to", "https://dev.to/badar_hossain", "Badar Hossain on Dev.to"], ["orcid", "ORCID", "https://orcid.org/0009-0004-5545-2714", "Badar Hossain on ORCID"],
  ["ieee", "IEEE Xplore", "https://ieeexplore.ieee.org/author/558657884528616", "Badar Hossain on IEEE Xplore"], ["researchgate", "ResearchGate", "https://www.researchgate.net/profile/Badar-Hossain", "Badar Hossain on ResearchGate"],
  ["deepnet", "DeepNet Lab", "https://deepnetlab.com/team/badarhossain", "Badar Hossain at DeepNet Lab"], ["facebook", "Facebook", "https://www.facebook.com/badar.hossain.92/", "Badar Hossain on Facebook"], ["instagram", "Instagram", "https://www.instagram.com/badar.hossain04/", "Badar Hossain on Instagram"],
];
export const ID_ROWS = [
  ["NOW", "Co-Founder & COO", "Ravenence Limited"],
  ["LAB", "Research Assistant", "DeepNet Lab"],
  ["STUDY", "Masters in Information Technology", "Shahjalal University of Science and Technology"],
  ["DEGREE", "BSc in Computer Science and Engineering", "Leading University, CGPA 3.91 out of 4.00"],
];
