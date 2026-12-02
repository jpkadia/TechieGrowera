import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui';
import { pageMetadata, site } from '@/lib/site';

export const metadata = pageMetadata(
  'Terms & Conditions',
  'Terms and conditions governing the use of Techie Growera website, project enquiries, service scopes, and intellectual property.',
  '/terms',
  true,
);

export default function Terms() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Terms', href: '/terms' }]} />
          <h1>Terms &amp; conditions</h1>
          <p>Last updated: 28 September 2026</p>
        </div>
      </section>
      <article className="section container legal prose">
        <h2>1. Agreement to Terms</h2>
        <p>
          These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the Techie Growera website
          located at <Link href="/">https://www.techiegrowera.tech</Link>, operated by Techie Growera (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
          or &ldquo;our&rdquo;), an independent digital agency studio founded by Parth Kadiya and Kush Kadia in Ahmedabad,
          Gujarat, India.
        </p>
        <p>
          By browsing, accessing, or using this website, you confirm that you have read, understood, and agreed to be bound
          by these Terms. If you do not agree with any part of these Terms, you must discontinue using the website.
        </p>

        <h2>2. Scope of Services</h2>
        <p>
          Techie Growera specializes in providing digital and creative services to businesses and professionals, including:
        </p>
        <ul>
          <li><strong>Website Development:</strong> Responsive corporate websites, Next.js web applications, high-converting landing pages, and frontend engineering.</li>
          <li><strong>Search Engine Optimization (SEO):</strong> Technical SEO audits, on-page optimization, content architecture, and search performance improvements.</li>
          <li><strong>Graphic Design:</strong> Brand visual identities, logos, marketing design collateral, and digital brand assets.</li>
          <li><strong>Video Editing:</strong> Short-form reels, promotional product videos, and digital video post-production.</li>
          <li><strong>Social Media Management:</strong> Content planning, calendar scheduling, creative design, and channel growth management.</li>
          <li><strong>Digital Marketing &amp; Strategy:</strong> Multi-channel digital marketing roadmaps and brand positioning.</li>
          <li><strong>Meta Advertising:</strong> Paid advertising campaign architecture, creative testing, and audience optimization on Facebook and Instagram.</li>
        </ul>

        <h2>3. Enquiries and Non-Binding Exploratory Communications</h2>
        <p>
          Information provided on this website, service descriptions, estimated timeframes, and responses provided by our
          on-site AI chat assistant are for general informational and exploratory discussion purposes only:
        </p>
        <ul>
          <li>
            Submitting a project enquiry or receiving an initial response does <strong>not</strong> create a binding
            commercial agreement, service contract, or obligation on either party.
          </li>
          <li>
            Formal client engagements commence only upon mutual execution or written acceptance of a formal Project
            Proposal, Statement of Work (SOW), or written service agreement that explicitly specifies deliverables,
            milestones, pricing, payment schedules, and revision limits.
          </li>
        </ul>

        <h2>4. Portfolio, Demos, and Self-Initiated Concept Work</h2>
        <p>
          Our portfolio showcases a combination of completed client assignments, self-initiated design concepts, technical
          prototype builds, and interactive engineering demonstrations created by our founders:
        </p>
        <ul>
          <li>
            <strong>Demonstration Concepts and Prototypes:</strong> Projects identified as demo concepts, self-initiated
            product showcases, or preview builds (such as external sample portals hosted on GitHub Pages or Vercel preview
            environments) are created strictly to illustrate technical capabilities, UI/UX aesthetics, and modern code
            architecture.
          </li>
          <li>
            <strong>No Fictitious Client Claims or Endorsements:</strong> Illustrative demonstration projects do not represent
            commercial sponsorships, verified endorsements, paid client engagements, or proven business metrics of any
            third-party company, hospital, brand, or individual practitioner referenced, unless specifically governed by a
            verified client contract.
          </li>
          <li>
            <strong>Trademarks:</strong> Third-party product names, logos, or brand marks referenced in demonstration or
            case-study materials remain the intellectual property of their respective owners.
          </li>
        </ul>

        <h2>5. No Guaranteed Marketing or Commercial Outcomes</h2>
        <p>
          While Techie Growera adheres to modern technical best practices, industry standards, and data-backed creative
          strategies, marketing outcomes depend on numerous external variables beyond any agency&rsquo;s control:
        </p>
        <ul>
          <li>
            Third-party search engine algorithms (e.g. Google core updates and ranking volatility), advertising platform
            auction dynamics and costs (e.g. Meta Ads CPMs and algorithm changes), competitor activity, and broader market
            conditions cannot be unilaterally governed.
          </li>
          <li>
            Accordingly, Techie Growera does <strong>not</strong> make speculative or guaranteed promises of specific search
            engine ranking positions (such as &ldquo;guaranteed #1 ranking on Google&rdquo;), viral social media reach, fixed
            lead volumes, or guaranteed financial revenues. Professional deliverables are strictly defined by technical and
            creative execution agreed in project contracts.
          </li>
        </ul>

        <h2>6. Intellectual Property Rights</h2>
        <ul>
          <li>
            <strong>Website Content and Branding:</strong> All original website design, code, graphics, logos, copy, and visual
            materials on this website are the proprietary intellectual property of Techie Growera and its founders. Unauthorized
            copying, reproduction, scraping, or commercial exploitation is strictly prohibited without prior written consent.
          </li>
          <li>
            <strong>Client Project Deliverables:</strong> For formal client projects, intellectual property ownership and
            usage rights for custom deliverables (e.g. codebases, designs, video files) are transferred to the client upon
            full and final payment of agreed fees, in accordance with the specific project agreement.
          </li>
          <li>
            <strong>Portfolio Showcase Rights:</strong> Unless otherwise agreed in a signed Non-Disclosure Agreement (NDA),
            Techie Growera reserves the right to showcase non-confidential deliverables in its professional portfolio and
            case studies.
          </li>
        </ul>

        <h2>7. Client Responsibilities for Contracted Work</h2>
        <p>When you engage Techie Growera for a commercial project, you agree to:</p>
        <ul>
          <li>Provide required text, assets, branding guidelines, and feedback within agreed timeframes.</li>
          <li>Ensure that all materials and data provided to Techie Growera do not violate any third-party intellectual property rights, privacy rights, or applicable laws.</li>
          <li>Adhere to agreed payment milestones and schedules specified in your project agreement.</li>
        </ul>

        <h2>8. Acceptable Use and Security</h2>
        <p>
          You agree to use this website only for legitimate, lawful purposes. You must not:
        </p>
        <ul>
          <li>Attempt to gain unauthorized access to restricted or administrative areas of the website, server infrastructure, API endpoints, or database clusters.</li>
          <li>Submit malicious code, viruses, automated spam, or abusive messages through our contact form or AI chat assistant.</li>
          <li>Circumvent or attempt to tamper with security controls, authentication mechanisms, or API rate limits.</li>
          <li>Use automated bots, spiders, or scrapers to extract website content or proprietary code without permission.</li>
        </ul>

        <h2>9. Disclaimer of Warranties</h2>
        <p>
          This website is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind,
          either express or implied. While we strive to ensure accuracy, security, and uptime, Techie Growera does not warrant
          that the website will always be uninterrupted, error-free, completely immune to external cyber disruptions, or free
          from temporary delays, interruptions, maintenance periods, or availability issues associated with hosting or third-party infrastructure.
        </p>

        <h2>10. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law in India, Techie Growera, its founders (Parth Kadiya and Kush
          Kadia), and associated collaborators shall not be liable for any direct, indirect, incidental, special, punitive,
          or consequential damages arising out of your access to, use of, or inability to use this website, or your reliance
          on any information presented on the website.
        </p>

        <h2>11. External Links and Third-Party Platforms</h2>
        <p>
          Our website may contain links to external websites, including client websites, social media channels, and
          demonstration repositories (e.g. GitHub Pages). We do not control or endorse the content, policies, or practices
          of external third-party sites and accept no responsibility or liability for them.
        </p>

        <h2>12. Governing Law and Jurisdiction</h2>
        <p>
          These Terms and Conditions shall be governed by, construed, and enforced in accordance with the laws of India.
          Any dispute, controversy, or claim arising out of or in connection with these Terms or the use of this website
          shall be subject to the exclusive jurisdiction of the competent courts in Ahmedabad, Gujarat, India.
        </p>

        <h2>13. Modifications to Terms</h2>
        <p>
          We reserve the right to revise and update these Terms at any time. Any changes will be posted directly on this
          page with an updated &ldquo;Last updated&rdquo; date. Your continued use of the website following any update signifies
          your acceptance of the revised Terms.
        </p>

        <h2>14. Contact Information</h2>
        <p>
          For any questions, legal notices, or feedback regarding these Terms and Conditions, please contact us:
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
