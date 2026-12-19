import { Link } from 'react-router-dom'
import Brand from '../components/Brand'
import PolicyLinks from '../components/PolicyLinks'

const email = 'areyaaiconnect@gmail.com'
const mail = 'mailto:' + email
const deletion = mail + '?subject=' + encodeURIComponent('Areyaai data deletion request')
const pages = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy explains what Areyaai collects when you browse, sign in or share prompts and how to ask us to remove your data.',
    sections: [
      ['Your account', <>Email registration uses your name, email address and a password stored as a hash. Google and Facebook sign-in supply a provider account ID, display name and email address when available. We use these details to create or recognize your account, maintain your session and help you recover access. We do not receive your Google or Facebook password.</>],
      ['Your activity and public posts', <>We store prompts, uploaded images and videos, likes and bookmarks. Published posts and the author name can be viewed and copied by other people. We use activity records to show your saved items and calculate rankings. Avoid including private information in posts or uploads.</>],
      ['Cookies and device storage', <>Areyaai uses cookies for sign-in and temporary login state. The sign-in cookie can last up to 100 days. Temporary login state lasts up to 10 minutes. We also store like and bookmark indicators in your browser and cache app files for offline launch. Clearing site data removes local copies and can sign you out.</>],
      ['Services we use', <>Netlify serves the website, Render runs the API, MongoDB stores account and prompt records, and Cloudinary processes and hosts media. Email providers may deliver password reset messages. Google or Meta handles sign-in when you choose that option. External images may load from Unsplash. These services may receive technical details such as your IP address, request time and browser information.</>],
      ['Retention and your choices', <>Account and activity records are generally kept while you use the service. Public posts and uploaded files can remain after you disconnect a login provider or remove a profile. Contact us to request access, correction or deletion, including hosted media. Copies made by other people are outside our control. Backup copies and service logs may remain until they expire. See the <Link to="/data-deletion">deletion instructions</Link>.</>]
    ]
  },
  terms: {
    title: 'Terms of Use',
    intro: 'These terms apply when you use Areyaai to discover, save and publish prompts. Please read them before creating an account or sharing content.',
    sections: [
      ['Using your account', <>Use accurate information, keep your login details private and tell us if you suspect someone else is using your account. Follow the rules of any sign-in provider or AI tool you choose.</>],
      ['What you share', <>Only upload material you have permission to share. You keep the rights you have in your work. By publishing, you allow Areyaai to store, process, resize and display your contributions to operate the service. Other people can see and copy published prompts.</>],
      ['Using community prompts', <>Respect the rights of creators and check any license restrictions before reusing content. A public post does not give you ownership of the accompanying media. Review AI outputs before relying on them or publishing them.</>],
      ['Acceptable use', <>Do not post unlawful or abusive material, impersonate others, share private information without permission, send spam or disrupt the service. We may remove content or restrict access to address misuse. Contact us to report a problem or ask for a review.</>],
      ['Service changes and account closure', <>Features and availability can change. Keep copies of work you want to retain. We will post revisions to these terms here. You can stop using Areyaai and <Link to="/data-deletion">request account deletion</Link>. The <Link to="/privacy-policy">Privacy Policy</Link> explains how we handle information.</>]
    ]
  },
  deletion: {
    title: 'Data deletion',
    intro: 'You can request removal of your Areyaai account, specific content or data received from Facebook or Google. You do not need to sign in to submit a request.',
    sections: [
      ['1. Email Areyaai', <>Send an email to <a href={deletion}>{email}</a> with the subject <strong>Areyaai data deletion request</strong>. Use the email address linked to your account if possible. If you no longer have access to it, tell us how we can identify your account.</>],
      ['2. Specify what to delete', <>Tell us whether you want to remove Facebook or Google profile data, individual posts or your entire account. For a full deletion, include any prompts, hosted images or videos, likes and bookmarks you want removed. Include post links if available. Never send passwords, login codes or access tokens.</>],
      ['3. Verify and confirm', <>We may ask you to confirm ownership before processing your request. We will reply by email with the outcome or any additional steps. Removing your only sign-in method can prevent future access. Copies others have saved may remain.</>],
      ['Disconnect Facebook', <>In Facebook settings, open <a href="https://www.facebook.com/settings?tab=applications">Apps and websites</a>, select Areyaai and choose Remove. This revokes the connection. To delete data already held by Areyaai, send the email request above.</>],
      ['Clear this device', <>Use your browser settings to clear site data for Areyaai and remove the installed app if desired. This clears local data separately from the server request.</>]
    ]
  }
}

export default function PolicyPage({ page }) {
  const { title, intro, sections } = pages[page]
  return (
    <div className="min-h-dvh bg-stone-50 px-5 pb-14 text-stone-900">
      <header className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-5 py-7">
        <Brand /><PolicyLinks />
      </header>
      <main className="mx-auto max-w-3xl rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-12 [&_a]:break-words [&_a]:text-blue-700 [&_a]:underline [&_a]:underline-offset-4">
        <p className="text-sm text-stone-500">Updated December 19, 2026</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-4 text-lg leading-7 text-stone-600">{intro}</p>
        {sections.map(([heading, body]) => (
          <section key={heading} className="mt-8">
            <h2 className="text-xl font-semibold">{heading}</h2>
            <p className="mt-2 leading-7 text-stone-700">{body}</p>
          </section>
        ))}
        <div className="mt-10 border-t border-stone-200 pt-6">
          <h2 className="font-semibold">Contact Areyaai</h2>
          <a href={page === 'deletion' ? deletion : mail}>{email}</a>
        </div>
      </main>
    </div>
  )
}
