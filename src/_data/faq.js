export default [
  {
    q: "Can I connect a bank account?",
    a: "<strong>No.</strong> Seven23 does not pull transactions from a bank. You write each one down. That is the point of a fully manual budget.",
  },
  {
    q: "Is my data encrypted?",
    a: "Confidential data is encrypted <strong>on your device</strong> before it is sent to a server, as a JSON Web Encryption compact token (AES key wrap, AES-CBC with HMAC). The server stores that ciphertext. It is also protected <strong>in transit</strong> with HTTPS. The app keeps a usable copy <strong>on the device</strong> so it can run. Someone with access to your unlocked device can read it.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can use Seven23 in the browser before you create an account. An account is how you sync and back up encrypted data on a server.",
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
    a: "Yes. The app and the server are open source (MIT). Point the app at your own server, or use the instance hosted in France. Setup notes are in the <a href=\"/self-host/\">self-hosting guide</a> and the <a href=\"https://seven23.readthedocs.io/en/latest/\">documentation</a>.",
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
