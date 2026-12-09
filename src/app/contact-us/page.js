"use client";
import { buttonClasses } from "@/components/ui";
import InfoCard from "@/components/ui/InfoCard";
import PageHeader from "@/components/page-header";
import {
  ADDRESS_LINES,
  EMAIL,
  PHONE_DISPLAY,
  emailRequestLink,
  whatsappLink,
} from "@/lib/contact";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

export default function ContactUs() {
  return (
    <div>
      <PageHeader eyebrow="संपर्क" title="Contact Us">
        We would love to hear from you! Visit the shop, or reach out using any
        of the methods below.
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <InfoCard icon={<PinIcon />} title="Visit Us">
            <strong className="text-ink">Asawari Prakashan</strong>
            {ADDRESS_LINES.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </InfoCard>

          <InfoCard
            icon={<PhoneIcon />}
            title="Call Us"
            button={
              <a
                href={whatsappLink(
                  "Hello, I would like to request a book. Can you help me?"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses()}
              >
                WhatsApp Us
              </a>
            }
          >
            <a href={`tel:+919422633300`} className="hover:text-saffron">
              {PHONE_DISPLAY}
            </a>
          </InfoCard>

          <InfoCard
            icon={<MailIcon />}
            title="Email Us"
            button={
              <a href={emailRequestLink} className={buttonClasses({ variant: "outline" })}>
                Send Email
              </a>
            }
          >
            <span className="break-all">{EMAIL}</span>
          </InfoCard>
        </div>

        <div className="relative h-96 w-full overflow-hidden rounded-xl border-8 border-white shadow-[0_2px_0_var(--color-line)]">
          <iframe
            title="Map showing Asawari Prakashan in Beed"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d649.7870289268764!2d75.75680631472063!3d18.996597101179344!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc52bf131266631%3A0xaa1f31eba33fb398!2sAsawari%20Publication!5e0!3m2!1sen!2sin!4v1754338233313!5m2!1sen!2sin"
            className="absolute left-0 top-0 h-full w-full"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
