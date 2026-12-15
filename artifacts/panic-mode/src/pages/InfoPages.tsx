import type { ReactNode } from "react";
import { Link } from "wouter";

const LAST_UPDATED = "15 December 2026";
const CONTACT_EMAIL = "mrinmoychoudhury2009@gmail.com";

function Page({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-4 py-7 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <Link href="/" className="text-sm font-semibold hover:text-primary">
            ← Back to Panic Mode
          </Link>
          <span className="rounded border border-primary/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
            Demo version
          </span>
        </header>
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{label}</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">{intro}</p>
          <p className="text-xs text-muted-foreground">Last updated: {LAST_UPDATED}</p>
        </div>
        <div className="space-y-8 text-sm leading-7 text-foreground/90">{children}</div>
        <footer className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-xs font-medium text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <Link href="/about" className="hover:text-foreground">About</Link>
          <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-foreground">Terms of Use</Link>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">Contact</a>
        </footer>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export function AboutPage() {
  return (
    <Page
      label="About the project"
      title="A calmer way to plan revision."
      intro="Panic Mode is an early demo of a browser-based exam revision and study-planning tool. It helps students organise their revision around an upcoming exam and the time they have available."
    >
      <Section title="What this demo can do">
        <ul className="list-disc space-y-1 pl-5">
          <li>Estimate revision workload against the time available before an exam.</li>
          <li>Show a planning indicator: Safe, Risky or Critical.</li>
          <li>Suggest revision activities based on the subject and topics entered.</li>
          <li>Organise subjects, remaining chapters and priorities.</li>
          <li>Generate a study timetable using the daily study hours entered.</li>
          <li>Provide a dashboard and checklist for tracking revision tasks.</li>
          <li>Offer Demo Mode with sample information to explore the workflow.</li>
        </ul>
      </Section>
      <Section title="How it works">
        <p>
          You enter an exam date and time, a subject, chapters remaining, a preparation
          level, daily study hours and optional topics. Panic Mode applies predefined,
          rule-based calculations and recommendation rules. It does not use a machine
          learning model or generative AI service to assess you, and it does not verify
          your entries against an official school or examination-board syllabus.
        </p>
      </Section>
      <Section title="A demo, not an official academic service">
        <p>
          Panic Mode is an independent demonstration project. It is not endorsed by a
          school, teacher, university, coaching centre or examination board. Its workload
          estimates and suggestions are approximate planning aids, not predictions of
          marks, grades, admission or exam results. They may not suit every subject,
          curriculum, learning style or student.
        </p>
        <p>
          Confirm exam dates, syllabus requirements and study priorities with your
          teacher, parent or official examination source. Do not rely on this app as
          your only source of academic guidance.
        </p>
      </Section>
      <Section title="Your wellbeing comes first">
        <p>
          A Risky or Critical indicator describes only the information entered and the
          planner's estimates. It is not a judgement about your ability or your worth.
          Do not sacrifice sleep, meals, rest or necessary breaks to follow a timetable.
          If you feel overwhelmed, pause and speak with a parent, guardian, teacher or
          another trusted adult.
        </p>
      </Section>
      <Section title="For students under 18">
        <p>
          If you are under 18, ask a parent or legal guardian to review this page, the
          Privacy Policy and the Terms of Use with you and supervise your use of this
          demo. The planner does not need your name, phone number, email address, school
          name, student ID, home address or date of birth. Do not enter those details or
          information about another student.
        </p>
        <p>
          This demo does not include an online age-check or a system to verify parental
          consent. A recommendation for parent or guardian supervision is not a method
          of obtaining or verifying statutory consent.
        </p>
      </Section>
      <Section title="Current status and questions">
        <p>
          This is a working demo, not a fully launched student service. It has no user
          accounts, cloud-synced study profiles, paid plans or verified learning-outcome
          results. Study details are saved in the browser on the device being used. See
          the <Link href="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>
          for more information.
        </p>
        <p>
          Questions: <a className="text-primary underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          Please do not email personal or sensitive information about a student.
        </p>
      </Section>
    </Page>
  );
}

export function PrivacyPolicyPage() {
  return (
    <Page
      label="Privacy"
      title="Privacy Policy"
      intro="This policy explains what the current Panic Mode demo does with information entered into the planner, and what information may be received by the website hosting and font providers."
    >
      <Section title="1. About this policy">
        <p>
          Panic Mode is an independently developed demonstration project. This policy
          describes the current version only. It must be updated if the app adds accounts,
          remote storage, analytics, advertising, contact forms or other data-processing
          features.
        </p>
      </Section>
      <Section title="2. Information entered into the planner">
        <p>
          The planner may use study information you choose to enter, such as an exam date
          and time, subject names, chapters remaining, preparation level, daily study
          hours, topics, revision tasks, task dates, priorities and task-completion
          status.
        </p>
        <p>
          The app does not ask you to create an account or provide your name, email,
          phone number, date of birth, school, student number or home address. Do not
          enter those details, passwords, health information or identifying information
          about another person into topic or notes fields.
        </p>
      </Section>
      <Section title="3. Where study information is stored">
        <p>
          In the current version, planner information is processed in your browser and
          saved in that browser's local storage on your device. The app does not send
          these planner entries to a Panic Mode account, app server or cloud database.
          There is no account-based synchronisation or recovery if you change devices
          or clear browser data.
        </p>
        <p>
          Anyone who can access the same browser profile or device may be able to see
          information left in the planner. Avoid entering private study details on a
          shared or public device.
        </p>
        <p>
          To clear saved planner information, use the Reset control in Panic Mode or
          clear this website's storage in your browser settings. This may permanently
          remove your saved study plan.
        </p>
      </Section>
      <Section title="4. Website hosting and technical information">
        <p>
          The website is hosted by GitHub Pages. GitHub states that it logs visitors'
          IP addresses for security purposes. This is technical website-access
          information handled by the hosting provider; it is separate from the study
          plan stored in your browser. Read the{" "}
          <a className="text-primary underline underline-offset-4" href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection" target="_blank" rel="noreferrer">GitHub Pages information</a>
          {" "}and{" "}
          <a className="text-primary underline underline-offset-4" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noreferrer">GitHub Privacy Statement</a>.
        </p>
      </Section>
      <Section title="5. Fonts and external requests">
        <p>
          The site requests the Inter font from Google Fonts. When your browser requests
          font files, Google's servers receive your IP address and technical request
          information needed to deliver them. Google states that the Google Fonts API
          is not used to create end-user profiles or for advertising. Read{" "}
          <a className="text-primary underline underline-offset-4" href="https://fonts.googleblog.com/2022/11/your-privacy-and-google-fonts.html" target="_blank" rel="noreferrer">Google Fonts' privacy explanation</a>.
        </p>
      </Section>
      <Section title="6. Local caching, analytics and advertising">
        <p>
          The website uses a browser service worker to cache a limited set of website
          files for basic loading support. This cache is separate from study information
          saved in local storage. The current demo does not include an analytics
          dashboard, in-app advertising, behavioural advertising, AI service or
          third-party student-data API. The hosting and font requests described above
          still occur.
        </p>
      </Section>
      <Section title="7. Children and students under 18">
        <p>
          The demo may be used by school-age students. If you are under 18, ask a parent
          or legal guardian to review this policy and supervise your use. Do not enter
          a child's name, contact details, school, student number, exact location or
          other information that identifies the child.
        </p>
        <p>
          The current demo does not have online age verification or a process to obtain
          and verify parental consent. This policy is not a mechanism for collecting or
          verifying statutory parental consent. If the service later adds accounts,
          remote storage or other features that process children's personal data,
          those features must receive appropriate legal review and required safeguards
          before launch.
        </p>
      </Section>
      <Section title="8. Support emails">
        <p>
          If you email the project contact, the email address and message you send will
          be handled by the email providers involved so a reply can be sent. Do not
          include personal or sensitive information about a student. Correspondence is
          kept only as long as reasonably needed to respond or meet a legal requirement.
        </p>
      </Section>
      <Section title="9. Your choices and deletion">
        <p>
          You can edit or reset study information in the browser where you entered it.
          The project maintainer cannot remotely view, retrieve or delete planner
          entries that remain only in your browser. For questions about an email you
          sent, contact the address below.
        </p>
      </Section>
      <Section title="10. Changes and contact">
        <p>
          This policy may change if the app, its providers or applicable legal
          requirements change. The revision date appears at the top of this page.
          Privacy questions: <a className="text-primary underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Section>
      <p className="text-xs text-muted-foreground">
        This policy is an informational draft for the current demo, not a legal opinion
        or a guarantee of compliance with every law that may apply.
      </p>
    </Page>
  );
}

export function TermsOfUsePage() {
  return (
    <Page
      label="Terms"
      title="Terms of Use"
      intro="These terms apply to your use of the current Panic Mode demo website. If you are under 18, read them with a parent or legal guardian."
    >
      <Section title="1. About the service">
        <p>
          Panic Mode is an early-stage demonstration of an exam revision and study
          planning tool. The current version is provided for demonstration and personal
          study organisation. It is not an official school, university, examination-board
          or government service.
        </p>
      </Section>
      <Section title="2. Students under 18">
        <p>
          If you are under 18, ask a parent or legal guardian to review these terms and
          the Privacy Policy and supervise your use of the demo. Do not enter your name,
          contact details, school, student number, home address, date of birth or other
          information that identifies you or another student.
        </p>
        <p>
          The current demo does not verify a parent's identity or record legally
          verifiable parental consent. Supervision is a safety recommendation and is
          not a statement that statutory parental consent has been obtained.
        </p>
      </Section>
      <Section title="3. Acceptable use">
        <p>
          You may use the live demo for personal study planning. Do not submit another
          person's personal information, interfere with the website, attempt
          unauthorised access, introduce malicious code or misuse the service. Do not
          suggest that a school or other organisation endorses the app without its
          permission.
        </p>
      </Section>
      <Section title="4. Educational guidance only">
        <p>
          Panic Mode uses predefined rules and estimates. Its Safe, Risky and Critical
          labels are not a measure of intelligence, ability, mental health or future
          exam performance. Recommendations may be incomplete or unsuitable for your
          syllabus, learning needs or exam format.
        </p>
        <p>
          Confirm exam dates, syllabus content and academic requirements with your
          teacher or an official source. The app does not guarantee better marks,
          grades, admission, syllabus completion or any particular result. It is not a
          substitute for a teacher, parent, tutor or professional support.
        </p>
        <p>
          Do not sacrifice sleep, meals, exercise or rest to follow a generated
          timetable. Change or stop any plan that is not healthy or practical for you.
        </p>
      </Section>
      <Section title="5. Accounts, fees and availability">
        <p>
          The current demo does not require registration, offer paid plans or process
          payments. Features may be changed, paused or removed as the project develops.
          We do not promise uninterrupted availability, permanent storage or
          compatibility with every device and browser.
        </p>
      </Section>
      <Section title="6. Your study information">
        <p>
          Study details are saved locally in your browser as explained in the{" "}
          <Link href="/privacy" className="text-primary underline underline-offset-4">Privacy Policy</Link>.
          You are responsible for the information you enter and for clearing it from a
          shared device. Do not enter identifying or sensitive personal information.
        </p>
      </Section>
      <Section title="7. Ownership and third-party components">
        <p>
          The Panic Mode name, original app design, original written content and project
          materials are owned by the project maintainer or used with permission, unless
          stated otherwise. Access to the live demo does not transfer ownership or
          permit copying, repackaging, redistribution or commercial resale of original
          project materials.
        </p>
        <p>
          The app uses third-party open-source libraries and external services. Those
          components remain subject to their own licences and provider policies. These
          terms do not remove rights granted by an applicable third-party licence.
        </p>
      </Section>
      <Section title="8. Demo provided as available">
        <p>
          The demo is provided in its current demonstration state. To the fullest extent
          permitted by applicable law, no promise is made that calculations,
          recommendations, schedules or availability will be error-free or suitable
          for every purpose. Nothing in these terms excludes a consumer right or
          liability that cannot lawfully be excluded.
        </p>
      </Section>
      <Section title="9. Responsibility">
        <p>
          You remain responsible for checking important academic information and
          deciding whether a suggested plan is suitable. To the fullest extent permitted
          by applicable law, the project maintainer is not responsible for indirect loss
          arising from reliance on an estimate, missed exam information, an unsuitable
          timetable, loss of data stored only in your browser or temporary website
          unavailability. This section does not limit liability that applicable law
          does not allow to be limited.
        </p>
      </Section>
      <Section title="10. Third-party providers">
        <p>
          The site is hosted through GitHub Pages and requests fonts from Google Fonts.
          Those providers operate under their own terms and privacy notices. The
          project maintainer does not control external sites linked from this demo.
        </p>
      </Section>
      <Section title="11. Changes, law and contact">
        <p>
          These terms may be updated when the project or applicable requirements change.
          The revision date appears at the top of this page. These terms are governed by
          the laws of India, subject to mandatory rights that apply under applicable
          law. Courts with competent jurisdiction in India may hear disputes, subject
          to applicable law.
        </p>
        <p>
          Questions about these terms: <a className="text-primary underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Section>
      <p className="text-xs text-muted-foreground">
        These terms are an informational draft for the current demo, not legal advice or
        a guarantee that all legal obligations have been met.
      </p>
    </Page>
  );
}
