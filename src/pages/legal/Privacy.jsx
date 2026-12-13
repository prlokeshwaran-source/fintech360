import LegalLayout from './LegalLayout';

export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy policy"
      intro="This policy describes the information finbank360 handles when you use the digital banking service and how that information supports the features you request."
    >
      <section>
        <h2>1. Information we handle</h2>
        <p>Depending on the features you use, this may include your name, email address, date of birth, account and transaction details, beneficiary information, loan applications, support disputes, identity documents, and device or service activity needed to operate and secure your account.</p>
      </section>
      <section>
        <h2>2. How information is used</h2>
        <p>Information is used to provide account access and banking features, process transfers and payments, review loan and identity applications, respond to disputes, send account notifications, prevent misuse, and maintain service records.</p>
      </section>
      <section>
        <h2>3. When information may be shared</h2>
        <p>Information may be shared with service providers that support payments, identity checks, hosting, and security; with financial institutions involved in a transaction; and when needed to protect users, investigate suspected misuse, or meet legal requirements.</p>
      </section>
      <section>
        <h2>4. Retention and security</h2>
        <p>Information is retained for as long as needed to provide the service, maintain required records, resolve disputes, and protect the platform. Access controls and other safeguards are used to help protect information.</p>
      </section>
      <section>
        <h2>5. Your choices</h2>
        <p>You can review and update some profile information in your account. Contact support to ask a privacy question or request help with information associated with your account.</p>
      </section>
      <section>
        <h2>6. Updates to this policy</h2>
        <p>We may update this policy as the service changes. The current version and its effective date will be available on this page.</p>
      </section>
      <section>
        <h2>7. Contact</h2>
        <p>For privacy questions, email <a href="mailto:support@finbank360.com">support@finbank360.com</a>.</p>
      </section>
    </LegalLayout>
  );
}
