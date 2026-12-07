/* The walkthrough content. Each flow is a tab; each step is one screen.
   shot: the screenshot id in shots/ (see shots/manifest.js); app: which product the screen belongs to;
   title/text/point: the caption; chip: a short label for the step rail (defaults to title).
   hs: [x, y, w, h] in % overrides the captured highlight; hs: false hides it. */
window.FLOWS = [
  {
    id: 'onboarding',
    name: { en: 'Onboarding' },
    intro: {
      kicker: { en: 'Flow 1 · Onboarding' },
      title: { en: 'From sign-up to a business ready to get paid' },
      lead: { en: 'A merchant signs up on their own, creates a workspace for their business and completes verification in the same portal. No paperwork, no sales call.' }
    },
    steps: [
      {
        shot: 'onboarding/register', app: 'portal',
        chip: { en: 'Sign up' },
        title: { en: 'Sign up in one screen' },
        text: { en: 'Name, email, an Egyptian mobile number and a password. That is all it takes to open an account.' },
        point: { en: 'Self-serve sign-up keeps the cost of acquiring a merchant low.' }
      },
      {
        shot: 'onboarding/login', app: 'portal',
        chip: { en: 'Sign in' },
        title: { en: 'Sign in securely' },
        text: { en: 'Email and password, with two-factor authentication, trusted devices and session control for every user.' },
        point: { en: 'Account security is built in from the first screen.' }
      },
      {
        shot: 'onboarding/workspaces', app: 'portal',
        chip: { en: 'Workspaces' },
        title: { en: 'One login, many businesses' },
        text: { en: 'A user can own or join several workspaces and switch between them. Each workspace is a separate business with its own team, money and settings.' },
        point: { en: 'Agencies, groups and franchise owners run every brand from one account.' }
      },
      {
        shot: 'onboarding/workspace-type', app: 'portal',
        chip: { en: 'Business type' },
        title: { en: 'Personal or business' },
        text: { en: 'Freelancers start with a personal workspace. Registered companies pick a business workspace, which unlocks team members, branding, developer tools and promotions.' },
        point: { en: 'One product serves both the solo seller and the registered company.' },
        hs: [35.6, 29.1, 29.4, 32.2]
      },
      {
        shot: 'onboarding/workspace-details', app: 'portal',
        chip: { en: 'Details' },
        title: { en: 'Business details in a minute' },
        text: { en: 'Legal name, country, time zone, industry and the name customers see on their statements. The workspace is created as soon as the form is sent.' },
        point: { en: 'From sign-up to a working dashboard in minutes.' }
      },
      {
        shot: 'onboarding/kyc-checklist', app: 'portal',
        chip: { en: 'Verification' },
        title: { en: 'A clear verification checklist' },
        text: { en: 'The portal lists exactly which documents and details the business still owes, such as the commercial register, tax card and owners’ IDs, each with a direct link to provide it.' },
        point: { en: 'Compliance is guided inside the product, not handled over email.' }
      },
      {
        shot: 'onboarding/kyc-dossier', app: 'portal',
        chip: { en: 'Submit' },
        title: { en: 'Submit verification in one place' },
        text: { en: 'The merchant opens a verification dossier, attaches the documents and submits it for review, all from the same screen.' },
        point: { en: 'Know-your-business checks run digitally from day one.' }
      },
      {
        shot: 'onboarding/dashboard', app: 'portal',
        chip: { en: 'Dashboard' },
        title: { en: 'A live view of the business' },
        text: { en: 'The dashboard shows whether the workspace can take payments and pay out, its balance, transactions, refunds, active payment links, new customers and payouts for any period.' },
        point: { en: 'Everything a merchant needs to know, on one screen.' }
      }
    ]
  }
];
