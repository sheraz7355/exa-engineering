import {
  LINE_BREAK, area, bankLogos, calculatorBlock, from, heroPhoto, heroVideo, icon, image, lines, list,
  partnerLogosBlock, text,
} from "../lib/contentFields";

/**
 * Admin > Website Pages. Each tab is a page of the website and its blocks are
 * listed in the order visitors see them. A block used on several pages is the
 * same object in each, so editing it once changes it everywhere.
 *
 * `section` + field `key` point into resources/content/site.json; the "media"
 * section is the hero and logo media kept in settings (see lib/useSiteMedia.js).
 */
const banner = (page) => ({
  id: `${page}-banner`, label: "Page banner", sub: "Title and subtitle at the top of the page.", section: "pages",
  fields: [text(`${page}Title`, "Title"), area(`${page}Text`, "Subtitle", null, 2)],
});

const visionFields = [
  text("visionTitle", "Vision heading"), area("visionText", "Vision"),
  text("missionTitle", "Mission heading"), area("missionText", "Mission"),
];

const serviceItems = list("items", "Services", "service", [
  icon(), text("title", "Name"), area("desc", "Description"), lines("features", "Highlights", "One per line. Shown on the Solutions page."),
], "The same list is used on Home, Solutions, the footer and the contact form.");

const figures = list("items", "Figures", "figure", [
  text("value", "Figure", "e.g. 100+ or 8.5"), text("unit", "Unit (optional)", "e.g. MWp"), text("label", "Label"),
], "Three or four look best. The same figures are used on Home, About and Solar.");

const process = {
  id: "process", label: "Delivery process", sub: "The numbered steps.", section: "process",
  fields: [
    text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"),
    list("stages", "Steps", "step", [text("title", "Title"), area("desc", "Text")], "Four or five fit on one row."),
  ],
};

const inProgress = {
  id: "in-progress", label: "Projects in progress", sub: "Cards for the plants being built now.", section: "portfolio",
  fields: [
    text("progressBadge", "Label"), text("progressTitle", "Heading"), area("progressIntro", "Introduction"),
    list("inProgress", "Projects in progress", "project", [
      text("client", "Client"), text("scope", "Type of plant"), text("capacity", "Capacity"), text("unit", "Unit"), text("location", "Location"),
    ], "Remove them all to hide the section."),
  ],
};

const completed = {
  id: "completed", label: "Completed projects table", sub: "Client, capacity and installation.", section: "portfolio",
  fields: [
    text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction", null, 4),
    list("completed", "Completed projects", "project", [text("client", "Client"), text("capacity", "Capacity"), text("structure", "Installation")]),
  ],
};

const projectPhotos = {
  id: "project-photos", label: "Projects with photos", sub: "Heading of the project cards. The projects are under Projects in the menu.", section: "portfolio",
  link: { to: "/projects", label: "Edit the projects" },
  fields: [text("listBadge", "Label"), text("listTitle", "Heading"), area("listIntro", "Introduction", "Shown on the Projects page and under each project.")],
};

const featured = {
  id: "featured", label: "Featured project", sub: "The large highlighted project.", section: "featured",
  fields: [
    text("badge", "Label"), text("title", "Project name"), text("capacity", "Capacity tag"), area("body", "Description"),
    image("image", "Photo on the Projects page"), image("solarImage", "Photo on the Solar page"),
    list("stats", "Details", "detail", [text("value", "Figure"), text("label", "Label")]),
    text("link", "Button link", "Page the button opens. Leave empty to hide the button."),
  ],
};

const team = {
  id: "team", label: "Executive team", sub: "Names, roles and photos.", section: "leadership", keywords: "staff people ceo director manager leadership",
  fields: [
    text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"),
    list("people", "Team members", "person", [
      text("name", "Name"), text("role", "Role"),
      image("photo", "Photo", "Square photo. Without one, the person's initials are shown."),
      area("bio", "Short bio (optional)"),
    ]),
  ],
};

const clientLogos = {
  id: "client-logos", label: "Client logos & approvals", sub: "Logos of clients and approving bodies.", section: "clients", keywords: "pec secp aedb vendor",
  fields: [
    text("logosTitle", "Client logos heading"),
    list("logos", "Client logos", "logo", [text("name", "Client name"), image("logo", "Logo")]),
    text("approvalsTitle", "Approvals heading"),
    list("approvals", "Approval logos", "approval", [text("name", "Organization"), image("logo", "Logo")]),
  ],
};

