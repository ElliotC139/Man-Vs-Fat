/**
 * The two pages the connector shows a person. Their own small documents rather
 * than a screen of the app: they open in a window Claude puts up, once, and
 * should not need fifteen thousand lines of script to say Allow.
 */

const escape = (value: string): string =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function shell(title: string, body: string): string {
  return `<!doctype html>
<html lang="en-GB" class="app">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escape(title)} · QuicKcals</title>
<link rel="icon" href="/icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap">
<style>
:root{--bg:#f6f4ef;--card:#fff;--ink:#141d17;--muted:#5a655e;--line:#ebe7de;--field:#f1eee7;--action:#15803d;--soft:#e8f1ea;--ink-green:#127238;--danger:#c81e1e;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0c110e;--card:#151c18;--ink:#ecf1ed;--muted:#97a59d;--line:#232d27;--field:#1c2520;--soft:#1c2e23;--ink-green:#3fc174;--danger:#f87171;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px 16px;background:var(--bg);color:var(--ink);font:500 1rem/1.5 "Plus Jakarta Sans",system-ui,sans-serif}
main{width:100%;max-width:420px;padding:28px 24px 24px;border-radius:24px;background:var(--card);border:1px solid var(--line);box-shadow:0 8px 28px -10px rgb(24 44 32/.16)}
.mark{display:block;width:48px;height:48px;border-radius:14px;margin-bottom:18px}
h1{margin:0 0 8px;font:700 1.7rem/1.15 "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.01em;text-wrap:balance}
p{margin:0 0 16px;color:var(--muted)}
p b{color:var(--ink)}
ul{margin:0 0 18px;padding:0;list-style:none;border-top:1px solid var(--line)}
li{padding:11px 0;border-bottom:1px solid var(--line)}
li.no{color:var(--muted)}
label{display:block;margin-bottom:12px;font-size:.88rem;font-weight:600}
input{display:block;width:100%;height:50px;margin-top:5px;padding:0 15px;border:1px solid var(--line);border-radius:14px;background:var(--field);color:var(--ink);font:inherit;font-size:1rem}
button{display:block;width:100%;min-height:50px;margin-top:10px;border:0;border-radius:14px;background:var(--action);color:#fff;font:inherit;font-weight:700;cursor:pointer}
button.quiet{background:var(--soft);color:var(--ink-green)}
button:disabled{opacity:.6}
:focus-visible{outline:3px solid var(--ink-green);outline-offset:2px}
.warn{padding:12px 14px;border-radius:14px;background:var(--soft);color:var(--ink);font-size:.9rem}
.error{color:var(--danger);margin:10px 0 0}
.small{margin:16px 0 0;font-size:.85rem}
#google{margin-bottom:18px;min-height:0}
[hidden]{display:none}
</style>
</head>
<body><main><img class="mark" src="/icons/icon-192.png" alt="QuicKcals">${body}</main></body>
</html>`;
}

export const messagePage = (title: string, text: string): string =>
  shell(title, `<h1>${escape(title)}</h1><p>${escape(text)}</p>`);

export interface AuthorizePage {
  username: string | null;
  googleClientId: string | null;
  name: string;
  onThisComputer: boolean;
  returnHost: string;
  fields: Record<string, string>;
}

export function authorizePage(page: AuthorizePage): string {
  return page.username === null ? signInPage(page.googleClientId) : consentPage({ ...page, username: page.username });
}

function consentPage(page: AuthorizePage & { username: string }): string {
  const hidden = Object.entries(page.fields)
    .map(([name, value]) => `<input type="hidden" name="${escape(name)}" value="${escape(value)}">`)
    .join("");
  return shell("Connect Claude", `
<h1>Let ${escape(page.name)} use your diary?</h1>
<p>You're signed in as <b>${escape(page.username)}</b>. It will be able to:</p>
<ul>
<li>Read your food, exercise, water, notes, weight and targets, plus sleep and recovery if you use WHOOP</li>
<li>Add to your diary, and change or delete what's in it</li>
<li>Change your targets, such as calories, macros and goal weight</li>
<li class="no">Not see your password or email, or change anything else about your account</li>
</ul>
${page.onThisComputer ? `<p class="warn">This came from a program on this computer. Only allow it if you just started connecting one.</p>` : ""}
<form method="post" action="/oauth/authorize">${hidden}
<button name="decision" value="allow">Allow</button>
<button name="decision" value="deny" class="quiet">Not now</button>
</form>
<p class="small">You'll go back to ${escape(page.returnHost)}. Disconnect whenever you like in QuicKcals, in Settings under The app.</p>`);
}

function signInPage(googleClientId: string | null): string {
  return shell("Sign in", `
<h1>Sign in to QuicKcals</h1>
<p>Claude is asking to use your diary. Sign in first, and you'll be asked before anything is shared.</p>
${googleClientId ? `<div id="google" data-client="${escape(googleClientId)}"></div>` : ""}
<form id="sign-in">
<label>Username<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
<label>Password<input name="password" type="password" autocomplete="current-password" required></label>
<button>Sign in</button>
<p class="error" id="error" role="alert" hidden></p>
</form>
<script>
(() => {
  const error = document.getElementById("error");
  const button = document.querySelector("#sign-in button");
  async function send(url, body) {
    error.hidden = true;
    button.disabled = true;
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      // The same address, now signed in, is the page that asks.
      if (res.ok) return location.reload();
      const data = await res.json().catch(() => ({}));
      error.textContent = typeof data.error === "string" ? data.error : "That didn't work. Please try again.";
    } catch {
      error.textContent = "Couldn't reach QuicKcals. Check your connection and try again.";
    }
    error.hidden = false;
    button.disabled = false;
  }
  document.getElementById("sign-in").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    send("/api/auth/login", { username: form.get("username"), password: form.get("password") });
  });
  const google = document.getElementById("google");
  window.onGoogleLibraryLoad = () => {
    window.google.accounts.id.initialize({ client_id: google.dataset.client, callback: (r) => send("/api/auth/google", { credential: r.credential }) });
    window.google.accounts.id.renderButton(google, { theme: "outline", size: "large", width: Math.min(360, google.clientWidth) });
  };
})();
</script>
${googleClientId ? `<script src="https://accounts.google.com/gsi/client" async></script>` : ""}`);
}
