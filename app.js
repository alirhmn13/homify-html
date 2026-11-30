// ==========================================================
// HELPERS: small pieces reused on many pages
// ==========================================================
const $ = (id) => document.getElementById(id),
  cat = (id) => CATS.find((c) => c.id === id),
  q = (s) => String(s).replace(/"/g, '&quot;'),
  app = $('app')
const Av = (v, s = 56) =>
  `<div style="background:${cat(v.cat).bg};width:${s}px;height:${s}px;font-size:${s / 2.4}px" class="grid shrink-0 place-items-center rounded-full font-display font-bold">${v.name[0]}</div>`
const Badge =
  '<span class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800">✓ CNIC verified</span>'
const catOpts = (sel, all) =>
  `<option value="">${all}</option>` +
  CATS.map(
    (x) => `<option value="${x.id}" ${x.id === sel ? 'selected' : ''}>${x.name}</option>`,
  ).join('')
const areaOpts = (sel, all) =>
  `<option value="">${all}</option>` +
  AREAS.map((x) => `<option ${x === sel ? 'selected' : ''}>${x}</option>`).join('')
const Card = (
  v,
) => `<a href="#/vendor/${v.id}" class="card"><div class="flex items-center gap-3">${Av(v)}<div><h3 class="text-lg font-semibold">${v.name}</h3><p class="text-sm opacity-70">${cat(v.cat).icon} ${cat(v.cat).name}</p></div></div>
<p class="mt-3 text-sm">📍 ${v.area}, Lahore</p><div class="mt-2 flex items-center justify-between text-sm"><span>⭐ ${v.rating} (${v.reviews})</span><span class="font-semibold">from Rs ${v.price.toLocaleString()}</span></div>${v.verified ? `<div class="mt-3">${Badge}</div>` : ''}</a>`

// ==========================================================
// LANDING PAGE
// ==========================================================
function Landing() {
  return `<section class="mx-auto max-w-6xl px-4 pt-12 text-center"><h1 class="text-4xl font-bold leading-tight sm:text-6xl">Your skill. Our platform.<br/>Endless opportunities.</h1>
<p class="mx-auto mt-4 max-w-xl opacity-80">Find trusted women in your part of Lahore for stitching, baking, mehndi and more. Contact them directly, with no middle person.</p>
<div class="card mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-[1fr_1fr_auto]"><select id="hc" class="inp">${catOpts('', 'Any skill')}</select><select id="ha" class="inp">${areaOpts('', 'Anywhere in Lahore')}</select>
<button class="btn" onclick="location.hash='#/browse?cat='+$('hc').value+'&area='+$('ha').value">Search</button></div></section>
<section class="mx-auto mt-16 max-w-7xl px-4"><h2 class="mb-6 text-center text-3xl font-semibold">Services you can find on Homify</h2><div class="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7 lg:gap-3">${CATS.map((x) => `<a href="#/skill/${x.id}" style="background:${x.bg}" class="rounded-3xl p-6 text-center font-medium transition hover:scale-105 lg:p-3 lg:text-sm"><div class="text-5xl lg:text-4xl">${x.icon}</div><p class="mt-2">${x.name}</p></a>`).join('')}</div></section>
<section class="mx-auto mt-16 max-w-6xl px-4"><h2 class="mb-6 text-3xl font-semibold">Top-rated near you</h2><div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">${VENDORS.filter(
    (v) => v.rating >= 4.8,
  )
    .map(Card)
    .join('')}</div></section>
<section class="mx-auto mt-16 grid max-w-6xl gap-4 px-4 sm:grid-cols-3">${[
    [
      '🔍',
      'Search by skill and area',
      'Pick what you need and your neighbourhood so help is close.',
    ],
    ['👀', 'Check their work', 'See portfolios, prices and reviews before you decide.'],
    ['💬', 'Contact directly', 'Call or WhatsApp her. No middle person, no commission.'],
  ]
    .map(
      ([i, t, d]) =>
        `<div class="card text-center"><div class="text-4xl">${i}</div><h3 class="mt-2 text-xl font-semibold">${t}</h3><p class="mt-1 text-sm opacity-75">${d}</p></div>`,
    )
    .join('')}</section>
<section class="mx-auto mt-16 max-w-4xl rounded-3xl bg-brand p-10 text-center text-white"><h2 class="text-3xl font-semibold">Have a skill? Start earning from home.</h2><p class="mt-2 opacity-90">Create your free profile in two minutes.</p><a href="#/signup" class="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand">Create my profile</a></section>`
}

// ==========================================================
// BROWSE AND SKILL PAGES (search filters + seller list)
// ==========================================================
let F = {}
function Browse(c = '', a = '') {
  F = { c, a, ver: false, max: 20000 }
  const k = cat(c)
  return `<div class="mx-auto max-w-6xl px-4 py-8"><div style="background:${k ? k.bg : 'rgb(var(--soft))'}" class="rounded-3xl p-8"><h1 class="text-4xl font-bold">${k ? k.icon + ' ' + k.name : 'Browse all skills'}</h1><p class="mt-1 opacity-80">${k ? k.intro : 'Filter by skill and area to find someone close to you.'}</p></div>
<div class="mt-6 grid gap-6 md:grid-cols-[250px_1fr]"><aside class="card h-fit space-y-4"><h3 class="text-lg font-semibold">Filters</h3>
<label class="block text-sm">Skill<select class="inp mt-1" onchange="F.c=this.value;list()">${catOpts(c, 'All skills')}</select></label>
<label class="block text-sm">Area<select class="inp mt-1" onchange="F.a=this.value;list()">${areaOpts(a, 'All of Lahore')}</select></label>
<label class="block text-sm">Max price: Rs <span id="mx">20,000</span><input type="range" min="500" max="20000" step="500" value="20000" oninput="F.max=+this.value;$('mx').textContent=F.max.toLocaleString();list()" class="w-full accent-brand"/></label>
<label class="flex items-center gap-2 text-sm"><input type="checkbox" onchange="F.ver=this.checked;list()" class="accent-brand"/>Verified sellers only</label></aside>
<div><p id="cnt" class="mb-3 text-sm opacity-70"></p><div id="list"></div></div></div></div>`
}
function list() {
  const r = VENDORS.filter(
    (v) =>
      (!F.c || v.cat === F.c) &&
      (!F.a || v.area === F.a) &&
      (!F.ver || v.verified) &&
      v.price <= F.max,
  )
  $('cnt').textContent = r.length + ' seller' + (r.length !== 1 ? 's' : '') + ' found'
  $('list').innerHTML = r.length
    ? `<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${r.map(Card).join('')}</div>`
    : '<div class="card text-center">No sellers match yet. Try a different area or a higher price.</div>'
}

// ==========================================================
// SELLER PROFILE PAGE
// ==========================================================
function Profile(id) {
  const v = VENDORS.find((x) => x.id == id)
  if (!v) return NotFound()
  const k = cat(v.cat)
  return `<div class="mx-auto max-w-5xl px-4 py-8"><div style="background:${k.bg}" class="h-40 rounded-3xl"></div><div class="grid gap-6 md:grid-cols-[1fr_300px]"><div class="-mt-12 px-4">${Av(v, 96)}<h1 class="mt-3 text-4xl font-bold">${v.name}</h1>
<p class="mt-1">${k.icon} ${k.name} · 📍 ${v.area}, Lahore · ⭐ ${v.rating} (${v.reviews} reviews)</p>${v.verified ? `<div class="mt-2">${Badge}</div>` : ''}
<h2 class="mt-6 text-2xl font-semibold">About</h2><p class="mt-1 opacity-85">${v.bio}</p>
<h2 class="mt-6 text-2xl font-semibold">Services</h2><div class="mt-2 space-y-2">${v.services.map(([n, p]) => `<div class="card flex justify-between !p-4"><span>${n}</span><b>Rs ${p.toLocaleString()}</b></div>`).join('')}</div>
<h2 class="mt-6 text-2xl font-semibold">Portfolio</h2><div class="mt-2 grid grid-cols-3 gap-2">${[1, 2, 3].map(() => `<div style="background:${k.bg}" class="grid aspect-square place-items-center rounded-2xl text-4xl">${k.icon}</div>`).join('')}</div>
<h2 class="mt-6 text-2xl font-semibold">Reviews</h2><div class="card mt-2"><p>⭐⭐⭐⭐⭐ "Beautiful work and delivered on time."</p><p class="mt-1 text-sm opacity-60">Customer from Gulberg</p></div></div>
<aside class="card sticky top-24 mt-6 h-fit space-y-3 md:mt-4"><p class="text-sm opacity-70">Starting from</p><p class="text-3xl font-bold">Rs ${v.price.toLocaleString()}</p>
<a class="btn block text-center" href="https://wa.me/${v.phone}" target="_blank">Message on WhatsApp</a><a class="btn-o block text-center" href="tel:+${v.phone}">Call her</a><button class="w-full text-sm underline opacity-60" onclick="alert('Thank you. This profile has been reported for review.')">Report this profile</button></aside></div></div>`
}

// ==========================================================
// LOGIN PAGE
// ==========================================================
const Login =
  () => `<div class="mx-auto max-w-md px-4 py-12"><form class="card space-y-4" onsubmit="event.preventDefault();location.hash='#/dashboard'"><h1 class="text-3xl font-bold">Welcome back</h1>
<input class="inp" type="email" placeholder="Email" required/><input class="inp" type="password" placeholder="Password" required/><button class="btn w-full">Log in</button>
<p class="text-center text-sm">New here? <a href="#/signup" class="font-semibold text-brand">Create a seller profile</a></p></form></div>`

// ==========================================================
// SIGNUP PAGE (two steps)
// ==========================================================
let S
const fmtCnic = (s) => {
  const d = s.replace(/\D/g, '').slice(0, 13)
  return [d.slice(0, 5), d.slice(5, 12), d.slice(12)].filter(Boolean).join('-')
}
function Signup() {
  S = { step: 1, skills: [], f: {} }
  return `<div class="mx-auto max-w-lg px-4 py-12"><form id="sf" class="card space-y-4" onsubmit="signup(event)"></form></div>`
}
function sf() {
  const f = S.f,
    s = S.step
  $('sf').innerHTML =
    `<h1 class="text-3xl font-bold">Create your seller profile</h1><p class="text-sm opacity-70">Step ${s} of 2</p>` +
    (s === 1
      ? `<input class="inp" name="name" placeholder="Full name" value="${q(f.name || '')}" required/><input class="inp" name="email" type="email" placeholder="Email" value="${q(f.email || '')}" required/>
<input class="inp" name="phone" type="tel" placeholder="Phone (0300 1234567)" value="${q(f.phone || '')}" required/><input class="inp" name="password" type="password" minlength="6" placeholder="Password (6+ characters)" required/><button class="btn w-full">Continue</button>`
      : `<select class="inp" name="area" required>${areaOpts(f.area, 'Your area in Lahore')}</select><div><p class="mb-2 text-sm font-medium">Your skills</p><div id="chips" class="flex flex-wrap gap-2"></div></div>
<p id="err" role="alert" class="text-sm text-red-600"></p><div class="flex gap-3"><button type="button" class="btn-o" onclick="back()">Back</button><button class="btn flex-1">Create profile</button></div>`) +
    `<p class="text-center text-sm">Already a seller? <a href="#/login" class="font-semibold text-brand">Log in</a></p>`
  if (s === 2) chips()
}
const chips = () =>
  ($('chips').innerHTML = CATS.map((x) => {
    const on = S.skills.includes(x.id)
    return `<button type="button" onclick="tog('${x.id}')" style="${on ? 'background:rgb(var(--brand));color:#fff' : 'background:' + x.bg}" class="rounded-full px-3 py-1.5 text-sm">${x.icon} ${x.name}</button>`
  }).join(''))
const tog = (id) => {
  S.skills = S.skills.includes(id) ? S.skills.filter((x) => x !== id) : [...S.skills, id]
  chips()
}
const back = () => {
  S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }
  S.step = 1
  sf()
}
function signup(e) {
  e.preventDefault()
  S.f = { ...S.f, ...Object.fromEntries(new FormData($('sf'))) }
  if (S.step === 1) {
    S.step = 2
    return sf()
  }
  if (!S.skills.length) return ($('err').textContent = 'Choose at least one skill.')
  location.hash = '#/dashboard'
}

