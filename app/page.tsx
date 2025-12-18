import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{
        padding: "24px",
        maxWidth: "900px",
        margin: "0 auto",
        lineHeight: "1.7",
      }}
    >
      <h1>Privacy Policy</h1>
      <p><strong>Last updated:</strong> {new Date().toDateString()}</p>

      <p>
        This Privacy Policy explains how <strong>KOSGM</strong> ("we",
        "our", or "us") collects, uses, and protects user information when you
        use our mobile application.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We collect only the following information:
      </p>
      <ul>
        <li>
          <strong>Mobile Number</strong> – used for user authentication and
          account identification
        </li>
      </ul>

      <p>
        We do not collect names, email addresses, contacts, location data, or
        financial information.
      </p>

      <h2>2. Notifications</h2>
      <p>
        Our app sends notifications to provide important updates, alerts, and
        service-related information. Notifications may be sent using your
        device’s notification services.
      </p>

      <h2>3. How We Use Your Information</h2>
      <ul>
        <li>To authenticate users using mobile number</li>
        <li>To provide core app functionality</li>
        <li>To send important notifications related to the app</li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>
        We do not sell, rent, or share your mobile number with third parties.
        Data is shared only when required to operate essential services such as
        authentication or notifications, or when legally required.
      </p>

      <h2>5. Data Security</h2>
      <p>
        We take reasonable measures to protect your mobile number and related
        data. However, no method of electronic storage or transmission is
        completely secure.
      </p>

      <h2>6. User Control</h2>
      <p>
        You may request deletion of your mobile number and associated data by
        contacting us using the email below.
      </p>

      <h2>7. Children’s Privacy</h2>
      <p>
        This app is not intended for children under the age of 13. We do not
        knowingly collect personal information from children.
      </p>

      <h2>8. Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be
        posted on this page.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us:
      </p>
      <p>
        <strong>Email:</strong> radiantsoftware.apps@gmail.com
      </p>
    </main>);
}
