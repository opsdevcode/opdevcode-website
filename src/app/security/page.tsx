import type { Metadata } from 'next'
import Link from 'next/link'
import PageFrame from '@/components/PageFrame'
import MaturityMeta from '@/components/MaturityMeta'
import { ProductMark } from '@/components/BrandMark'
import { products, type ProductSlug } from '@/lib/products'
import { pageMeta } from '@/lib/seo'
import { CONTACT_EMAIL, SECURITY_REPORT_EMAIL } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Security and trust',
  description:
    'What OpsDevCode operates in hosted deployments, what customers run in self-hosted deployments, the practices we can verify, and how to report a vulnerability privately.',
  path: '/security',
})

const deploymentByProduct: Record<ProductSlug, { hosted: string; selfHosted: string }> = {
  mint: {
    hosted: 'No hosted service in preview. Mint runs locally.',
    selfHosted: 'Not applicable. Installed locally.',
  },
  repave: {
    hosted: 'Public site. Early access is invitation-based.',
    selfHosted: 'A Helm chart and container images are documented. License terms are not published here.',
  },
  overpass: {
    hosted: 'Public site. In development. A hosted data store is not documented on this page.',
    selfHosted: 'No self-hosted install documented yet.',
  },
  toll: {
    hosted: 'Public site. In development. Not generally available.',
    selfHosted: 'No self-hosted install documented yet.',
  },
  dispatch: {
    hosted:
      'Public site. Emerging. A hosted assistant, where offered, runs in Repave. That is specific to the assistant, not a requirement to adopt every product.',
    selfHosted: 'No self-hosted install documented yet.',
  },
  lantern: {
    hosted:
      'Static site at lantern.opsdevco.de. The public lab is a fixture and does not run a model. OpsDevCode does not train models on customer interactions.',
    selfHosted: 'No self-hosted install documented yet.',
  },
}

const comparisonRows = [
  { key: 'hosted', label: 'Hosted access' },
  { key: 'selfHosted', label: 'Self-hosted' },
] as const

export default function SecurityPage() {
  return (
    <PageFrame>
      <section className="section" id="security">
        <p className="rail-label">Trust</p>
        <h1 className="page-title">Security and trust</h1>
        <p className="lede">
          What OpsDevCode runs, what you run yourself, the practices we can point to in our
          repositories, and how to report a vulnerability privately. Products stay independent.
          Where a control depends on the product or the deployment, this page says so. OpsDevCode
          does not train models on customer interactions.
        </p>
      </section>

      <section className="section" id="responsibility">
        <h2 className="section-title">Who runs what</h2>
        <div className="product-page-grid">
          <div>
            <h2>Hosted deployments</h2>
            <p>
              Where a product is offered as a hosted site, OpsDevCode operates that site’s DNS and
              TLS. The company site and Lantern are static sites. Other products do not share one
              runtime. A control on one product is not a control on another.
            </p>
            <p>
              Customers are responsible for the people and accounts they grant access to, the
              repositories and GitHub App permissions they connect, and the data they choose to
              send.
            </p>
          </div>
          <div>
            <h2>Self-hosted deployments</h2>
            <p>
              Where a product documents self-hosting, you run it in your own environment. For Repave,
              the documented install is a Helm chart and container images. You keep the database,
              identity provider, secrets, network policy, backups, and upgrades. Customer data in a
              self-hosted install stays in that environment.
            </p>
            <p>
              Access control, tenancy, network exposure, and logging are set by whoever operates a
              self-hosted install. Review the product documentation that ships with the install
              before you expose it.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="practices">
        <h2 className="section-title">Practices across OpsDevCode</h2>
        <ul>
          <li>
            Source code lives in GitHub repositories. Changes go through pull requests, and the
            company site runs lint, type checks, unit tests, and an accessibility check on every
            pull request.
          </li>
          <li>
            Dependency updates for npm packages and GitHub Actions are proposed automatically with
            Dependabot in each product repository.
          </li>
          <li>
            The company site is a static export. It has no server-side application code, no user
            accounts, and no login.
          </li>
          <li>
            The company site is served over HTTPS and sends Strict-Transport-Security and
            Content-Security-Policy headers.
          </li>
          <li>
            Site analytics are self-hosted and do not use analytics cookies or session replay.
          </li>
          <li>
            Repave pins third-party GitHub Actions to full commit SHAs and checks those pins in CI.
            Its engine and operator images pin their base images by digest.
          </li>
          <li>Releases are tagged on GitHub with release notes.</li>
        </ul>
      </section>

      <section className="section" id="products">
        <h2 className="section-title">What varies by product and deployment</h2>
        <p>
          Access control, tenancy, network exposure, and data handling are configured per product
          and per deployment. Do not assume a control in one product applies to another. Ask for the
          configuration of the specific deployment you plan to use.
        </p>
        <div className="compare-wrap">
          <table className="compare">
            <caption className="visually-hidden">Product status and deployment options</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">Dimension</span>
                </th>
                {products.map((p) => (
                  <th key={p.slug} scope="col">
                    <Link href={p.href} className="compare-product">
                      <ProductMark slug={p.slug} className="compare-product-mark" />
                      {p.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Status</th>
                {products.map((p) => (
                  <td key={p.slug}>
                    <MaturityMeta index={p.maturityIndex} label={p.maturityLabel} />
                  </td>
                ))}
              </tr>
              {comparisonRows.map((row) => (
                <tr key={row.key}>
                  <th scope="row">{row.label}</th>
                  {products.map((p) => (
                    <td key={p.slug}>{deploymentByProduct[p.slug][row.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compare-stack">
          {products.map((p) => (
            <article key={p.slug} className="compare-band">
              <h2>
                <Link href={p.href} className="compare-product">
                  <ProductMark slug={p.slug} className="compare-product-mark" />
                  {p.name}
                </Link>
              </h2>
              <dl>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <MaturityMeta index={p.maturityIndex} label={p.maturityLabel} />
                  </dd>
                </div>
                {comparisonRows.map((row) => (
                  <div key={row.key}>
                    <dt>{row.label}</dt>
                    <dd>{deploymentByProduct[p.slug][row.key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="report">
        <h2 className="section-title">Report a vulnerability</h2>
        <p>
          Report suspected vulnerabilities privately by email to{' '}
          <a href={`mailto:${SECURITY_REPORT_EMAIL}`}>{SECURITY_REPORT_EMAIL}</a>. Do not open a
          public GitHub issue for a vulnerability.
        </p>
        <p>Include:</p>
        <ul>
          <li>A description of the issue and its impact.</li>
          <li>Steps to reproduce, or a proof of concept where possible.</li>
          <li>The product, version, commit, or image affected.</li>
          <li>Whether the issue is already public or shared with anyone else.</li>
        </ul>
        <p>
          Please give us a reasonable window to fix the issue before public disclosure, and tell us
          the date you plan to disclose.
        </p>
      </section>

      <section className="section" id="updates">
        <h2 className="section-title">How security updates are shared</h2>
        <p>
          Security fixes ship as new releases of the affected product. Release notes describe the
          change. We do not yet publish a public security advisory list.
        </p>
      </section>

      <section className="section" id="not-covered">
        <h2 className="section-title">What this page does not cover</h2>
        <p>
          We do not hold a SOC 2 report or other compliance certification, and we do not publish
          third-party audit or penetration test reports. Commitments for a specific deployment are
          set in the agreement for that deployment.
        </p>
        <p>
          Questions about a specific control are welcome during evaluation. Email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <p className="note">Last reviewed December 5, 2026.</p>
      </section>
    </PageFrame>
  )
}
