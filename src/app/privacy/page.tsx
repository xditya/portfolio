import type { Metadata } from "next";
import type { ReactNode } from "react";
import s from "./page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Aditya's apps and tools handle data received through Google sign-in and Google APIs.",
};

const EFFECTIVE = "30 November 2026";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-u">
      {children}
    </a>
  );
}

// Legal copy. Never reworded here; the numbering is a real sequence.
const SECTIONS: { title: string; body: ReactNode }[] = [
  {
    title: "Data we access",
    body: (
      <>
        <p>
          When you connect your Google account, the App accesses only the data covered by the
          permissions (scopes) shown on the Google consent screen. For example, this can include
          basic channel or profile information, or the ability to upload content on your behalf.
          The App also receives OAuth access and refresh tokens from Google so it can perform those
          actions.
        </p>
        <p>The App does not access anything beyond the permissions you approve.</p>
      </>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul role="list">
        <li>
          Only to provide the App&apos;s features that you asked for, such as uploading content to
          your account and confirming that it worked.
        </li>
        <li>We do not sell, rent or share your data.</li>
        <li>We do not use it for advertising, profiling or tracking.</li>
        <li>We do not use it to train generalized AI or machine learning models.</li>
      </ul>
    ),
  },
  {
    title: "Google API Services: Limited Use",
    body: (
      <>
        <p className={s.callout}>
          The App&apos;s use and transfer to any other app of information received from Google APIs
          will adhere to the{" "}
          <Ext href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </Ext>
          , including the Limited Use requirements.
        </p>
        <p>
          If the App uses YouTube API Services, you agree to the{" "}
          <Ext href="https://www.youtube.com/t/terms">YouTube Terms of Service</Ext>. Google&apos;s
          handling of your data is described in the{" "}
          <Ext href="https://policies.google.com/privacy">Google Privacy Policy</Ext>.
        </p>
      </>
    ),
  },
  {
    title: "Storage and security",
    body: (
      <p>
        Tokens and any working files are stored only on the private server that runs the App. Only
        the App and its operator can access them. All communication with Google uses encrypted
        HTTPS. Temporary files are deleted once they have been processed.
      </p>
    ),
  },
  {
    title: "Sharing",
    body: (
      <p>
        Your data is not shared with third parties. The only exceptions are sending content to
        Google services as part of the App&apos;s function, and disclosure when the law requires it.
      </p>
    ),
  },
  {
    title: "Retention and deletion",
    body: (
      <ul role="list">
        <li>Data is kept only while your account stays connected to the App.</li>
        <li>
          You can revoke access at any time from{" "}
          <Ext href="https://myaccount.google.com/connections">
            Google Account → Third-party connections
          </Ext>
          . Revoking access makes the stored tokens useless immediately.
        </li>
        <li>
          To have all stored data deleted, contact us through the details below. Deletion happens
          within 7 days.
        </li>
      </ul>
    ),
  },
  {
    title: "Cookies",
    body: <p>The App does not use cookies, analytics or tracking technologies.</p>,
  },
  {
    title: "Children",
    body: <p>The App is not directed at children under 13.</p>,
  },
  {
    title: "Changes",
    body: <p>Any updates will be posted on this page with a new effective date.</p>,
  },
  {
    title: "Contact",
    body: (
      <p>
        Aditya: <Ext href="https://xditya.me">xditya.me</Ext> ·{" "}
        <Ext href="https://github.com/xditya">github.com/xditya</Ext>
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <div className={`container-x ${s.page}`}>
      <header className={s.head}>
        <h1 className="display-lg">Privacy</h1>
        <p className={`body-lg ${s.lede}`}>Effective {EFFECTIVE}</p>
      </header>

      <p className={`body-lg ${s.intro}`}>
        This policy covers the apps and tools built and operated by Aditya (
        <Ext href="https://github.com/xditya">xditya</Ext>) that use Google sign-in or Google APIs
        (&ldquo;the App&rdquo;). It explains what data the App accesses, how it is used, and how
        you can remove it.
      </p>

      {/* role="list" because list-style: none drops the list semantics in Safari */}
      <ol className={s.list} role="list">
        {SECTIONS.map(({ title, body }, i) => (
          <li key={title} className={s.clause}>
            <span className={`mono-sm ${s.num}`} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className={s.title}>{title}</h2>
              <div className={`body-lg ${s.body}`}>{body}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
