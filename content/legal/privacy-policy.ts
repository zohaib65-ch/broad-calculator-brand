import { siteConfig } from "@/config/site";
import type { LegalDocument } from "@/types";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects information when you use this website.`,
  updatedAt: "2026-12-03",
  notice:
    "This privacy policy is a starting template. It must be reviewed and adapted to the services you actually use (for example advertising, analytics and email providers) and to the laws that apply to you and your visitors (such as GDPR, UK GDPR, CCPA/CPRA) before publication. It is not legal advice.",
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `${siteConfig.name} ("we", "us") operates this website at ${siteConfig.url}. If you have questions about this policy, contact us through the contact page or at ${siteConfig.contactEmail}.`,
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: [
        "We aim to collect as little personal information as possible.",
      ],
      list: [
        "Calculator inputs: the pizza calculator runs entirely in your browser. The numbers you enter are not sent to or stored on our servers.",
        "Contact form: if you send us a message, we receive your name, email address, subject and message so we can reply. Messages are stored securely in our database so we can read and reply to them.",
        "Technical data: like most websites, our hosting provider may automatically process technical information such as your IP address, browser type and the pages you visit, for security and to operate the service.",
      ],
    },
    {
      heading: "How we use information",
      paragraphs: ["We use the information described above to:"],
      list: [
        "reply to messages you send us;",
        "keep the website secure, including limiting spam and abuse of the contact form;",
        "understand how the website is used so we can improve it (if analytics are enabled);",
        "show advertising that helps keep the website free (if advertising is enabled).",
      ],
    },
    {
      heading: "Cookies",
      paragraphs: [
        "Cookies are small text files stored on your device. The core features of this website, including the calculator, do not require cookies.",
        "If advertising or analytics services are enabled, those third parties may place and read cookies or use similar technologies (such as web beacons or local storage) on your device. You can block or delete cookies in your browser settings. Doing so will not stop the calculator from working.",
      ],
    },
    {
      heading: "Advertising (Google AdSense)",
      paragraphs: [
        "We may use Google AdSense to display ads. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.",
        "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this and/or other sites on the internet. You can opt out of personalised advertising by visiting Google's Ads Settings (https://adssettings.google.com). You can also opt out of some third-party vendors' use of cookies for personalised advertising by visiting https://www.aboutads.info/choices or, in the EU and UK, https://www.youronlinechoices.eu.",
        "To learn how Google uses information from sites that use its services, see https://policies.google.com/technologies/partner-sites.",
        "Where required by law (for example for visitors in the EEA, UK or Switzerland), we will ask for your consent before personalised ads or non-essential cookies are used, through a certified consent management platform.",
      ],
    },
    {
      heading: "Analytics",
      paragraphs: [
        "If we enable an analytics service, it will collect information about how visitors use the website, such as pages viewed and approximate location, usually in aggregated form. Update this section with the name of the analytics provider you use and a link to its privacy policy.",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: ["We rely on trusted providers to run this website. Depending on configuration these may include:"],
      list: [
        "a hosting provider that serves the website (for example Vercel);",
        "a database provider that stores contact form messages (for example MongoDB Atlas);",
        "Google AdSense for advertising, if enabled;",
        "an analytics provider, if enabled.",
      ],
    },
    {
      heading: "Data retention",
      paragraphs: [
        "We keep contact form messages only as long as needed to respond and for reasonable record-keeping, then delete them. We do not store calculator inputs.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal information, to object to processing and to withdraw consent. To make a request, contact us using the details above. You may also have the right to complain to your local data protection authority.",
      ],
    },
    {
      heading: "Children's privacy",
      paragraphs: [
        "This website is intended for a general audience and is not directed at children under 13. We do not knowingly collect personal information from children.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top of this page shows when it was last changed.",
      ],
    },
  ],
};