const testimonials = {
  id: "testimonials", label: "Testimonials", sub: "What clients say.", section: "testimonials", keywords: "review quote feedback",
  fields: [
    text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"), image("image", "Photo"),
    list("items", "Quotes", "quote", [area("quote", "Quote", null, 4), text("name", "Name or job title"), text("role", "Company and place")],
      "Remove them all to hide the section."),
  ],
};

const consultation = {
  id: "consultation", label: "Request a Consultation panel", sub: "The blue enquiry panel with a form.", section: "cta",
  fields: [text("badge", "Label"), text("title", "Heading"), area("text", "Text"), text("formTitle", "Form heading")],
};

const faq = {
  id: "faq", label: "Questions & answers", sub: "FAQ list and the card beside it.", section: "faq", keywords: "faq help",
  fields: [
    text("title", "Heading"), area("intro", "Introduction"),
    list("items", "Questions", "question", [text("question", "Question"), area("answer", "Answer", null, 4)]),
    text("cardBadge", "Side card label"), text("cardTitle", "Side card heading"), area("cardText", "Side card text"),
  ],
};

const sectorFields = [
  text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"),
  list("items", "Sectors", "sector", [icon(), text("name", "Name")]),
];

const contactDetails = {
  id: "contact-details", label: "Contact details", sub: "Phone, WhatsApp, email, address and map. Used on every page.", section: "company",
  keywords: "number call mobile office location",
  fields: [
    text("phone", "Phone number", "As visitors should see it, e.g. +92 306 2935768."),
    text("whatsapp", "WhatsApp number", "03XX or 92XX format. Used by WhatsApp buttons and the calculator."),
    text("email", "Email"),
    area("address", "Address", null, 2),
    area("officeHours", "Office hours", null, 2),
    text("mapUrl", "Google Maps link", "Opened when someone clicks the address."),
    text("mapSearch", "Map location", "Address searched for on the Contact page map."),
  ],
};

