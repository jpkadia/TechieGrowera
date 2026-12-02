import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui';
import { pageMetadata, site } from '@/lib/site';

export const metadata = pageMetadata(
  'Privacy Policy',
  'How Techie Growera collects, uses, protects, and retains project enquiry information, AI chat interactions, and website analytics.',
  '/privacy-policy',
  true,
);

export default function Privacy() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Privacy policy', href: '/privacy-policy' }]} />
          <h1>Privacy policy</h1>
          <p>Last updated: 28 September 2026</p>
        </div>
      </section>
      <article className="section container legal prose">
        <h2>1. Overview and Business Identity</h2>
        <p>
          Techie Growera (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is an independent digital agency
          studio co-founded by Parth Kadiya and Kush Kadia, operating from Ahmedabad, Gujarat, India. This Privacy
          Policy explains transparently how we collect, process, store, and safeguard your personal information when you
          visit our website (<Link href="/">https://www.techiegrowera.tech</Link>), interact with our on-site AI chat assistant, or submit
          a project enquiry.
        </p>
        <p>
          We respect your privacy and are committed to handling your personal data responsibly. We do not sell, rent,
          or trade personal information to third-party data brokers or marketing lists.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          We only collect personal information that is directly necessary to communicate with you, evaluate your project
          requirements, provide our services, maintain security, and monitor website operations:
        </p>
        <ul>
          <li>
            <strong>Project Enquiries:</strong> When you submit a project enquiry via our{' '}
            <Link href="/contact">contact form</Link>, we collect your full name, business name (optional), email address, phone number, selected service category, and project
            description. At the time of submission, we also capture the submission timestamp and technical environment
            details (IP address, operating system, browser, and device category) to protect against automated spam and abuse.
          </li>
          <li>
            <strong>Interactive AI Chatbot:</strong> When you interact with our on-site AI chat assistant, we process
            the text messages you enter. The chat feature generates an ephemeral session identifier stored in your
            browser&rsquo;s local storage (<code>tg_chat_session_id</code>) and records your IP address, device, operating
            system, browser, and message timestamps to provide contextual responses.
          </li>
          <li>
            <strong>Internal Website Analytics:</strong> To understand how visitors navigate our website and identify
            popular content, we generate a random client-side visitor identifier stored in local storage (<code>tg_visitor_id</code>).
            We log page paths visited (capped at the last 30 page views), traffic sources (HTTP referrer such as Google
            Search or direct links), device category, operating system, browser, and IP address. Automated search engine
            crawlers and bots are excluded from our analytics.
          </li>
          <li>
            <strong>Optional Google Analytics:</strong> If Google Analytics is enabled on our website, it loads only if
            you explicitly choose &ldquo;Allow analytics&rdquo; in our consent notice. If you decline, Google Analytics
            scripts and cookies remain completely inactive.
          </li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>Your information is used strictly for legitimate business and operational purposes:</p>
        <ul>
          <li>To review your project requirements, communicate with you by phone or email, and prepare tailored proposals.</li>
          <li>To operate and provide real-time responses through our AI chat assistant regarding our services.</li>
          <li>To maintain platform security, detect and prevent spam, enforce API rate limits, and protect against unauthorized access.</li>
          <li>To analyze general website traffic patterns, referral sources, and user journeys so we can optimize site usability.</li>
        </ul>

        <h2>4. Third-Party Infrastructure and Data Processors</h2>
        <p>
          To deliver a modern, secure, and resilient web experience, we rely on established cloud infrastructure providers:
        </p>
        <ul>
          <li>
            <strong>Vercel Inc. (USA):</strong> Hosts our frontend Next.js web application, global content delivery network (CDN),
            and edge API routes.
          </li>
          <li>
            <strong>Render Services, Inc. (USA):</strong> Hosts our backend Node.js and Express REST API services.
          </li>
          <li>
            <strong>MongoDB Atlas / MongoDB, Inc. (USA):</strong> Provides encrypted cloud database storage where enquiry
            records, chat logs, and analytics data are hosted.
          </li>
          <li>
            <strong>Google LLC (USA):</strong> Provides the Google Gemini API used server-side to interpret user queries
            and generate intelligent responses for our on-site AI chat assistant. If you consent to optional analytics,
            Google Analytics may also process aggregated browsing events.
          </li>
        </ul>
        <p>
          Each provider processes technical data solely to deliver their respective hosting, storage, and computing services
          under stringent industry-standard data security and confidentiality protocols.
        </p>

        <h2>5. Cookies and Local Storage Technologies</h2>
        <p>
          Our public website does not use intrusive third-party advertising or cross-site tracking cookies. We primarily use
          HTML5 <code>localStorage</code> within your browser for functional operations:
        </p>
        <ul>
          <li>
            <code>tg_visitor_id</code>: A persistent random identifier used by our first-party analytics to track page navigation.
          </li>
          <li>
            <code>tg_chat_session_id</code>: Keeps your chat widget conversation intact as you move between different pages of our website.
          </li>
          <li>
            <code>tg-analytics-consent</code>: Stores your preference regarding optional Google Analytics (accepted or declined).
          </li>
        </ul>
        <p>
          You can clear your browser storage or adjust your analytics preference at any time using the &ldquo;Cookie settings&rdquo;
          button available when analytics is configured.
        </p>

        <h2>6. Data Retention and Automated Purging</h2>
        <p>We do not store your personal information longer than necessary:</p>
        <ul>
          <li>
            <strong>Visitor Analytics Logs:</strong> Automatically expired and permanently purged from our database after{' '}
            <strong>60 days</strong> via an automated database Time-To-Live (TTL) index.
          </li>
          <li>
            <strong>AI Chatbot Conversations:</strong> Automatically expired and permanently purged from our database after{' '}
            <strong>60 days</strong> via an automated database Time-To-Live (TTL) index.
          </li>
          <li>
            <strong>Project Enquiries (Contact Leads):</strong> Retained in our database for up to <strong>24 months</strong>{' '}
            for ongoing client communication, legitimate project history, and customer relationship management, or until you
            request deletion.
          </li>
          <li>
            <strong>Security Rate-Limiting Records:</strong> Automatically expire and are cleared within minutes or hours.
          </li>
        </ul>

        <h2>7. Data Security</h2>
        <p>
          We implement rigorous technical safeguards to protect your personal information, including end-to-end TLS / HTTPS
          encryption for all data transmitted between your browser and our servers, strict server-side schema validation (Zod)
          and input sanitization to prevent malicious injection attacks, private reverse-proxy token verification between
          our frontend and backend, and automated rate limiting to protect our API endpoints.
        </p>

        <h2>8. Your Rights and Choices</h2>
        <p>
          Depending on your location, you have rights regarding your personal information. You may:
        </p>
        <ul>
          <li>Request a copy of the personal information you submitted to us.</li>
          <li>Request correction or updating of any inaccurate or outdated contact information.</li>
          <li>Request permanent deletion or erasure of your contact enquiry details from our active database.</li>
          <li>Opt out of optional analytics tracking or reset your local storage at any time through your browser settings.</li>
        </ul>
        <p>
          To make any data request, email us directly at <a href={`mailto:${site.email}`}>{site.email}</a>. We respond to
          all legitimate requests promptly without charging any fee.
        </p>

        <h2>9. Children&rsquo;s Privacy</h2>
        <p>
          This website and our professional services are intended for business owners, corporate representatives, and
          individuals aged 18 and older. We do not knowingly solicit or collect personal information from minors.
        </p>

        <h2>10. Updates to This Policy</h2>
        <p>
          We may update this Privacy Policy periodically to reflect technological, operational, or legal changes. Any updates
          will be posted directly on this page with a revised &ldquo;Last updated&rdquo; date.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please reach
          out to us:
        </p>
        <p>
          <strong>Techie Growera</strong>
          <br />
          Co-Founders: Parth Kadiya &amp; Kush Kadia
          <br />
          Location: Ahmedabad, Gujarat, India
          <br />
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Phone: {site.phones.join(' / ')}
          <br />
          Website: <Link href="/">https://www.techiegrowera.tech/</Link>
        </p>
      </article>
    </>
  );
}
