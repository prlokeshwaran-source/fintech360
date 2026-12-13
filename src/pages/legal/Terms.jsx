import LegalLayout from './LegalLayout';

export default function Terms() {
  return (
    <LegalLayout
      title="Terms of service"
      intro="These terms explain how you may use the finbank360 digital banking service. By creating an account or using the service, you agree to these terms."
    >
      <section>
        <h2>1. Your account</h2>
        <p>Provide accurate information when registering and keep your profile up to date. You are responsible for protecting your sign-in details and for activity carried out through your account. Contact support promptly if you believe someone else has accessed it.</p>
      </section>
      <section>
        <h2>2. Using the service</h2>
        <p>Use finbank360 only for lawful purposes and only through your own authorized account. Do not attempt to disrupt the service, access another person’s account, or submit information that you do not have permission to use.</p>
      </section>
      <section>
        <h2>3. Accounts and transfers</h2>
        <p>You are responsible for checking recipient details and transaction amounts before submitting a transfer or payment. Requests are subject to account status, verification, applicable limits, and processing by the relevant financial institutions.</p>
      </section>
      <section>
        <h2>4. Payments and external providers</h2>
        <p>Some payment and checkout features are processed by third-party providers. Their checkout pages and services may have additional terms. A payment request may remain pending until its status is confirmed.</p>
      </section>
      <section>
        <h2>5. Applications and verification</h2>
        <p>Submitting a loan application or identity document does not guarantee approval. We may request additional information to review applications, verify identity, protect accounts, or meet applicable requirements.</p>
      </section>
      <section>
        <h2>6. Availability and changes</h2>
        <p>Features may be updated, temporarily unavailable, or changed to maintain and improve the service. We may update these terms from time to time. The latest version will be posted on this page.</p>
      </section>
      <section>
        <h2>7. Contact</h2>
        <p>For help with these terms or your account, email <a href="mailto:support@finbank360.com">support@finbank360.com</a>.</p>
      </section>
    </LegalLayout>
  );
}