export const contentPages = [
  {
    id: "home", label: "Home", path: "/",
    blocks: [
      { id: "hero", label: "Top banner", sub: "Background photo and headline.", section: "hero", keywords: "hero image",
        fields: [...heroPhoto, area("title", "Headline", LINE_BREAK, 2), area("text", "Text under the headline")] },
      { id: "hero-cards", label: "Cards under the banner", sub: "Video card, figure card and orange card.", section: "hero", keywords: "hero video",
        fields: [
          ...heroVideo,
          area("videoTitle", "Video card heading", LINE_BREAK, 2), area("videoText", "Video card text"),
          area("statText", "Middle card text"), text("statValue", "Middle card figure"),
          area("statLabel", "Figure label", LINE_BREAK, 2), area("badgeLabel", "Team label", LINE_BREAK, 3),
          text("exploreTitle", "Orange card heading"), text("exploreButton", "Orange card button"),
        ] },
      { id: "client-strip", label: "Moving client names", sub: "The strip under the banner.", section: "clients",
        fields: [text("label", "Label"), lines("names", "Client names", "One name per line. Clear them all to hide the strip.")] },
      { id: "who-we-are", label: "Who we are", sub: "Introduction, photo, vision and mission.", section: "about",
        fields: [area("homeTitle", "Heading", LINE_BREAK, 2), area("homeText", "Text", null, 4), image("homeImage", "Photo"), ...visionFields] },
      { id: "services", label: "Services", sub: "Service cards.", section: "services",
        fields: [
          text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction", null, 4),
          list("stats", "Figures", "figure", [text("value", "Figure"), area("label", "Label", LINE_BREAK, 2)], "The first two are shown."),
          serviceItems,
        ] },
      process,
      { id: "why", label: "Why choose EXA", sub: "Photo and reasons.", section: "why",
        fields: [
          text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"), image("image", "Photo"),
          list("items", "Reasons", "reason", [text("title", "Title"), area("desc", "Text")], "Three line up best with the photo."),
        ] },
      { id: "numbers", label: "By the numbers", sub: "The blue band of figures.", section: "metrics", keywords: "stats counter",
        fields: [text("badge", "Label"), text("title", "Heading"), figures] },
      projectPhotos,
      inProgress,
      calculatorBlock,
      team,
      clientLogos,
      testimonials,
      consultation,
    ],
  },
  {
    id: "about", label: "About Us", path: "/about",
    blocks: [
      banner("about"),
      { id: "story", label: "Our story", sub: "Company story, photo, vision, mission and values.", section: "about",
        fields: [
          text("storyBadge", "Label"), area("storyTitle", "Heading", LINE_BREAK, 2),
          area("storyText", "Text", "Leave an empty line between paragraphs.", 7),
          image("storyImage", "Photo"),
          text("statValue", "Figure on the photo"), text("statLabel", "Figure label"), text("statText", "Figure note"),
          ...visionFields,
          list("points", "Values", "value", [icon(), text("title", "Title"), area("desc", "Text")]),
        ] },
      { id: "md-message", label: "MD's message", sub: "The Managing Director's letter.", section: "leadership", keywords: "ceo director",
        fields: [
          text("messageBadge", "Label"), text("messageTitle", "Heading"),
          text("messageName", "Signed by"), text("messageRole", "Their role"), image("messagePhoto", "Their photo"),
          area("messageText", "Message", "Leave an empty line between paragraphs. Clear it to hide the message.", 14),
        ] },
      { id: "journey", label: "Journey", sub: "The company timeline.", section: "milestones", keywords: "history milestone year",
        fields: [
          text("badge", "Label"), text("title", "Heading"),
          list("items", "Milestones", "milestone", [text("title", "Title"), area("desc", "Text")], "Four fit on one row."),
        ] },
      team,
      clientLogos,
      { id: "sectors-locations", label: "Sectors & locations", sub: "Industries served and where you work.", section: "sectors",
        fields: [
          ...sectorFields,
          text("locationsBadge", "Locations label"), text("locationsTitle", "Locations heading"), area("locationsIntro", "Locations introduction"),
          list("locations", "Locations", "location", [text("city", "City"), text("role", "Tag"), text("note", "Detail")], "The first one is highlighted as the head office."),
        ] },
      { id: "about-numbers", label: "Figures band", sub: "The blue band of figures.", section: "metrics",
        fields: [text("badge", "Label"), text("aboutTitle", "Heading"), figures] },
      faq,
    ],
  },
  {
    id: "solutions", label: "Solutions", path: "/solutions",
    blocks: [
      banner("solutions"),
      { id: "service-list", label: "Service list", sub: "Each service with its highlights.", section: "services",
        fields: [text("badge", "Label"), text("pageTitle", "Heading"), area("pageIntro", "Introduction"), serviceItems] },
      process,
      completed,
      { id: "sectors", label: "Sectors", sub: "Industries you serve.", section: "sectors", fields: sectorFields },
    ],
  },
  {
    id: "solar", label: "Solar", path: "/solar",
    blocks: [
      banner("solar"),
      { id: "systems", label: "System types", sub: "On-grid, hybrid and off-grid cards.", section: "solar",
        fields: [
          text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"),
          list("items", "System types", "system", [icon(), text("tag", "Tag"), text("title", "Title"), area("desc", "Text"), text("note", "Best for")]),
        ] },
      calculatorBlock,
      { id: "solar-numbers", label: "Figures band", sub: "The blue band of figures.", section: "solar",
        fields: [text("metricsBadge", "Label"), text("metricsTitle", "Heading"), ...from("metrics", figures)] },
      featured,
      process,
      { id: "financing", label: "Financing & bank logos", sub: "Payment options and partner banks.", section: "financing", keywords: "installment loan ppa",
        fields: [
          text("title", "Heading"), area("intro", "Introduction", null, 5),
          list("options", "Options", "option", [text("title", "Name"), lines("details", "Points", "One per line.")]),
          text("banksTitle", "Bank logos heading"), ...bankLogos,
        ] },
      partnerLogosBlock,
      faq,
      consultation,
    ],
  },
  {
    id: "projects", label: "Projects", path: "/projects",
    blocks: [banner("projects"), featured, completed, inProgress, projectPhotos, testimonials, consultation],
  },
  {
    id: "contact", label: "Contact Us", path: "/contact",
    blocks: [
      banner("contact"),
      { id: "contact-text", label: "Contact wording", sub: "Headings beside and above the form.", section: "contact",
        fields: [
          text("badge", "Label"), text("title", "Heading"), area("intro", "Introduction"),
          text("careTitle", "Support card heading"), area("careText", "Support card text"),
          text("formTitle", "Form heading"), area("formText", "Form note", null, 2),
        ] },
      contactDetails,
      testimonials,
    ],
  },
  {
    id: "everywhere", label: "Every page", path: "/",
    blocks: [
      contactDetails,
      { id: "footer", label: "Footer & social links", sub: "Company name, footer text and social media.", section: "company",
        keywords: "facebook instagram linkedin youtube tiktok twitter",
        fields: [
          text("name", "Company name"), text("tagline", "Tagline"), area("footerText", "Footer description"),
          text("facebook", "Facebook link", "Leave any social link empty to hide its button."),
          text("linkedin", "LinkedIn link"), text("twitter", "X (Twitter) link"),
          text("instagram", "Instagram link"), text("youtube", "YouTube link"), text("tiktok", "TikTok link"),
        ] },
    ],
  },
];
