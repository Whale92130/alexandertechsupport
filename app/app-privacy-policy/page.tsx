import type { Metadata } from "next";
import { BackHome } from "../back-home";
import { EMAIL } from "@/lib/content";

export const metadata: Metadata = {
 title: "Alex's Phone Cleaner Privacy Policy",
 description: "How Alex's Phone Cleaner handles installed-app information, cloud scanning, shared app records, retention, and privacy requests.",
 alternates: { canonical: "https://www.alexandertechsupport.org/app-privacy-policy" },
};

export default function AppPrivacyPolicy() {
 return <main id="main-content" tabIndex={-1}>
  <BackHome />
  <article className="container privacy-policy">
   <header className="privacy-policy-header">
    <h1>Alex&apos;s Phone Cleaner Privacy Policy</h1>
    <p className="privacy-policy-dates"><span><strong>Effective date:</strong> <time dateTime="2026-04-20">April 20, 2026</time></span><span><strong>Last updated:</strong> <time dateTime="2026-11-27">November 27, 2026</time></span></p>
    <p>Alex&apos;s Phone Cleaner is operated by Alexander through alexandertechsupport.org. This policy explains how the Android app and its scanning service handle information.</p>
   </header>

   <section aria-labelledby="information-heading">
    <h2 id="information-heading">Information the app accesses</h2>
    <p>The app uses Android&apos;s <code>QUERY_ALL_PACKAGES</code> permission to identify installed applications and help assess them for potential concerns.</p>
    <ul>
     <li><strong>Installed-app information:</strong> App names, package names, and app icons.</li>
     <li><strong>Additional scan details:</strong> Depending on the app version, scans can also send app versions, the installing app or store, system-app status, requested and granted permissions, installation and update times, and app-signing certificate fingerprints.</li>
     <li><strong>Feedback:</strong> If you submit an app review decision, the service receives the app name, package name, your decision, and any notes included with that feedback.</li>
     <li><strong>Support messages:</strong> If you email Alexander, your email address and the contents of your message are used to respond.</li>
    </ul>
    <p>Cloud scanning does not require an account. The app does not request your geographic location, IMEI, Advertising ID, contacts, messages, or personal photos and files for scanning.</p>
    <p>Network connections necessarily expose technical information to the services handling them. Google Cloud and other service providers may process connection details such as IP addresses, request times, and error information for delivery, security, and service operation. This is separate from the shared app records described below.</p>
   </section>

   <section aria-labelledby="processing-heading">
    <h2 id="processing-heading">How cloud scanning works</h2>
    <p>When you start a cloud scan, installed-app information is sent over HTTPS to a backend hosted on Google Cloud. The backend sends app names, package names, and icons to OpenAI&apos;s API for analysis and returns results to your device.</p>
    <p>In versions that support additional verification, OpenAI can also receive relevant app-version, permission, installer, and system-app details. Those versions can check Google Play listings and use online search to verify public app identities and investigate concerns. Search queries use public app names, package names, and listing details. Installation times and signing-certificate fingerprints are excluded from the OpenAI analysis requests in that scanning pipeline.</p>
    <p>This information is used to identify apps, assess potential risks, return results, apply shared review decisions, and keep the scanning service working. Scan results are informational and cannot guarantee that an app is safe.</p>
   </section>

   <section aria-labelledby="storage-heading">
    <h2 id="storage-heading">Storage and retention</h2>
    <ul>
     <li><strong>On your device:</strong> The app saves scan results, preferences, disclosure choices, and scheduling settings locally. These remain until replaced or cleared. Android may include this app data in backups or device transfers according to your device settings.</li>
     <li><strong>Shared app records:</strong> Google Cloud Firestore stores app-level feedback and review decisions, including app names, package names, decisions, notes, and timestamps. Scanning-service versions with caching can also store public app metadata, cached classifications, and cache-validation hashes. These records are organized by app package, rather than by a user account or device profile.</li>
     <li><strong>Shared-record retention:</strong> These records can remain until updated or removed. A cached result becoming too old to reuse does not necessarily delete its database entry. The backend does not maintain a complete installed-app inventory or scan history for each user.</li>
     <li><strong>Provider retention:</strong> Processing by Google Cloud and OpenAI is also subject to their policies and service settings. OpenAI&apos;s standard abuse-monitoring logs may be retained for up to 30 days, with longer retention in circumstances described in its data policies. Some API features also retain response data. Immediate deletion by every provider is not guaranteed.</li>
    </ul>
    <p>App-signing fingerprints, device installation times, and raw submitted icons are not saved as fields in the shared app-record database. Operational logs and information retained by service providers are subject to their separate retention practices.</p>
   </section>

   <section aria-labelledby="providers-heading">
    <h2 id="providers-heading">Service providers and sharing</h2>
    <p>We do not sell installed-app information or share it with advertising networks. The scanning service uses these providers:</p>
    <ul>
     <li><strong>Google Cloud:</strong> Hosts the backend, shared Firestore app records, and operational infrastructure. See the <a href="https://cloud.google.com/terms/cloud-privacy-notice">Google Cloud Privacy Notice</a>.</li>
     <li><strong>OpenAI:</strong> Analyzes submitted app information. OpenAI states that API data is not used to train its models by default, unless the API customer opts in. See <a href="https://developers.openai.com/api/docs/guides/your-data">OpenAI&apos;s data controls and retention information</a>.</li>
     <li><strong>Google Play and online search:</strong> Supported scanning versions use these services to retrieve public app information and verify app identities.</li>
    </ul>
    <p>Providers may process information in countries other than your own. Information may also be disclosed when necessary to comply with applicable law or protect the security of the service.</p>
   </section>

   <section aria-labelledby="choices-heading">
    <h2 id="choices-heading">Your choices and privacy requests</h2>
    <p>You can decline cloud scanning and disable optional scheduled scans. Declining a scan prevents that scan from sending app information to the backend. You can clear the app&apos;s local storage through Android settings; device backups are managed separately through your device or backup provider.</p>
    <p>For questions or requests to review, correct, or delete information under our control, email <a href={"mailto:" + EMAIL}>{EMAIL}</a>. Include enough detail to identify the relevant feedback, app package, or support message. Because shared app records are not linked to user accounts, we may be unable to associate a particular record with you.</p>
    <p>We will review requests under applicable law. Some information may need to be retained for legal or security reasons. Deleting local app data does not automatically remove shared app records, provider logs, or backups.</p>
   </section>

   <section aria-labelledby="security-heading">
    <h2 id="security-heading">Security</h2>
    <p>Scan requests use HTTPS to protect information in transit. The backend uses server-side credentials for its cloud and AI services. No method of transmission or storage can guarantee complete security.</p>
   </section>

   <section aria-labelledby="children-heading">
    <h2 id="children-heading">Children&apos;s privacy</h2>
    <p>The app is intended for a broad audience, including children under 13. Children&apos;s cloud scans use the same data flow described in this policy. The app does not currently include a separate process for verifying parental consent; its scan-confirmation prompt is a data-sharing disclosure.</p>
    <p>Parents and guardians should review this policy before a child uses cloud scanning. We do not ask for a child&apos;s name, age, or email address as part of a scan. If you believe a child has submitted personal information, or you want to ask about processing or request removal of information under our control, contact <a href={"mailto:" + EMAIL}>{EMAIL}</a>.</p>
   </section>

   <section aria-labelledby="changes-heading">
    <h2 id="changes-heading">Changes to this policy</h2>
    <p>Changes will be posted on this page with a new last-updated date. Where required, material changes to data handling will also be disclosed in the app before the affected processing.</p>
   </section>

   <section aria-labelledby="contact-heading">
    <h2 id="contact-heading">Contact</h2>
    <p>For privacy questions or requests, contact Alexander at <a href={"mailto:" + EMAIL}>{EMAIL}</a>.</p>
   </section>
  </article>
 </main>;
}
