export default [
  {
    q: "Can I connect a bank account?",
    a: "<strong>No.</strong> Seven23 does not pull transactions from a bank. You write each one down. That is the point of a fully manual budget.",
  },
  {
    q: "Is my data encrypted?",
    a: "Confidential data is encrypted <strong>on your device</strong> before it is sent to a server, as a JSON Web Encryption compact token (AES key wrap, AES-CBC with HMAC). The master key is wrapped before it is stored. The server keeps ciphertext and never sees the plaintext key. You unlock once on each device with a Passkey (WebAuthn PRF) or a Vault Passphrase. A Recovery Key is the backup. The connection is also protected with HTTPS. The app keeps a usable copy <strong>on the device</strong> so it can run. Someone with access to your unlocked device can read it.",
  },
  {
    q: "Do I need an account?",
    a: "You can use Seven23 in the browser before you sign in. Sign-in is Shellui: an email magic link, or GitHub. Apple, Microsoft, and Google are planned. An account is how you sync and back up encrypted data on a server. Unlocking the vault on a device is separate from that sign-in.",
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
    a: "Yes. The app and the server are open source (MIT), and free to use. Self-hosting v2 means <a href=\"https://github.com/sebastienbarbier/seven23_server\">seven23_server</a>, Postgres, and a <a href=\"https://github.com/shellui/identity-service\">Shellui Identity</a> instance, or pointing the server at <a href=\"https://id.shellui.com\">Shellui's hosted identity</a>. The steps and a Docker Compose file are in the <a href=\"/self-host/\">self-hosting guide</a>.",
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
