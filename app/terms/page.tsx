import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/Legal";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms and conditions for using the TechArima website.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: LegalSection[] = [
  {
    h: "Ownership of content",
    body: [
      "The material contained in this website is copyrighted and owned by TechArima, together with any other intellectual property rights in such material, unless otherwise indicated. All rights reserved.",
      "All content on this site is the exclusive property of TechArima. The software, text, images, graphics, video and audio used on this site belong to TechArima. No material from this site may be copied, modified, reproduced, republished, uploaded, transmitted, posted or distributed in any form without prior written permission from TechArima. All rights not expressly granted here are reserved. Unauthorized use of the materials on this site may violate copyright, trademark and other applicable laws, and could result in criminal or civil penalties.",
    ],
  },
  {
    h: "Acceptance of the terms",
    body: [
      "These terms and conditions are deemed to have been accepted by the user on use of the website techarima.com. Please read them carefully before you use the services of this site.",
      "By using the site, you agree to follow and be bound by these terms concerning your use of the site. TechArima may revise the Terms of Use at any time without notice to you. Areas of the site may have different terms of use posted. If there is a conflict between these terms and the terms posted for a specific area of the site, the latter has precedence for your use of that area.",
    ],
  },
  {
    h: "Access and termination",
    body: [
      "TechArima may terminate a user's access at any time for any reason. The provisions regarding disclaimer of warranty, accuracy of information and indemnification survive such termination. TechArima may monitor access to the site.",
    ],
  },
  {
    h: "Downloads and your systems",
    body: [
      "TechArima has no responsibility for any damage to a user's computer system or loss of data that results from the download of any content, materials or information from the site.",
    ],
  },
  {
    h: "Changes to the site and terms",
    body: [
      "TechArima may change or discontinue any aspect of its website at any time, including its content or features. TechArima reserves the right to change the terms and conditions that apply to use of the site. Such changes are effective immediately upon notice, which is placed on the site.",
    ],
  },
  {
    h: "AI assistant",
    body: [
      "Arima AI is an AI assistant and can make mistakes. Its answers are general information about TechArima and its products, not a contract, quote or commitment. Please confirm important details with the TechArima team.",
    ],
  },
  {
    h: "Limitation of liability",
    body: [
      "In no event will DigitalQ be liable for damages of any kind, including without limitation direct, incidental or consequential damages (including, but not limited to, damages for lost profits, business interruption and loss of programs or information) arising out of the use of or inability to use TechArima's website, or any information provided on the website, or any claim attributable to errors, omissions or other inaccuracies or interpretations thereof. Some jurisdictions do not allow the limitation or exclusion of liability, so some of the above limitations may not apply to the user.",
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms"
      intro="The terms for using the TechArima website."
      sections={SECTIONS}
    />
  );
}
