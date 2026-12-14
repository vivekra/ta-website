import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How TechArima collects, uses and protects information on techarima.com and through the ArimaAI assistant.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: LegalSection[] = [
  {
    h: "What we collect",
    body: [
      "TechArima uses cookies, IP addresses and browser information. This information gives us insight into how effective certain areas of our website are to users and how we might improve it.",
      "We collect the information you provide when you send us an email, when you register, and when you ask our team to contact you.",
    ],
  },
  {
    h: "ArimaAI chat and voice",
    body: [
      "ArimaAI is an AI assistant. Chat messages and voice calls go through a real-time communication service (LiveKit) to the same AI assistant, which produces the replies. If that service is unavailable, chat messages are sent to an AI service directly. During a voice call the service handles your microphone audio.",
      "Please do not share passwords, card numbers or other sensitive data with the assistant. If you ask for a callback, the name and the email or phone number you give are passed to the TechArima team so they can contact you.",
    ],
  },
  {
    h: "Sharing collected information",
    body: [
      "TechArima shares information with our partners only for the sole purpose of better supporting our current and future customers.",
    ],
  },
  {
    h: "Third-party sites",
    body: [
      "Other websites that you reach through our site may collect personally identifiable information about you. TechArima does not share your personal information with those websites and is not responsible for their privacy practices. Please check the privacy policy of those sites.",
    ],
  },
  {
    h: "Security",
    body: [
      "No site can guarantee that data transmission over the Internet is 100% secure. However, this website has security measures in place to protect against the loss, misuse and alteration of the information under our control.",
    ],
  },
  {
    h: "Your consent to this policy",
    body: [
      "By using this website, you agree to this Privacy Policy. This policy appears in its completed form and supersedes any earlier version. It is subject to change without notice, and updates will be posted here. This Privacy Policy is effective January 1, 2021.",
    ],
  },
  {
    h: "Questions or suggestions",
    body: [
      <>If you have questions or suggestions about this privacy policy, please <Link href="/contact" className="text-brand-text underline underline-offset-4">contact us</Link> or email <a href={`mailto:${SITE.email}`} className="text-brand-text underline underline-offset-4">{SITE.email}</a>.</>,
    ],
  },
];

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="What we collect when you use techarima.com or talk to ArimaAI, and how we handle it."
      sections={SECTIONS}
    />
  );
}
