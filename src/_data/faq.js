export default [
  {
    q: "Can I connect a bank account?",
    a: "<strong>No.</strong> Seven23 does not pull transactions from a bank. You write each one down. That is the point of a fully manual budget.",
  },
  {
    q: "Is my data encrypted?",
    a: "Yes. Amounts, names, and notes are encrypted <strong>on your device</strong> before they are sent to a server. The key is random, and the server only has a locked copy it cannot open. You open it with a recovery key, a vault passphrase, or a passkey. The app keeps a readable copy <strong>on the device</strong>, so someone who can use your unlocked device can read it. More on the <a href=\"/privacy/\">privacy page</a>.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can use Seven23 on one device without an account. Sign in when you want an encrypted backup, or the same budget on several devices. You sign in with an email link or GitHub, so there is no password.",
  },
  {
    q: "What if I lose my recovery key?",
    a: "If you still have your vault passphrase or a passkey, unlock the app with it and create a new recovery key in the settings. Without any of them, the data on the server cannot be read, and nobody can reset the key for you.",
  },
  {
    q: "I had an account before 3.0. What do I do?",
    a: "Sign in with the <strong>same email address</strong> as your Seven23 account, then enter your old password once. The steps are in the <a href=\"/blog/26-12-27-seven23-3-0/\">3.0 announcement</a>.",
  },
  {
    q: "Is it free?",
    a: "Yes, and open source under the MIT licence.",
  },
  {
    q: "Is there a mobile app?",
    a: "Not in the app stores. Open the app in your phone's browser and add it to your home screen. It then opens like any other app, and works offline.",
  },
  {
    q: "Can I use more than one currency?",
    a: "Yes. A transaction has its own currency. On the Changes screen you record exchange rates, and the convertor turns an amount into the currencies you track. Transactions can be shown in a currency you choose.",
  },
  {
    q: "Can a transaction repeat?",
    a: "Yes. When you add a transaction you can mark it as recurrent, flag it as a pending payment, and attach the exchange price you actually got.",
  },
  {
    q: "Can I run my own server?",
    a: "Yes. The app and the server are open source (MIT). You also need Shellui Identity for sign-in. A Docker Compose file starts the server side. The steps are in the <a href=\"/self-host/\">self-hosting guide</a>.",
  },
  {
    q: "Can I keep more than one budget?",
    a: "Yes. Settings includes multiple accounts, plus import and export of a JSON file.",
  },
  {
    q: "Is there a dark theme?",
    a: "Yes. The app has a light theme and a dark theme, and each section of the app uses its own color.",
  },
  {
    q: "What is Nomads?",
    a: "If you use Nomad List, Seven23 can show your trips, cities, and countries. The section stays out of the way until that connection is set up.",
  },
  {
    q: "Can I help?",
    a: "Yes. Issues and pull requests are welcome on <a href=\"https://github.com/sebastienbarbier/seven23\">GitHub</a>, from a typo in the docs to a bug fix.",
  },
];
