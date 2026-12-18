---
title: "Seven23 v2 and Shellui"
date: "2026-12-18"
author: "Sébastien Barbier"
description: "Seven23 v2 signs you in with Shellui, keeps the encryption key on your device, and stays free and open source. Backend 2.0.0, web app 3.0.0."
---

Seven23 v2 is here. The backend is 2.0.0 and the web app is 3.0.0. It is still the manual budget I open every day: you type the transactions, the app adds them up, and the numbers stay encrypted. What changed is how you sign in, and how a device unlocks the vault.

The project stays free, and it stays open source. That has been true since 2011.

## Why sign-in moved to Shellui

Accounts used to live inside seven23_server: a username, a password, and the mail that resets them. That is a lot of machinery for a budget app to keep healthy. [Shellui Identity](https://github.com/shellui/identity-service) already signs people in, so v2 uses it.

You sign in with an email magic link, or with GitHub. Apple, Microsoft, and Google are planned. The account has no password of its own.

The web app runs through [`@shellui/sdk`](https://www.npmjs.com/package/@shellui/sdk). Shellui is the frame around the product: it handles sign-in and gives Seven23 the whole window. I spend the time on transactions, categories, and reports. Shellui spends the time on sessions, tokens, and providers.

If you host Seven23 yourself, you can run Identity next to the server, or point the app at the hosted service at [id.shellui.com](https://id.shellui.com).

## The key stays on the device

Sign-in and encryption answer two different questions. Shellui answers who you are. The vault answers whether this device can read the budget.

The app creates a master key on the device and wraps it before anything is stored. The server receives the wrapped key and the encrypted budget. It does not receive the plaintext key, and it cannot unwrap it. That is the same zero-knowledge promise as before, held without a login password.

On a new device you unlock once.

A Passkey uses WebAuthn PRF. The authenticator derives a secret, that secret unwraps the master key, and you do not type it. A Vault Passphrase does the same job with words you can remember. After the first unlock, the key stays on that device, so the next visit does not ask again.

A Recovery Key is the backup. It is shown once. Write it down and keep it off the server. If the device is gone and the passphrase is forgotten, the Recovery Key unwraps the same master key.

If you already use Seven23, you unlock once with your previous password, or with the recovery key you already saved. The ciphertext stays as it is. The budget is not re-encrypted, and it is not replaced.

## Self-hosting with Identity

Running v2 yourself means [seven23_server](https://github.com/sebastienbarbier/seven23_server) beside Shellui Identity. Postgres holds the budget database. Identity signs people in and publishes the public keys the server uses to check access tokens. The server never shares Identity's signing key, and it still never sees the budget key.

You can skip the Identity container and point the server at [https://id.shellui.com](https://id.shellui.com) instead. The longer guide, including how mail and GitHub are set up, is on the [self-hosting page](/self-host/).

This Compose file is the short path. Replace both secrets before you start. `IDENTITY_ISSUER` is the address the browser uses. `IDENTITY_SERVICE_URL` is Identity on the Docker network.

```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: seven23
      POSTGRES_PASSWORD: change-me
      POSTGRES_DB: seven23
    volumes:
      - postgres-data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:8-alpine
    restart: unless-stopped

  identity:
    image: shellui/identity-service:0.19.1
    depends_on:
      - redis
    ports:
      - "8001:8000"
    environment:
      SECRET_KEY: change-me-to-a-long-random-string
      DEBUG: "true"
      ALLOWED_HOSTS: localhost,127.0.0.1,identity
      REDIS_URL: redis://redis:6379/0
      JWT_ISSUER: http://localhost:8001
      JWT_AUDIENCE: seven23
      MAGIC_LINK_ENABLED: "true"
      CORS_ALLOW_ALL_ORIGINS: "true"
      SQLITE_PATH: /app/data/db.sqlite3
    volumes:
      - identity-data:/app/data
    restart: unless-stopped

  seven23:
    image: sebastienbarbier/seven23:v2.0.0
    depends_on:
      - postgres
      - identity
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://seven23:change-me@postgres:5432/seven23
      SECRET_KEY: change-me-to-another-long-random-string
      IDENTITY_SERVICE_URL: http://identity:8000
      IDENTITY_ISSUER: http://localhost:8001
      IDENTITY_AUDIENCE: seven23
    restart: unless-stopped

volumes:
  postgres-data:
  identity-data:
```

Point the app at that Identity URL with `@shellui/sdk`:

```js
backend: {
  type: "shellui",
  url: "http://localhost:8001",
}
```

With `DEBUG` set to true, magic-link messages show up in the Identity log. That is enough to try the stack on your machine. A public host needs `DEBUG` off, a JWT private key, and real mail. The [Identity handbook](https://docs.shellui.com/identity/) is the reference.

## Since 2011

Seven23 is MIT licensed. The app, the server, and this website are public, and free to use. v2 does not change that.

If something breaks, the [issue tracker](https://github.com/sebastienbarbier/seven23/issues) is still the right place.

Thanks for reading, and for typing your own numbers, if you do.