// ==========================================================
// SELLER DASHBOARD
// ==========================================================
let D
function Dashboard() {
  D = {
    tab: 'Overview',
    ok: false,
    vs: false,
    p: {
      name: 'Ayesha Khan',
      bio: '10 years of experience in ladies suits.',
      area: 'Johar Town',
      phone: '0300 1234567',
    },
    sv: [['Simple suit stitching', 1500]],
  }
  return `<div id="dash" class="mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[210px_1fr]"></div>`
}
function dash() {
  const t = D.tab,
    p = D.p
  let b = ''
  if (t === 'Overview')
    b = `<div class="grid gap-4 sm:grid-cols-3">${[
      ['Profile views', '128'],
      ['Contact clicks', '23'],
      ['Rating', '4.9 ⭐'],
    ]
      .map(
        ([l, v]) =>
          `<div class="rounded-2xl bg-cream p-4"><p class="text-sm opacity-70">${l}</p><p class="text-3xl font-bold">${v}</p></div>`,
      )
      .join(
        '',
      )}</div><p class="mt-6 text-sm">Profile 70% complete. Add portfolio photos to reach more customers.</p><div class="mt-2 h-3 rounded-full bg-cream"><div class="h-3 w-[70%] rounded-full bg-brand"></div></div>`
  if (t === 'Edit profile')
    b = `<form class="space-y-3" onsubmit="event.preventDefault();D.ok=true;dash()">${[
      ['name', 'Name'],
      ['area', 'Area'],
      ['phone', 'Phone / WhatsApp'],
    ]
      .map(
        ([k, l]) =>
          `<label class="block text-sm">${l}<input class="inp mt-1" value="${q(p[k])}" oninput="D.p.${k}=this.value"/></label>`,
      )
      .join(
        '',
      )}<label class="block text-sm">About you<textarea rows="4" class="inp mt-1" oninput="D.p.bio=this.value">${p.bio}</textarea></label><button class="btn">Save changes</button>${D.ok ? '<p role="status" class="text-sm text-green-700">Changes saved.</p>' : ''}</form>`
  if (t === 'My services')
    b = `<div class="space-y-2">${D.sv.map(([a, c], i) => `<div class="flex items-center justify-between rounded-2xl bg-cream p-3"><span>${a} · Rs ${c}</span><button class="text-sm text-red-600" onclick="D.sv.splice(${i},1);dash()">Remove</button></div>`).join('')}</div>
<form class="mt-4 flex flex-wrap gap-2" onsubmit="event.preventDefault();D.sv.push([$('sn').value,$('sp').value]);dash()"><input id="sn" class="inp flex-1" placeholder="Service name" required/><input id="sp" class="inp" style="width:8rem" type="number" placeholder="Price" required/><button class="btn">Add service</button></form>`
  if (t === 'Portfolio')
    b = `<div class="rounded-3xl border-2 border-dashed border-brand p-12 text-center">📸 Drag photos of your work here, or tap to upload.<p class="mt-1 text-sm opacity-60">Photo upload connects when the backend is added.</p></div>`
  if (t === 'Reviews')
    b = `<div class="rounded-2xl bg-cream p-4">⭐⭐⭐⭐⭐ "Beautiful work and delivered on time."</div>`
  if (t === 'Get verified')
    b = D.vs
      ? '<div class="rounded-2xl bg-cream p-4">✓ Submitted. We will review your CNIC photos and add the badge if all is well.</div>'
      : `<p class="mb-4 text-sm">Optional. Verified sellers get a badge and more trust from customers. Upload clear photos of both sides of your CNIC. Only our review team can see them, never customers.</p><form class="space-y-3" onsubmit="event.preventDefault();D.vs=true;dash()"><label class="block text-sm">CNIC front<input type="file" accept="image/*" required class="inp mt-1"/></label><label class="block text-sm">CNIC back<input type="file" accept="image/*" required class="inp mt-1"/></label><button class="btn">Submit for verification</button></form>`
  $('dash').innerHTML =
    `<nav class="card flex h-fit gap-2 overflow-x-auto md:flex-col">${['Overview', 'Edit profile', 'My services', 'Portfolio', 'Reviews', 'Get verified'].map((x) => `<button onclick="D.tab='${x}';D.ok=false;dash()" class="whitespace-nowrap rounded-xl px-4 py-2 text-left ${t === x ? 'bg-brand text-white' : 'hover:bg-cream'}">${x}</button>`).join('')}</nav><main class="card min-h-96"><h1 class="mb-4 text-3xl font-bold">${t}</h1>${b}</main>`
}

// ==========================================================
// NOT FOUND PAGE + ROUTER (decides which page to show)
// ==========================================================
const NotFound = () =>
  '<p class="p-20 text-center">Page not found. <a href="#/" class="text-brand">Go home</a></p>'
function route() {
  const [path, qs] = (location.hash.slice(1) || '/').split('?'),
    sp = new URLSearchParams(qs || ''),
    p = path.split('/').filter(Boolean)
  app.innerHTML = !p.length
    ? Landing()
    : p[0] === 'browse'
      ? Browse(sp.get('cat') || '', sp.get('area') || '')
      : p[0] === 'skill'
        ? Browse(p[1])
        : p[0] === 'vendor'
          ? Profile(p[1])
          : p[0] === 'login'
            ? Login()
            : p[0] === 'signup'
              ? Signup()
              : p[0] === 'dashboard'
                ? Dashboard()
                : NotFound()
  if ($('list')) list()
  if ($('sf')) sf()
  if ($('dash')) dash()
  scrollTo(0, 0)
}
addEventListener('hashchange', route)
route()
