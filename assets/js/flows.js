/* The walkthrough content. Each flow is a tab; each step is one screen.
   One continuous story: Nile Roastery, a Cairo coffee roaster, signs up, sells, gets paid and pays out on Payiano.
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
      lead: { en: 'Mona Adel runs Nile Roastery, a coffee roaster in Cairo. She signs up on her own, creates a workspace for the business and completes verification in the same portal. No paperwork, no sales call.' },
      point: { en: 'Self-serve onboarding keeps the cost of acquiring a merchant low.' }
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
        text: { en: 'Every workspace the user owns or belongs to is listed here, with one button to create another. Each workspace is a separate business with its own team, money and settings.' },
        point: { en: 'Agencies, groups and franchise owners run every brand from one account.' }
      },
      {
        shot: 'onboarding/workspace-type', app: 'portal',
        chip: { en: 'Business type' },
        title: { en: 'Personal or business' },
        text: { en: 'Freelancers start with a personal workspace. Registered companies pick a business workspace, which unlocks team members, branding, developer tools and promotions.' },
        point: { en: 'One product serves both the solo seller and the registered company.' }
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
        text: { en: 'One click starts the verification dossier. The merchant attaches the documents and submits it for review from the same place.' },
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
  },

  {
    id: 'brand',
    name: { en: 'Brand & team' },
    intro: {
      kicker: { en: 'Flow 2 · Brand & team' },
      title: { en: 'Make it look like Nile Roastery, and bring the team in' },
      lead: { en: 'Before selling, Mona gives the checkout the roastery’s own colours and slogan, connects a custom domain and invites her staff with exactly the access each role needs.' },
      point: { en: 'Customers pay on a page that looks like the merchant, not like us.' }
    },
    steps: [
      {
        shot: 'brand/theme-edit', app: 'portal',
        chip: { en: 'Theme' },
        title: { en: 'Brand colours and slogan' },
        text: { en: 'The brand theme sets the colours, logo and slogan that every customer-facing page uses: checkouts, invoices and receipts.' },
        point: { en: 'White-label checkout without a line of code.' }
      },
      {
        shot: 'brand/theme', app: 'portal',
        chip: { en: 'Theme saved' },
        title: { en: 'One theme, every page' },
        text: { en: 'Once saved, the theme applies at once. Nile Roastery’s brown and gold now frame its payment pages.' },
        point: { en: 'Consistent branding builds trust at the moment of payment.' }
      },
      {
        shot: 'brand/profile', app: 'portal',
        chip: { en: 'Profile' },
        title: { en: 'The public brand profile' },
        text: { en: 'The brand profile holds the name, contact details and links customers see, kept separate from the legal entity behind it.' },
        point: { en: 'One legal business can present a clean public face.' }
      },
      {
        shot: 'brand/domain-create', app: 'portal',
        chip: { en: 'Domain' },
        title: { en: 'Bring your own domain' },
        text: { en: 'The merchant registers its own domain, go.nileroastery.com, so short links carry an address customers recognise.' },
        point: { en: 'Custom domains raise conversion and cut phishing doubts.' }
      },
      {
        shot: 'brand/domain-detail', app: 'portal',
        chip: { en: 'Verify domain' },
        title: { en: 'Guided DNS verification' },
        text: { en: 'The portal shows the exact DNS records to add and tracks the domain until it is verified.' },
        point: { en: 'Self-serve setup, no support ticket needed.' }
      },
      {
        shot: 'team/roles', app: 'portal',
        chip: { en: 'Roles' },
        title: { en: 'Roles for every job' },
        text: { en: 'Next to the Owner role, Mona adds a Cashier role with 41 permissions: enough to take payments and serve customers, but not to move money out.' },
        point: { en: 'Fine-grained permissions are what larger merchants ask for first.' }
      },
      {
        shot: 'team/role-create', app: 'portal',
        chip: { en: 'Custom role' },
        title: { en: 'Build a custom role' },
        text: { en: 'Permissions are grouped by area. For the Cashier, Mona ticks Payments and Clients and leaves payouts, staff and settings out.' },
        point: { en: 'Least-privilege access, configured in a minute.' }
      },
      {
        shot: 'team/invite', app: 'portal',
        chip: { en: 'Invite' },
        title: { en: 'Invite a team member' },
        text: { en: 'An invitation goes by email with the chosen role. The new member joins with their own login.' },
        point: { en: 'Every action is tied to a named person, never a shared password.' }
      },
      {
        shot: 'team/members', app: 'portal',
        chip: { en: 'Members' },
        title: { en: 'The team at a glance' },
        text: { en: 'Members, their roles and their status sit in one list the owner controls.' },
        point: { en: 'Team management grows with the business.' }
      }
    ]
  },

  {
    id: 'links',
    name: { en: 'Payment links' },
    intro: {
      kicker: { en: 'Flow 3 · Payment links' },
      title: { en: 'Sell anywhere with a link' },
      lead: { en: 'Ramadan is coming. Mona creates a payment link for a gift box and shares it on Instagram and WhatsApp. No website, no developer.' },
      point: { en: 'Payment links are how most small merchants in Egypt start selling online.' }
    },
    steps: [
      {
        shot: 'links/create-term', app: 'portal',
        chip: { en: 'Amount type' },
        title: { en: 'Choose how the customer pays' },
        text: { en: 'A fixed price, an amount the customer chooses, a donation, or a total paid in instalments. The gift box is a fixed EGP 1,250 with unlimited uses.' },
        point: { en: 'One tool covers shops, services, charities and deposits.' }
      },
      {
        shot: 'links/create-details', app: 'portal',
        chip: { en: 'Details' },
        title: { en: 'Describe what is sold' },
        text: { en: 'A reference (SKU-RAMADAN-BOX) for the merchant’s own records, and a description the customer reads before paying.' },
        point: { en: 'A product page in under a minute.' }
      },
      {
        shot: 'links/create-policy', app: 'portal',
        chip: { en: 'Fees & methods' },
        title: { en: 'Who pays the fee, which methods to offer' },
        text: { en: 'The merchant decides whether it or the customer pays the fee, which payment methods the link offers and whether the total can be split.' },
        point: { en: 'Merchants control their margins on every link.' }
      },
      {
        shot: 'links/create-settings', app: 'portal',
        chip: { en: 'Settings' },
        title: { en: 'Coupons, addresses and fields' },
        text: { en: 'Coupons, billing and shipping details, return addresses after payment, a due date or expiry, and custom fields and notes.' },
        point: { en: 'Flexible enough for real businesses, simple by default.' }
      },
      {
        shot: 'links/detail', app: 'portal',
        chip: { en: 'Share' },
        title: { en: 'Ready to share' },
        text: { en: 'The link is live with its own short URL, and its page tracks every checkout and payment made through it.' },
        point: { en: 'Share on social media, print the QR code at the counter.' }
      },
      {
        shot: 'links/methods', app: 'portal',
        chip: { en: 'Methods' },
        title: { en: 'Every way Egyptians pay' },
        text: { en: 'Card, mobile wallet and cash collection are switched on for the workspace, each with its fee bearer and currency, and every link can offer all three.' },
        point: { en: 'Cash still dominates in Egypt; Payiano turns it into an online payment.' }
      },
      {
        shot: 'links/list', app: 'portal',
        chip: { en: 'All links' },
        title: { en: 'All links in one list' },
        text: { en: 'Every link with its status, amount and usage, ready to search, filter and export.' },
        point: { en: 'Merchants manage their catalogue of links from one place.' }
      }
    ]
  },

  {
    id: 'checkout',
    name: { en: 'Checkout' },
    intro: {
      kicker: { en: 'Flow 4 · Customer checkout' },
      title: { en: 'The customer pays in seconds, on their phone' },
      lead: { en: 'Sara sees the gift box on Instagram and taps the link. She has no card, so she pays in cash at a Fawry outlet near her home. This is the customer’s side of Payiano.' },
      point: { en: 'A fast, branded, mobile-first checkout is where payments are won or lost.' }
    },
    steps: [
      {
        shot: 'pay/link', app: 'pay',
        chip: { en: 'Open link' },
        title: { en: 'A branded checkout' },
        text: { en: 'The link opens a mobile checkout in Nile Roastery’s colours with the total up front.' },
        point: { en: 'No app to install and no account to create.' }
      },
      {
        shot: 'pay/summary', app: 'pay',
        chip: { en: 'Order' },
        title: { en: 'What am I paying for?' },
        text: { en: 'The order summary shows the item, its description and the total before the customer commits.' },
        point: { en: 'Clarity at checkout reduces disputes and abandoned payments.' }
      },
      {
        shot: 'pay/card', app: 'pay',
        chip: { en: 'Card' },
        title: { en: 'Cards, including Meeza' },
        text: { en: 'Visa, Mastercard and Meeza cards are entered in secure, PCI-compliant fields that never touch the merchant.' },
        point: { en: 'Card data stays inside Payiano’s certified environment.' }
      },
      {
        shot: 'pay/wallet', app: 'pay',
        chip: { en: 'Wallet' },
        title: { en: 'Mobile wallets' },
        text: { en: 'Customers can pay from their mobile wallet with a phone number and a confirmation on the phone.' },
        point: { en: 'Wallets are the fastest-growing way to pay in Egypt.' }
      },
      {
        shot: 'pay/cash', app: 'pay',
        chip: { en: 'Cash' },
        title: { en: 'Pay in cash, online' },
        text: { en: 'Customers without a card or wallet pick cash and choose from Fawry, Damen, Basata, OPay or Al Ahly Momken.' },
        point: { en: 'This opens online selling to the majority who still pay in cash.' }
      },
      {
        shot: 'pay/cash-provider', app: 'pay',
        chip: { en: 'Fawry' },
        title: { en: 'Choose the outlet network' },
        text: { en: 'Sara picks Fawry, the network with an outlet on almost every street, and taps Pay.' },
        point: { en: 'One integration gives the merchant every major cash network.' }
      },
      {
        shot: 'pay/reference', app: 'pay',
        chip: { en: 'Reference' },
        title: { en: 'A reference number to pay with' },
        text: { en: 'Payiano issues a Fawry reference number with a clear deadline. Sara can share it or pay at any outlet.' },
        point: { en: 'The cash payment is tracked end to end, like a card.' }
      },
      {
        shot: 'pay/success', app: 'pay',
        chip: { en: 'Paid' },
        title: { en: 'Payment received' },
        text: { en: 'Once Sara pays at the outlet, the page confirms it: amount, method, reference and time.' },
        point: { en: 'The merchant sees the same payment in the portal immediately.' },
        hs: [3, 30.5, 94, 24]
      },
      {
        shot: 'pay/desktop', app: 'pay',
        chip: { en: 'On desktop' },
        title: { en: 'The same checkout on a computer' },
        text: { en: 'On a laptop the checkout spreads out: order on the left, payment methods on the right, the brand colours throughout.' },
        point: { en: 'One checkout, designed for every screen.' }
      }
    ]
  },

  {
    id: 'invoices',
    name: { en: 'Invoices' },
    intro: {
      kicker: { en: 'Flow 5 · Customers & invoices' },
      title: { en: 'Selling to cafés: customers and invoices' },
      lead: { en: 'Nile Roastery also supplies beans to cafés every month. Mona keeps her wholesale customers in Payiano and sends them invoices they can pay online.' },
      point: { en: 'Business-to-business payments are a larger and stickier market than one-off sales.' }
    },
    steps: [
      {
        shot: 'customers/create', app: 'portal',
        chip: { en: 'New customer' },
        title: { en: 'Add a customer' },
        text: { en: 'Name, email, phone, address and tax details, saved once and reused on every invoice and link.' },
        point: { en: 'A lightweight CRM built into the payment flow.' }
      },
      {
        shot: 'customers/list', app: 'portal',
        chip: { en: 'Customers' },
        title: { en: 'The customer book' },
        text: { en: 'Every customer in one searchable list.' },
        point: { en: 'Merchants know who pays them, and how often.' }
      },
      {
        shot: 'customers/detail', app: 'portal',
        chip: { en: 'Profile' },
        title: { en: 'One customer, full history' },
        text: { en: 'Omar Khaled, owner of Beanstalk Café: contact details, notes, tags and default billing and shipping addresses.' },
        point: { en: 'The data merchants need for follow-ups and credit decisions.' }
      },
      {
        shot: 'customers/tag-create', app: 'portal',
        chip: { en: 'Tags' },
        title: { en: 'Group customers with tags' },
        text: { en: 'Tags such as “Wholesale cafés” group customers for filtering, reporting and campaigns.' },
        point: { en: 'Segmentation without a separate tool.' }
      },
      {
        shot: 'invoices/create-items', app: 'portal',
        chip: { en: 'Invoice' },
        title: { en: 'Build an invoice' },
        text: { en: 'Pick the customer, add line items with quantities and prices, and Payiano adds tax and totals.' },
        point: { en: 'Professional invoices in a minute.' }
      },
      {
        shot: 'invoices/create-submit', app: 'portal',
        chip: { en: 'Issue' },
        title: { en: 'Issue and send' },
        text: { en: 'Due date, notes and terms, then one click issues the invoice with its own payment page.' },
        point: { en: 'Every invoice is payable online, the same day.' }
      },
      {
        shot: 'invoices/detail', app: 'portal',
        chip: { en: 'Invoice page' },
        title: { en: 'The invoice in the portal' },
        text: { en: 'Status, items, totals and the payment link for the customer, with a PDF to download.' },
        point: { en: 'Billing and collection in the same product.' }
      },
      {
        shot: 'pay/invoice', app: 'pay',
        chip: { en: 'Customer view' },
        title: { en: 'The café pays the invoice online' },
        text: { en: 'The café opens the invoice on its phone, in Nile Roastery’s colours, and pays by card, wallet or cash.' },
        point: { en: 'Invoices get paid faster when paying is one tap away.' }
      },
      {
        shot: 'pay/invoice-summary', app: 'pay',
        chip: { en: 'Line items' },
        title: { en: 'Every line, every tax' },
        text: { en: 'The summary lists each item, quantity, subtotal and tax, exactly as issued.' },
        point: { en: 'Transparent invoices build trust with business customers.' }
      },
      {
        shot: 'invoices/list', app: 'portal',
        chip: { en: 'Invoices' },
        title: { en: 'All invoices, tracked' },
        text: { en: 'The list shows every invoice with its customer, amount, due date and status.' },
        point: { en: 'Receivables at a glance.' }
      },
      {
        shot: 'invoices/defaults', app: 'portal',
        chip: { en: 'Defaults' },
        title: { en: 'Invoice defaults' },
        text: { en: 'The number prefix, days until due and automatic payment reminders before and after the due date are set once for the whole workspace.' },
        point: { en: 'Automatic reminders get invoices paid on time.' }
      }
    ]
  },

  {
    id: 'payments',
    name: { en: 'Payments' },
    intro: {
      kicker: { en: 'Flow 6 · Payments' },
      title: { en: 'Every payment, traced end to end' },
      lead: { en: 'Back in the portal, Mona sees Sara’s cash payment and the cafés’ invoice payments arrive, each with its fees and full history.' },
      point: { en: 'Merchants trust a platform that shows them exactly where every pound is.' }
    },
    steps: [
      {
        shot: 'transactions/list', app: 'portal',
        chip: { en: 'Transactions' },
        title: { en: 'All transactions' },
        text: { en: 'Every payment across links, invoices and checkouts, with method, amount, status and date, filterable and exportable.' },
        point: { en: 'One ledger of truth for all channels.' }
      },
      {
        shot: 'transactions/detail', app: 'portal',
        chip: { en: 'Details' },
        title: { en: 'One payment, every detail' },
        text: { en: 'The gift-box payment: EGP 1,250 gross, the fee and the net, Fawry as the provider, its reference number and refund status.' },
        point: { en: 'Support questions are answered from one screen.' }
      },
      {
        shot: 'transactions/fees', app: 'portal',
        chip: { en: 'Fees' },
        title: { en: 'Transparent fees' },
        text: { en: 'The fees on each payment are itemised, so the merchant knows exactly what they paid and why.' },
        point: { en: 'No hidden charges: a key reason merchants switch.' }
      },
      {
        shot: 'transactions/refund-menu', app: 'portal',
        chip: { en: 'Refund' },
        title: { en: 'Refunds in two clicks' },
        text: { en: 'From the payment, the merchant can refund all or part of it, with a reason, under the right permission and a second-factor check.' },
        point: { en: 'Refunds are controlled, audited and never exceed what was paid.' }
      },
      {
        shot: 'transactions/intents', app: 'portal',
        chip: { en: 'Intents' },
        title: { en: 'Payment intents for developers' },
        text: { en: 'Developers who build their own checkout create payment intents through the API and follow them here.' },
        point: { en: 'The same engine serves no-code merchants and engineering teams.' }
      }
    ]
  },

  {
    id: 'balance',
    name: { en: 'Balance' },
    intro: {
      kicker: { en: 'Flow 7 · Balance & ledger' },
      title: { en: 'A real double-entry ledger behind every pound' },
      lead: { en: 'Every payment, fee, refund and payout is posted to a double-entry ledger. Mona sees what is pending, what is available and why.' },
      point: { en: 'Bank-grade accounting is what makes a payment platform safe to scale.' }
    },
    steps: [
      {
        shot: 'ledger/balance', app: 'portal',
        chip: { en: 'Balance' },
        title: { en: 'Pending and available balance' },
        text: { en: 'Money moves from pending to available as payments settle, and the balance shows both.' },
        point: { en: 'Merchants always know what they can withdraw.' }
      },
      {
        shot: 'ledger/accounts', app: 'portal',
        chip: { en: 'Accounts' },
        title: { en: 'Ledger accounts' },
        text: { en: 'Each workspace has its own accounts for pending funds, available funds, holds and fees.' },
        point: { en: 'Clean separation of funds, ready for audit.' }
      },
      {
        shot: 'ledger/entries', app: 'portal',
        chip: { en: 'Entries' },
        title: { en: 'Every entry, line by line' },
        text: { en: 'Each payment posts balanced debit and credit entries, linked back to the transaction that caused them.' },
        point: { en: 'Reconciliation is built in, not bolted on.' }
      },
      {
        shot: 'ledger/fees', app: 'portal',
        chip: { en: 'Fee charges' },
        title: { en: 'Fee charges' },
        text: { en: 'Payiano’s fees are recorded as charges of their own, so revenue and merchant costs reconcile to the piastre.' },
        point: { en: 'Our revenue is as auditable as the merchant’s.' }
      }
    ]
  },

  {
    id: 'payouts',
    name: { en: 'Payouts' },
    intro: {
      kicker: { en: 'Flow 8 · Payouts' },
      title: { en: 'Pay suppliers straight from the balance' },
      lead: { en: 'Nile Roastery buys green coffee from an importer every month. Mona registers the supplier’s bank account and pays them from her Payiano balance, under an approval policy.' },
      point: { en: 'Money in and money out on one platform keeps merchants with us.' }
    },
    steps: [
      {
        shot: 'payouts/beneficiary-create', app: 'portal',
        chip: { en: 'Beneficiary' },
        title: { en: 'Register a beneficiary' },
        text: { en: 'A bank account (IBAN) or a Meeza wallet, for the workspace itself or for someone it pays, such as a supplier.' },
        point: { en: 'Bank and wallet payouts across Egypt.' }
      },
      {
        shot: 'payouts/beneficiaries', app: 'portal',
        chip: { en: 'Beneficiaries' },
        title: { en: 'Trusted payees' },
        text: { en: 'Every beneficiary with its destination and status. New ones go through a confirmation and waiting period before they can receive money.' },
        point: { en: 'A cooling-off period protects merchants from account takeover fraud.' }
      },
      {
        shot: 'payouts/beneficiary-detail', app: 'portal',
        chip: { en: 'Details' },
        title: { en: 'Beneficiary details' },
        text: { en: 'The destination, verification status and every payout made to it.' },
        point: { en: 'A full audit trail for each recipient.' }
      },
      {
        shot: 'payouts/approval-policy', app: 'portal',
        chip: { en: 'Approvals' },
        title: { en: 'Approval policy' },
        text: { en: 'For each kind of payout, the owner sets the amount above which a second member must approve it.' },
        point: { en: 'The four-eyes control finance teams require.' }
      },
      {
        shot: 'payouts/create', app: 'portal',
        chip: { en: 'Send payout' },
        title: { en: 'Send a payout' },
        text: { en: 'Choose a registered beneficiary, enter the amount and a reference. Payiano reserves the funds first, so the balance can never go negative.' },
        point: { en: 'Fast payouts are the moment merchants feel the platform working for them.' }
      }
    ]
  },

  {
    id: 'growth',
    name: { en: 'Growth' },
    intro: {
      kicker: { en: 'Flow 9 · Growth tools' },
      title: { en: 'Tools that help merchants sell more' },
      lead: { en: 'Payiano does more than take payments. Mona runs a Ramadan discount, shares short branded links, and brings partner cafés onto Payiano through Connect.' },
      point: { en: 'Growth tools turn a payment provider into the merchant’s business platform.' }
    },
    steps: [
      {
        shot: 'growth/coupon-create', app: 'portal',
        chip: { en: 'Coupon' },
        title: { en: 'Create a coupon' },
        text: { en: 'A percentage or fixed discount with start and end dates, usage limits and the links it applies to.' },
        point: { en: 'Promotions without a separate marketing tool.' }
      },
      {
        shot: 'growth/coupon-detail', app: 'portal',
        chip: { en: 'Coupon page' },
        title: { en: '“Ramadan 15% off” is live' },
        text: { en: 'The coupon’s page shows its terms, codes and every redemption.' },
        point: { en: 'Merchants measure what each promotion earns.' }
      },
      {
        shot: 'growth/coupons', app: 'portal',
        chip: { en: 'Coupons' },
        title: { en: 'All promotions' },
        text: { en: 'Every coupon with its discount, period and status.' },
        point: { en: 'Seasonal campaigns, managed in one place.' }
      },
      {
        shot: 'growth/short-create', app: 'portal',
        chip: { en: 'Short link' },
        title: { en: 'Short, branded links' },
        text: { en: 'Any long address becomes a short link with a readable code, such as “ramadan-box”.' },
        point: { en: 'Short links fit in a tweet, an SMS or a printed flyer.' }
      },
      {
        shot: 'growth/short-detail', app: 'portal',
        chip: { en: 'Clicks' },
        title: { en: 'Track every visit' },
        text: { en: 'The short link’s page shows its code, status, visits, limits and a risk score.' },
        point: { en: 'Merchants see which channel brings customers.' }
      },
      {
        shot: 'growth/short-list', app: 'portal',
        chip: { en: 'Links' },
        title: { en: 'All short links' },
        text: { en: 'Every short link with its code, target and clicks.' },
        point: { en: 'Marketing links and payment links, side by side.' }
      },
      {
        shot: 'growth/connect-create', app: 'portal',
        chip: { en: 'Connect' },
        title: { en: 'Connect: become a platform' },
        text: { en: 'Nile Roastery requests a program to onboard partner cafés as sellers and take a 5% commission on each of their payments.' },
        point: { en: 'Marketplaces and platforms bring many merchants at once.' }
      },
      {
        shot: 'growth/connect-detail', app: 'portal',
        chip: { en: 'Program' },
        title: { en: 'The program is approved' },
        text: { en: 'The program’s capabilities, seller types, countries, commission and hold terms, with tabs for its sellers and onboarding links.' },
        point: { en: 'Each partner brings their own customers to Payiano.' }
      },
      {
        shot: 'growth/referral', app: 'portal',
        chip: { en: 'Referrals' },
        title: { en: 'Referral program' },
        text: { en: 'A merchant asks to join the referral program with one click; once the platform sets the terms, it shares referral codes with other businesses and follows their sign-ups.' },
        point: { en: 'Merchants become a distribution channel.' }
      }
    ]
  },

  {
    id: 'developers',
    name: { en: 'Developers' },
    intro: {
      kicker: { en: 'Flow 10 · Developers' },
      title: { en: 'Everything above is also an API' },
      lead: { en: 'Nile Roastery’s online shop connects to Payiano. Its developer creates an API app, subscribes to webhooks and follows the documentation, and the merchant sees the same payments in the portal.' },
      point: { en: 'Developers choose a platform with clean APIs and good docs; their companies follow.' }
    },
    steps: [
      {
        shot: 'developers/docs-home', app: 'developer',
        chip: { en: 'Docs' },
        title: { en: 'Developer documentation' },
        text: { en: 'Guides, the REST API reference, SDKs and a Pay Button plugin that opens the Payiano checkout on any web page.' },
        point: { en: 'Integration in days, not months.' }
      },
      {
        shot: 'developers/docs-api', app: 'developer',
        chip: { en: 'API reference' },
        title: { en: 'A complete API reference' },
        text: { en: 'Each endpoint, such as Create Payment Link, explains its options, permissions, errors and the webhook events it triggers, with sandbox and live addresses.' },
        point: { en: 'The same features merchants click in the portal, available as an API.' },
        hs: [19, 69.5, 79, 8]
      },
      {
        shot: 'developers/apps-create', app: 'portal',
        chip: { en: 'API app' },
        title: { en: 'Create an API app' },
        text: { en: 'The developer creates an app for the web shop with exactly the permissions it needs and the address customers return to.' },
        point: { en: 'Scoped keys limit the damage if one ever leaks.' }
      },
      {
        shot: 'developers/webhook-create', app: 'portal',
        chip: { en: 'Webhook' },
        title: { en: 'Subscribe to webhooks' },
        text: { en: 'The shop’s server registers an endpoint to be told the moment a payment succeeds, a refund completes or a payout lands.' },
        point: { en: 'Real-time events keep the merchant’s systems in sync.' }
      },
      {
        shot: 'developers/webhooks', app: 'portal',
        chip: { en: 'Endpoints' },
        title: { en: 'Webhook endpoints' },
        text: { en: 'Every endpoint with its address, status and the events it listens to.' },
        point: { en: 'Self-serve integration management.' }
      },
      {
        shot: 'developers/event-types', app: 'portal',
        chip: { en: 'Event types' },
        title: { en: 'A full catalogue of events' },
        text: { en: 'Payments, refunds, links, invoices, payouts and more, each documented with its payload.' },
        point: { en: 'Developers can automate any part of the business.' }
      },
      {
        shot: 'developers/events', app: 'portal',
        chip: { en: 'Events' },
        title: { en: 'Every event, logged' },
        text: { en: 'Every event Payiano sent, from payments to domains and beneficiaries, so a developer can see exactly what their server was told.' },
        point: { en: 'Fewer support tickets, faster debugging.' }
      },
      {
        shot: 'developers/verify', app: 'portal',
        chip: { en: 'Signatures' },
        title: { en: 'Verify webhook signatures' },
        text: { en: 'A built-in tool checks that a webhook really came from Payiano, by verifying its signature.' },
        point: { en: 'Security tooling most competitors leave to the developer.' }
      }
    ]
  },

  {
    id: 'support',
    name: { en: 'Support' },
    intro: {
      kicker: { en: 'Flow 11 · Support & settings' },
      title: { en: 'Help and control, inside the product' },
      lead: { en: 'When Mona needs something, she opens a ticket from the portal. She chooses which notifications she gets and finds every action one click away.' },
      point: { en: 'In-product support and settings keep the cost of serving merchants low.' }
    },
    steps: [
      {
        shot: 'support/ticket-create', app: 'portal',
        chip: { en: 'New ticket' },
        title: { en: 'Open a support ticket' },
        text: { en: 'A subject, a type, a description and attachments. Mona asks for Meeza wallets on her links.' },
        point: { en: 'Support requests arrive with the right context.' }
      },
      {
        shot: 'support/ticket-detail', app: 'portal',
        chip: { en: 'Conversation' },
        title: { en: 'One conversation per ticket' },
        text: { en: 'The ticket keeps the whole conversation with the support team, its status and its history.' },
        point: { en: 'No lost emails, every answer in one place.' }
      },
      {
        shot: 'support/tickets', app: 'portal',
        chip: { en: 'Tickets' },
        title: { en: 'All tickets' },
        text: { en: 'Every ticket with its status and last update.' },
        point: { en: 'Merchants always know where a request stands.' }
      },
      {
        shot: 'support/preferences', app: 'portal',
        chip: { en: 'Notifications' },
        title: { en: 'Notification preferences' },
        text: { en: 'Each user chooses which events reach them, by email or in the portal.' },
        point: { en: 'The right alerts for each role, and no noise.' }
      },
      {
        shot: 'support/quick-actions', app: 'portal',
        chip: { en: 'Quick actions' },
        title: { en: 'Everything one click away' },
        text: { en: 'From anywhere in the portal, Quick Actions create a payment link, customer, ticket, beneficiary, member, role, workspace, app or webhook.' },
        point: { en: 'Fast to learn and fast to use, every day.' }
      },
      {
        shot: 'onboarding/workspace-info', app: 'portal',
        chip: { en: 'Workspace' },
        title: { en: 'The workspace, under control' },
        text: { en: 'The workspace’s legal and business details stay up to date in its settings.' },
        point: { en: 'From sign-up to daily operations, one platform runs the business.' }
      }
    ]
  },

  {
    id: 'summary',
    name: { en: 'Summary' },
    summary: true,
    intro: {
      kicker: { en: 'In one platform' },
      title: { en: 'From sign-up to payout, one platform' },
      lead: { en: 'Nile Roastery signed up on its own, branded its checkout, sold through links and invoices, collected card, wallet and cash payments, followed every pound in a double-entry ledger, paid its supplier and connected its online shop. All of it on Payiano.' },
      point: { en: 'Merchants, their customers and their developers all work on the same platform.' }
    },
    steps: []
  }
];
