(() => {
  const $ = (id) => document.getElementById(id),
    pad = (n) => String(n).padStart(2, '0'),
    bn = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {}
    },
  };
  let target = null,
    arrived = false;

  /* ---------- Drawing ---------- */
  const at = (x, y, s, body, flip = 1) => `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">${body}</g>`;
  const DARK = '#04201d';
  const coconut = (cls) =>
    `<g class="sway ${cls}"><path d="M-5 0Q6-70 16-168L22-168Q16-70 8 0Z" fill="${DARK}"/>${[
      [-82, 2],
      [-66, 44],
      [-52, -42],
      [-8, -66],
      [44, -56],
      [82, -14],
      [78, 34],
      [42, 58],
      [-30, 64],
    ]
      .map(
        ([a, b]) =>
          `<path d="M19-168Q${19 + a * 0.5} ${-168 + b * 0.5 - 32} ${19 + a} ${-168 + b}Q${19 + a * 0.5} ${-168 + b * 0.5 - 10} 19-168Z" fill="${DARK}"/>`,
      )
      .join('')}<circle cx="13" cy="-160" r="6" fill="#0d3a30"/><circle cx="25" cy="-158" r="6" fill="#0d3a30"/></g>`;
  const banana = (cls) =>
    `<g class="sway ${cls}"><path d="M-5 0L-2-60H4L7 0Z" fill="#0b3b30"/>${[
      [-56, -70],
      [-34, -104],
      [4, -122],
      [40, -100],
      [58, -62],
    ]
      .map(
        ([a, b]) =>
          `<path d="M1-54Q${a * 0.2 - 10} ${b * 0.9} ${a} ${b}Q${a * 0.75 + 12} ${b * 0.55} 1-54Z" fill="#0f5a3f"/><path d="M1-54Q${a * 0.4} ${b * 0.85} ${a} ${b}" stroke="#2c8259" stroke-width="1.5" fill="none"/>`,
      )
      .join('')}</g>`;
  const house = `<path d="M-74-46H74V4H-74Z" fill="#3b2a20"/><path d="M-74-46H74V-38H-74Z" fill="#24180f"/><g stroke="#523c2c" stroke-width="1.5"><path d="M-60-38V4M-46-38V4M-32-38V4M30-38V4M46-38V4M62-38V4"/></g><path d="M-92-40Q-52-66-44-98Q0-108 44-98Q52-66 92-40Q0-54-92-40Z" fill="#8a6234"/><path d="M-44-98Q0-108 44-98Q48-84 58-70Q0-84-58-70Q-48-84-44-98Z" fill="#a97a41"/><path d="M-14-34H14V4H-14Z" fill="#ffc766"/><path d="M-14-34H0V4H-14Z" fill="#e89a3c"/><path d="M34-30H56V-13H34Z" fill="#ffc766"/><path d="M45-30V-13M34-21H56" stroke="#3b2a20" stroke-width="2"/><path d="M-84 4H84V11H-84Z" fill="#6b4a31"/>`;
  const field = `<g transform="translate(-112 0)"><path d="M-1.5 0L0-122H3L3 0Z" fill="#12392f"/><g class="sway" style="transform-origin:1px -122px"><path d="M1-122Q-12.0 -131.0 -25 -120Q-10.700000000000001 -123.0 1-122Z" fill="#12392f"/><path d="M1-122Q-9.0 -139.0 -19 -136Q-8.0 -131.0 1-122Z" fill="#12392f"/><path d="M1-122Q-1.5 -144.0 -4 -146Q-1.25 -136.0 1-122Z" fill="#12392f"/><path d="M1-122Q8.0 -142.0 15 -142Q7.3 -134.0 1-122Z" fill="#12392f"/><path d="M1-122Q14.0 -134.0 27 -126Q12.700000000000001 -126.0 1-122Z" fill="#12392f"/><path d="M1-122Q12.0 -126.0 23 -110Q10.9 -118.0 1-122Z" fill="#12392f"/><path d="M1-122Q-9.0 -125.0 -19 -108Q-8.0 -117.0 1-122Z" fill="#12392f"/></g></g><g transform="translate(-52 2) scale(1.15)"><path d="M-1-84H2V-60H-1Z" fill="#6b4a31"/><path d="M-36 2Q-44-30-26-52Q-10-72 0-74Q12-70 28-50Q44-28 36 2Z" fill="#c98f3e"/><path d="M0-74Q12-70 28-50Q44-28 36 2H8Q20-36 0-74Z" fill="#a87230"/><path d="M-24-44L-28-6M-10-62L-14-4M4-66L4-6M18-50L22-8" stroke="#e2b264" stroke-width="1.6" fill="none"/></g><g transform="translate(6 2) scale(.72)"><path d="M-1-84H2V-60H-1Z" fill="#6b4a31"/><path d="M-36 2Q-44-30-26-52Q-10-72 0-74Q12-70 28-50Q44-28 36 2Z" fill="#c98f3e"/><path d="M0-74Q12-70 28-50Q44-28 36 2H8Q20-36 0-74Z" fill="#a87230"/><path d="M-24-44L-28-6M-10-62L-14-4M4-66L4-6M18-50L22-8" stroke="#e2b264" stroke-width="1.6" fill="none"/></g>`;
  const cow = (id, coat, shade) =>
    `<path d="M-19-14L-20 3M20-14L19 3" stroke="${shade}" stroke-width="4.6"/><path id="${id}Tail" d="M-28-31Q-35-24-33-9L-35-5" stroke="${shade}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-25-15L-26 4M14-14L14 4" stroke="${coat}" stroke-width="5"/><path d="M-30-29Q-28-35-18-34Q-2-32 8-35Q13-43 19-36Q27-32 25-20Q22-12 12-12Q-4-9-24-12Q-32-18-30-29Z" fill="${coat}"/><g id="${id}Head"><path d="M14-34L36-41Q40-43 44-40L54-33Q56-29 51-28L40-29L24-15Z" fill="${coat}"/><path d="M50-35.5L54-33Q56-29 51-28L48-28.5Z" fill="${shade}"/><path d="M37-41Q34-50 39-53M41-41Q42-49 47-51" stroke="#f0e2c0" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M37-39L28-41L33-35Z" fill="${shade}"/><circle cx="43.5" cy="-36.5" r="1.3" fill="#1c110c"/></g>`;
  const patch = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const boat = `<path d="M-6-20V-176" stroke="#3a2418" stroke-width="5"/><path d="M-10-172L-84 0" stroke="#3a2418" stroke-width="1.6"/><g id="sail"><path d="M-10-172Q64-150 66-60Q30-42-10-46Q14-108-10-172Z" fill="#f3e3bd"/>${patch('M-10-172Q26-162 46-132Q22-126 2-132Q0-152-10-172Z', '#e2203a')}${patch('M2-132Q22-126 46-132Q62-106 65-76Q34-70 3-76Q8-104 2-132Z', '#f2a03d')}${patch('M24-129Q36-129 46-132Q62-106 65-76Q48-73 32-73Q34-104 24-129Z', '#0f7a58')}<path d="M-10-46L66-60" stroke="#3a2418" stroke-width="2.4"/></g><path id="oarIn" d="M-92-21L22-5" stroke="#3a2418" stroke-width="4" stroke-linecap="round"/><g transform="scale(-1 1)"><path d="M-150-30Q-112 2-30 4H40Q116 0 160-52Q136 32 44 36H-40Q-124 32-150-30Z" fill="#2a1710"/><path d="M-138-14Q-104 10-30 12H42Q108 8 146-26" stroke="#e2203a" stroke-width="4" fill="none"/><path d="M-92 4Q-88-38-50-38Q-14-38-10 5Z" fill="#a8743a"/><path d="M-74 4Q-72-34-50-38M-28 5Q-30-34-50-38" stroke="#6f4a22" stroke-width="2.5" fill="none"/></g><g class="crew"><g id="majhi"><ellipse cx="-113.5" cy="-11" rx="4" ry="2.2" fill="#5b3a27"/><ellipse cx="-104.5" cy="-11" rx="4" ry="2.2" fill="#5b3a27"/><path d="M-117.5-37H-100.5Q-98-25-99-13.5Q-109-10.5-119-13.5Q-120-25-117.5-37Z" fill="#b5323f"/><path d="M-118.8-28Q-109-25.5-99.2-28M-119.2-20Q-109-17.5-98.8-20M-114.5-37Q-116-24-115.5-12.5M-104-37Q-102.5-24-103-12.5" stroke="#f3dcc0" stroke-width=".9" fill="none" opacity=".85"/><path d="M-111-37H-107Q-105-24-107.5-11.5L-111.5-11.6Q-109.5-24-111-37Z" fill="#8c2431"/><path d="M-118-35V-46Q-118-56-109-56T-100-46V-35Z" fill="#fff4dc"/><path d="M-118-36.4H-100" stroke="#8c2431" stroke-width="2.6"/><circle cx="-109" cy="-35.6" r="2.4" fill="#b5323f"/><circle cx="-109" cy="-65" r="8" fill="#5b3a27"/><path d="M-117-66Q-116-75-109-75T-101-66Z" fill="#1c110c"/></g>
<path id="oar" stroke="#3a2418" stroke-width="4" stroke-linecap="round"/><g id="net" fill="none" stroke="#f6ecd2" stroke-linecap="round"><path id="line" stroke-width="1.3"/><path id="mesh" stroke-width="1" opacity=".85"/><path id="rim" stroke-width="2.2" stroke-dasharray=".1 4.2"/><path id="rim2" stroke-width="1"/></g><g id="fish" fill="#dfe9ea"><path d="M-7 0Q0-5 6 0L11-4V4L6 0Q0 5-7 0Z"/><path d="M-7 0Q0-5 6 0L11-4V4L6 0Q0 5-7 0Z"/><path d="M-7 0Q0-5 6 0L11-4V4L6 0Q0 5-7 0Z"/></g>
<path id="arms" fill="none" stroke="#5b3a27" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const petals = (n, l, w, spread, c) =>
    [...Array(n)]
      .map(
        (_, i) =>
          `<path transform="rotate(${-spread + (2 * spread * i) / (n - 1)})" d="M0 0Q${-w} ${-l * 0.55} 0 ${-l}Q${w} ${-l * 0.55} 0 0Z" fill="${c}"/>`,
      )
      .join('');
  const shapla = `<ellipse cy="4" rx="64" ry="11" fill="#041d1a" opacity=".45"/>${petals(9, 62, 15, 84, '#e6cfd6')}${petals(7, 60, 15, 58, '#fff')}${petals(5, 48, 13, 34, '#fdebf0')}${petals(5, 22, 5, 42, '#ffc23d')}`;
  const pad1 = (rx) =>
    `<ellipse rx="${rx}" ry="${rx * 0.25}" cy="4" fill="#06382d"/><path d="M0 0L${rx * 0.8} ${-rx * 0.15}A${rx} ${rx * 0.25} 0 1 0 ${rx * 0.96} ${rx * 0.06}Z" fill="#1c7a50"/><path d="M0 0L${-rx * 0.8} ${-rx * 0.08}M0 0L${-rx * 0.45} ${rx * 0.17}M0 0L${rx * 0.3} ${rx * 0.2}M0 0L${-rx * 0.1} ${-rx * 0.22}" stroke="#48a070" stroke-width="1.4"/>`;
  const doel = `<path d="M-3 0V210H5V0Z" fill="#6d5128"/><path d="M-5 44H7M-5 104H7M-5 164H7" stroke="#8d6c38" stroke-width="3"/><g id="bird"><g id="tail"><path d="M-15-22L-62-58L-52-64L-8-32Z" fill="#0a1220"/><path d="M-20-26L-58-55L-54-59Z" fill="#fff"/></g><path d="M-20-22Q-12-46 12-44Q16-64 32-62Q45-60 44-48L57-44L43-41Q38-12 8-8Q-14-8-20-22Z" fill="#0a1220"/><path d="M34-30Q26-8 6-8Q-10-8-16-18Q12-14 34-30Z" fill="#fff"/><path d="M-14-26Q4-34 20-28Q4-22-14-26Z" fill="#fff"/><circle cx="36" cy="-51" r="2.4" fill="#ffe9b0"/><path d="M4-9V0M12-9V0" stroke="#0a1220" stroke-width="2.5"/></g>`;
  const craft = `<defs><radialGradient id="redLight"><stop stop-color="#ff3b4e" stop-opacity=".8"/><stop offset="1" stop-color="#ff3b4e" stop-opacity="0"/></radialGradient><radialGradient id="whiteLight"><stop stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="v2"><stop stop-color="#fff4dc" stop-opacity="0"/><stop offset="1" stop-color="#fff4dc" stop-opacity=".8"/></linearGradient></defs><path d="M-560-3.5L-62-2V2L-560 3.5Z" fill="url(#v2)"/><path d="M12-7L-8-26H-19L-6-7Z" fill="#b8c6bf"/><path d="M-56-4L-73-37H-58L-32-8Z" fill="#0f7a58"/><circle cx="-57" cy="-23" r="5.4" fill="#f42a41"/><path d="M-62-3C-54-7.5-38-8.5-20-8.5H30C46-8.5 57-5 61 0C62 4 52 8 32 8H-20C-42 8-56 3-62-3Z" fill="#fffaf0"/><path d="M-50 2.5H60C57 6 48 8 32 8H-20C-34 8-43 6-50 2.5Z" fill="#cfd9d3"/><path d="M-34-2.5H34" stroke="#4b6f66" stroke-width="2.6" stroke-dasharray="2.6 4.4" stroke-linecap="round"/><path d="M44-6Q51-4.5 55-1.8H46Z" fill="#4b6f66"/><path d="M-54-2L-76 4H-67L-40 1Z" fill="#dfe8e2"/><path d="M20 2L-18 30H-31L-10 2Z" fill="#eef2ec"/><path d="M-10 2L-31 30H-26L-2 2Z" fill="#b8c6bf"/><g class="blink"><circle cx="-25" cy="30" r="22" fill="url(#redLight)"/><circle cx="-25" cy="30" r="5" fill="#ff3b4e"/></g><g class="blink two"><circle cx="-66" cy="-38" r="15" fill="url(#whiteLight)"/><circle cx="-66" cy="-38" r="3.8" fill="#fff"/></g>`;
  const sister = `<path id="sisLegs" stroke="#8a5a3c" stroke-width="4" stroke-linecap="round"/><path d="M-6-36H6L12-10Q0-6-12-10Z" fill="#ff7f6b"/><path d="M-11-14Q0-10 11-14L12-10Q0-6-12-10Z" fill="#fff4dc"/><path id="sisArms" stroke="#8a5a3c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="sisTail" stroke="#1c110c" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle id="sisHair" cy="-44.5" r="8.2" fill="#1c110c"/><ellipse id="sisFace" cy="-42.3" ry="6.3" fill="#8a5a3c"/><path id="sisFringe" fill="#1c110c"/><circle id="sisBow" r="3" fill="#ffd257"/>`;
  const chula = `<path d="M-20 4Q-22-14-12-15H12Q22-14 20 4Z" fill="#a4582f"/><path d="M-8 4Q-8-7 0-7T8 4Z" fill="#2a120a"/><path id="flame" d="M0-6Q6 0 3 4H-3Q-6 0 0-6Z" fill="#ffb53d"/><path d="M-17-29Q-20-14 0-14T17-29Z" fill="#3a3f46"/><ellipse cy="-29" rx="17" ry="4" fill="#59616b"/><ellipse cy="-29.500" rx="12" ry="2.400" fill="#fff4dc"/><path d="M-14 4L-34 7M-12 2L-30 1" stroke="#6b4a31" stroke-width="3.500" stroke-linecap="round"/>`;
  const steamPuffs = '<circle class="steam" r="8" fill="url(#puff)" opacity="0"/>'.repeat(5);
  const mumCook = `<path d="M-18 1Q-20-10-6-15L12-14Q30-9 32 1Q8 6-18 1Z" fill="#b5185a"/><path d="M-18 1Q8 6 32 1L31-3Q8 2-18-3Z" fill="#ffd257"/><path d="M-8-40Q2-43 10-38L14-12Q2-6-9-12Z" fill="#b5185a"/><path d="M-8-40Q6-32 13-14L9-11Q2-27-9-33Z" fill="#ffd257"/><path id="mumArm" d="M-6-34L-19-27L-30-31" stroke="#8a5a3c" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="spoon" d="M-30-38L-38-24" stroke="#d9b27a" stroke-width="2.600" stroke-linecap="round"/><circle cx="-1" cy="-48" r="8" fill="#8a5a3c"/><path d="M-8-52Q-7-60 2-59Q13-57 12-44Q12-36 9-33L3-39Q7-50-8-52Z" fill="#8f1147"/><path d="M-8-52Q-7-60 2-59Q13-57 12-44" stroke="#ffd257" stroke-width="1.800" fill="none"/>`;
  const dadSit = `<path d="M-25 1Q-29-9-14-13L10-15Q25-11 24 1Q0 6-25 1Z" fill="#3f74b0"/><path d="M-24-3H23M-20-9H20M-10-13L-12 2M4-14L5 3" stroke="#cfe0f2" stroke-width="1.200"/><path d="M-10-42Q0-46 10-42L13-11Q0-7-12-11Z" fill="#fff4dc"/><path id="dadArm" d="M8-39L20-29L12-22" stroke="#f1e2c2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8-39L-14-24L-5-20" stroke="#f1e2c2" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path id="cup" d="M4-28H13V-20Q8-17 4-20Z" fill="#e2653a"/><circle cx="1" cy="-52" r="8.600" fill="#7a4d35"/><path d="M-9-51Q-9-63 1-63T11-54Q-3-57-5-48Q-8-46-9-51Z" fill="#1c110c"/>`;
  const child = `<path d="M-7-16L-9 0H-3L0-11L4 0H10L7-16Z" fill="#f3e6c8"/><path d="M-8-38H8L9-13H-9Z" fill="#f58a3c"/><path d="M-8-29H8V-24H-8Z" fill="#fff4dc"/><path d="M-6-35L8-52M6-35L17-49" stroke="#8a5a3c" stroke-width="4.6" stroke-linecap="round"/><circle cx="-1" cy="-46" r="8" fill="#8a5a3c"/><path d="M-9-45Q-11-55-1-55.500T8-49Q2-51-2-49T-9-45Z" fill="#1c110c"/><rect x="7" y="-56" width="9" height="6" rx="2" fill="#a97a41" transform="rotate(12 11 -53)"/>`;
  const kite = `<path id="string" stroke="#fff4dc" stroke-width="1.1" opacity=".75" fill="none"/><g id="kite"><g id="kiteTail"><path d="M0 30Q-11 46 1 60T-3 92" stroke="#ffd257" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-7 52L1 60L-8 64ZM9 54L1 60L10 66Z" fill="#e2203a"/></g><path d="M0-32L27 0L0 31L-27 0Z" fill="#ffd257"/><path d="M0-32L27 0H0ZM0 31L-27 0H0Z" fill="#e2203a"/><path d="M0-32V31M-27 0Q0-13 27 0" stroke="#7a2a18" stroke-width="1.6" fill="none"/></g>`;
  const jumper = `<path d="M-13 0Q-2-8 10-1Q12 0 10 1Q-2 7-13 0Z" fill="#dfe9ea"/><path d="M-11 0L-20-6V6Z" fill="#b9cccd"/><path d="M-6-3Q2-7 8-2Q0-3-6-3Z" fill="#7fa3a0"/>`;
  let geo = null,
    run = null,
    frame = 0,
    timer = 0,
    size = '';
  function draw() {
    const W = $('page').clientWidth,
      H = window.innerHeight,
      m = W < 700;
    let R = 11;
    const rnd = () => (R = (R * 16807) % 2147483647) / 2147483647;
    const T = $('page').clientHeight,
      k = m ? clamp((T - wordsEnd) / 395, 0.56, 1) : 1,
      u = m ? 0.62 * k : Math.max(0.72, Math.min(W / 1200, H / 760, 1.7)),
      hz = Math.round(m ? Math.max(T * 0.665, wordsEnd + 185 * k) : T * 0.66),
      sr = (m ? 122 : 142) * u,
      sx = W * (m ? 0.43 : 0.64),
      sy = hz - sr * (m ? 1.02 : 1.08);
    const crown = (n, y, h, c) => {
      let d = `M0 ${hz + 3}V${y}`;
      const w = W / n;
      for (let i = 0; i < n; i++) d += `q${w / 2} ${-h * (0.5 + rnd()) * 2} ${w} 0`;
      return `<path d="${d}V${hz + 3}Z" fill="${c}"/>`;
    };
    const stars = [...Array(m ? 26 : 60)]
      .map(
        () =>
          `<circle cx="${(rnd() * W) | 0}" cy="${(rnd() * hz * 0.42) | 0}" r="${(0.5 + rnd() * 0.8).toFixed(1)}" fill="#fff4dc" opacity="${(0.2 + rnd() * 0.5).toFixed(2)}"/>`,
      )
      .join('');
    const glints = [...Array(m ? 11 : 14)]
      .map((_, i) => {
        const w = sr * 1.9 * (1 - i / 22) * (0.55 + 0.45 * rnd());
        return `<rect class="glint" x="${sx - w / 2 + rnd() * 20 - 10}" y="${hz + 12 * u + i * 13 * u}" width="${w}" height="${(3.5 + i * 0.3) * u}" rx="2" fill="${i % 3 ? '#ff6a55' : '#ffc37a'}"/>`;
      })
      .join('');
    const ripples = [...Array(m ? 12 : 26)]
      .map(
        () =>
          `<rect class="glint" x="${(rnd() * W) | 0}" y="${(hz + 20 + rnd() * (T - hz - 30)) | 0}" width="${((40 + rnd() * 90) * u) | 0}" height="2" rx="1" fill="#8fd0ad" opacity=".3"/>`,
      )
      .join('');
    const bank = hz + 20 * u,
      bx = W - 150 * u;
    // The boat comes home and rests before the river bank (on phones: lower on the water), so it never covers the family.
    const far = m ? 0.5 * k : 0.78 * u,
      farX = m ? W * 0.2 : Math.max(W * 0.31, Math.min(64, Math.max(20, W * 0.05)) + 262 + 138 * far),
      // The cows face each other with clear air between them. On narrow phones they stand further left, away from the white flowers.
      cowX = m ? clamp((W - 389 * u - farX) / far - 133, -44, 16) : 66,
      // On phones the boat keeps above the big flower, so the majhi and his net stay in view. With little water it is a bit smaller.
      water = (T - hz) / k,
      bs = m ? clamp(0.48 + (water - 210) / 500, 0.48, 0.52) * k : 0.92 * u,
      boatY = hz + (m ? Math.min(140 * k, T - hz - 68 * k - 57 * bs) : 104 * u),
      boatEnd = m ? W * 0.43 : W - 445 * u - 158 * bs;
    const kash = [...Array(m ? 7 : 10)]
      .map((_, i) => {
        const h = 30 + rnd() * 24,
          l = -6 + rnd() * 14,
          x = 375 - i * (m ? 12 : 9.5);
        return at(
          W - x * u,
          bank + (19 - i * 1.9) * u,
          u * 0.8,
          `<g class="grass"><path d="M0 0Q2 ${-h * 0.6} ${l} ${-h}" stroke="#4d8a60" stroke-width="2" fill="none"/><path d="M${l * 0.7} ${-h * 0.75}Q${l - 6} ${-h - 3} ${l + 4} ${-h - 21}Q${l + 8} ${-h} ${l * 0.7} ${-h * 0.75}Z" fill="#fdf6e6"/></g>`,
        );
      })
      .join('');
    const birds = '<g opacity="0"><path d="M-13-8Q-6-9 0 0Q6-9 13-8Q5-6 0 3Q-5-6-13-8Z" fill="#0a2b26"/></g>'.repeat(7);
    $('scene').setAttribute('viewBox', `0 0 ${W} ${T}`);
    const layers =
      `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#04302b"/><stop offset=".5" stop-color="#0c5546"/><stop offset=".76" stop-color="#5d8a5c"/><stop offset=".93" stop-color="#eebb6c"/><stop offset="1" stop-color="#ffd493"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#c39a5c"/><stop offset=".13" stop-color="#4b8a68"/><stop offset=".45" stop-color="#0e5145"/><stop offset="1" stop-color="#04231f"/></linearGradient><radialGradient id="halo"><stop offset=".5" stop-color="#ffb35c" stop-opacity=".6"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient><radialGradient id="puff"><stop stop-color="#fff4dc"/><stop offset="1" stop-color="#fff4dc" stop-opacity="0"/></radialGradient><radialGradient id="lamp"><stop stop-color="#ffcf73" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf73" stop-opacity="0"/></radialGradient><linearGradient id="streak"><stop stop-color="#fff4dc" stop-opacity="0"/><stop offset="1" stop-color="#fff4dc"/></linearGradient><linearGradient id="paddy" x2="0" y2="1"><stop stop-color="#5d9a4a"/><stop offset="1" stop-color="#1f6a45"/></linearGradient></defs>
  <rect width="${W}" height="${hz}" fill="url(#sky)"/>${stars}
  <circle cx="${sx}" cy="${sy}" r="${sr * 1.55}" fill="url(#halo)"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="#f42a41"/>
  <g id="flock" opacity="0">${birds}</g><g id="meteor" opacity="0"><path d="M-70-.8L0-1.6V1.6L-70 .8Z" fill="url(#streak)"/></g>
  ${crown(m ? 9 : 20, hz - 16 * u, 15 * u, '#2f6b4c')}
  <g id="far">${at(farX, hz - 6 * u, far, field)}</g>
  ${crown(m ? 14 : 34, hz - 7 * u, 7 * u, '#14523d')}
  <rect y="${hz - 7 * u}" width="${W}" height="${11 * u}" fill="url(#paddy)"/>
  ${at(farX + cowX * far, hz - 1 * u, far * 0.86, cow('cowA', '#efe4cb', '#c9b897'))}${at(farX + (cowX + 106) * far, hz - 1 * u, far * 0.74, cow('cowB', '#8a5835', '#5f3a22'), -1)}
  <rect y="${hz + 3 * u}" width="${W}" height="${T - hz}" fill="url(#water)"/>${glints}${ripples}
  @@SPLIT@@
  ${at(W - 272 * u, bank - 4 * u, u * 0.92, coconut('b'))}${at(W - 28 * u, bank - 14 * u, u * 1.35, coconut(''), -1)}${at(W - 222 * u, bank - 4 * u, u * 0.8, banana('c'))}
  <path d="M${W} ${bank + 44 * u}V${bank - 26 * u}Q${W - 150 * u} ${bank - 26 * u} ${W - 250 * u} ${bank - 6 * u}T${W - 385 * u} ${bank + 20 * u}Q${W - 200 * u} ${bank + 46 * u} ${W} ${bank + 44 * u}Z" fill="#0a3a2d"/><path d="M${W} ${bank - 26 * u}Q${W - 150 * u} ${bank - 26 * u} ${W - 250 * u} ${bank - 6 * u}T${W - 385 * u} ${bank + 20 * u}Q${W - 250 * u} ${bank + 6 * u} ${W} ${bank - 8 * u}Z" fill="#2f7a4b"/>
  ${at(bx - 34 * u, bank - 112 * u, u, '<circle class="smoke" r="13" fill="url(#puff)" opacity="0"/>'.repeat(5))}
  ${at(bx, bank - 22 * u, u, house)}<circle class="glow" cx="${bx}" cy="${bank - 36 * u}" r="${78 * u}" fill="url(#lamp)"/>
  ${at(W - 38 * u, bank - 8 * u, u * 0.86, banana('b'))}${kash}
  ${at(W - 55 * u, bank + 27 * u, u * 0.8, mumCook)}${at(W - 93 * u, bank + 29 * u, u * 0.8, chula)}<circle id="fire" cx="${W - 93 * u}" cy="${bank + 20 * u}" r="${34 * u}" fill="url(#lamp)"/>${at(W - 93 * u, bank + 2 * u, u * 0.62, steamPuffs)}${at(W - 133 * u, bank + 28 * u, u * 0.8, `<g id="dad">${dadSit}</g>`)}${at(W - (m ? 212 : 211) * u, bank + 23 * u, u * (m ? 1 : 0.94), `<g id="sis">${sister}</g>`)}
  ${at(W - (m ? 250 : 247) * u, bank + 16 * u, u * (m ? 1.12 : 1.06), child + at(12, -53, 1, kite))}
  ${[...Array(7)].map(() => `<circle class="fly" cx="${W - (40 + rnd() * 300) * u}" cy="${bank - (5 + rnd() * 70) * u}" r="${1.8 * u + 0.6}" fill="#ffe58a"/>`).join('')}
  <g id="splash" fill="none" stroke="#cfe6d6" stroke-width="1.4"><ellipse/><ellipse/><ellipse/></g><g id="jumper" opacity="0">${jumper}</g>
  <g id="nouka">${at(0, boatY, bs, `<ellipse cy="37" rx="150" ry="7" fill="#04231f" opacity=".45"/><g class="crew"><g id="rings" fill="none" stroke="#cfe6d6" stroke-width="1.6"><ellipse cx="-212" cy="37"/><ellipse cx="-212" cy="37"/></g></g><g id="rock">${boat}</g>`)}</g>
  ${m ? '' : at(W * 0.5, T - 34 * u, u * 0.8, pad1(80))}${at(W * (m ? 0.86 : 0.93), T - (m ? 52 : 64) * u, u * (m ? 0.9 : 1), pad1(96))}
  ${at(W * (m ? 0.1 : 0.05), T - 20 * u, u * 1.2, pad1(110))}${at(W * (m ? 0.46 : 0.2), T - (m ? 14 : 22) * u, u, pad1(90))}
  <g class="bobb">${at(W * (m ? 0.26 : 0.125), T - (m ? 26 : 30) * u, u * (m ? 1.05 : 1.3), shapla)}</g><g class="bobb">${at(W * (m ? 0.72 : 0.275), T - (m ? 16 : 16) * u, u * (m ? 0.8 : 0.85), shapla)}</g>
  ${at(W * (m ? 0.9 : 0.85), T - (m ? 96 : 92) * u, u * (m ? 0.8 : 0.95), doel, -1)}
  ${arrived ? [...Array(m ? 8 : 14)].map((_, i) => `<path class="fanush" opacity="0" d="M-13-34Q0-44 13-34L9 0H-9Z" fill="${i % 2 ? '#ffb84d' : '#ff7a45'}"/>`).join('') : ''}`.split(
        '@@SPLIT@@',
      );
    $('scene').innerHTML = layers[0];
    $('front').innerHTML = layers[1];
    $('front').setAttribute('viewBox', `0 0 ${W} ${T}`);
    // On phones the majhi, his oar and his net are a little bigger, growing from where he stands.
    if (m) $('front').querySelectorAll('.crew').forEach((e) => e.setAttribute('transform', 'translate(-109 -13) scale(1.17) translate(109 13)'));
    geo = { W, m, k, bs, u, hz, sx, sy, sr, from: W * (m ? 0.12 : 0.27), to: boatEnd };
    gather();
    live(0);
  }
  /* ---------- Life: nothing repeats on a timer; the wind is random and everyone picks what to do next ---------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    ease = (v) => (v = clamp(v)) * v * (3 - 2 * v),
    f1 = (v) => v.toFixed(1),
    rand = (a, b) => a + Math.random() * (b - a),
    pick = (a) => a[(Math.random() * a.length) | 0],
    TAU = Math.PI * 2;
  const SEED = Math.random() * 1000,
    grain = (i, s) => {
      const x = Math.sin(i * 127.1 + s * 311.7 + SEED) * 43758.5453;
      return (x - Math.floor(x)) * 2 - 1;
    };
  // Smooth random movement between -1 and 1. `s` gives each thing its own path.
  const noise = (t, s) => {
    const i = Math.floor(t),
      f = t - i;
    return grain(i, s) + (grain(i + 1, s) - grain(i, s)) * f * f * (3 - 2 * f);
  };
  // The whole scene runs at this speed. Lower is calmer.
  const PACE = 0.62;
  let clock = 0,
    wind = 0,
    el = {};
  const set = (id, o) => {
    const e = typeof id === 'string' ? el[id] || (el[id] = $(id)) : id;
    for (const k in o) e.setAttribute(k, o[k]);
  };
  // An actor waits a random time, does something, then waits again. `act` returns how long it takes.
  const cast = [];
  const actor = (first, gap, act, move) => {
    const a = { next: first, gap, act, move, t: 0, long: 0 };
    cast.push(a);
    return a;
  };

  /* The majhi: rows home with a stop on the way, then casts the net, waves or rests, in no fixed order. */
  const CAST = 14.5;
  // second, hand x y, lean, net top x y, rim centre x y, rim width height, strength
  const CASTING = [
    [0, -97, -38, 0, -97, -38, -96, -9, 7, 3, 1],
    [1.5, -86, -47, 9, -86, -47, -82, -20, 9, 3, 1],
    [2.05, -135, -60, -12, -138, -62, -150, -54, 15, 7, 1],
    [2.6, -138, -54, -13, -178, -66, -186, -46, 36, 13, 1],
    [3.1, -132, -46, -7, -208, 2, -212, 32, 46, 13, 1],
    [3.7, -128, -42, -2, -212, 30, -212, 37, 45, 11, 0.7],
    [6.2, -126, -41, 0, -206, 36, -208, 40, 40, 8, 0.28],
    [8.2, -122, -41, 5, -184, 30, -188, 38, 26, 7, 0.5],
    [10, -124, -44, 6, -160, 20, -166, 36, 14, 6, 0.85],
    [11.1, -128, -54, 4, -134, -38, -139, -2, 10, 5, 1],
    [12.3, -98, -44, 4, -98, -44, -96, -12, 9, 4, 1],
    [CAST, -97, -38, 0, -97, -38, -96, -9, 7, 3, 1],
  ];
  // A smooth curve through the poses, so nothing jerks from one to the next.
  const pose = (q) => {
    const K = CASTING,
      n = K.length - 1,
      i = clamp(K.findIndex((k) => k[0] > q) - 1, 0, n - 1),
      a = K[i],
      b = K[i + 1],
      p = K[i ? i - 1 : n - 1],
      c = K[i + 2] || K[1],
      h = b[0] - a[0],
      t = clamp((q - a[0]) / h),
      ha = i ? a[0] - p[0] : CAST - p[0],
      hc = K[i + 2] ? c[0] - b[0] : c[0];
    return a.map((v, j) => {
      const d = b[j] - v,
        e = (v - p[j]) / ha,
        f = (c[j] - b[j]) / hc,
        s = d / h,
        m0 = e * s > 0 ? (2 * e * s) / (e + s) : 0,
        m1 = f * s > 0 ? (2 * f * s) / (f + s) : 0;
      return v + d * t * t * (3 - 2 * t) + h * (m0 * t * (1 - t) ** 2 - m1 * t * t * (1 - t));
    });
  };
  const REST = [-97, -38],
    GRIP = [-113, -40];
  const boatman = { act: 'row', t: 0, long: 20, leg: 0, from: 0, at: 0, stroke: 0, left: 0 };
  // On phones the first stop leaves room for the whole net on the left.
  const stops = () => (geo.m ? [clamp((292 * geo.bs - geo.from) / (geo.to - geo.from), 0.84, 0.93), 1] : [0.62, 1]);
  function nextAct(b) {
    const start = (act, long, o) => Object.assign(b, { act, long, t: 0 }, o);
    if (b.act === 'row') return start('settle', 3, { left: b.leg < 1 ? pick([1, 2]) : Infinity, last: '' });
    if (b.act === 'leave') return start('row', 20, { leg: 1, from: b.at });
    if (b.act !== 'settle') b.left--;
    if (b.left < 1) return start('leave', 3);
    const act = b.last
      ? pick(['cast', 'cast', 'cast', 'wave', 'rest'].filter((a) => a !== b.last || (a === 'cast' && Math.random() < 0.4)))
      : 'cast';
    b.last = act;
    if (act === 'cast')
      return start('cast', CAST, { reach: rand(0.72, 1.06), catch: pick([0, 1, 1, 2, 2, 3]), pace: rand(0.88, 1.12) });
    if (act === 'wave') {
      girl.greet = true;
      return start('wave', rand(3.5, 5.5));
    }
    start('rest', rand(3, 8));
  }
  function rowing(dt) {
    const b = boatman;
    b.t += dt * (b.act === 'cast' ? b.pace : 1);
    if (b.t >= b.long) nextAct(b);
    const { act, t } = b,
      moving = act === 'row',
      away = act === 'settle' ? t : act === 'leave' ? 3 - t : moving ? 0 : 9; // seconds since he put the oar down
    if (moving) {
      const p = clamp(t / b.long),
        e = b.leg ? ease(p) : 1 - (1 - p) ** 1.8;
      b.at = b.from + (stops()[b.leg] - b.from) * e;
    }
    set('nouka', { transform: `translate(${(geo.from + (geo.to - geo.from) * b.at).toFixed(2)} 0)` });
    set('rock', {
      transform: `translate(0 ${f1(noise(clock * 0.33, 1) * 3)}) rotate(${(noise(clock * 0.27, 2) * 1.7).toFixed(2)})`,
    });
    const puff = 1 + 0.035 * noise(clock * 0.4, 3),
      stow = ease((away - 0.8) / 0.8),
      swap = ease((away - 1.8) / 0.8);
    set('sail', { transform: `translate(-10 0) scale(${puff.toFixed(3)} 1) translate(10 0)` });
    set('oar', { opacity: f1(1 - stow) });
    set('oarIn', { opacity: f1(stow) });
    set('net', { opacity: swap.toFixed(2) });
    let hand,
      hand2,
      lean = 0,
      k = pose(0),
      q = -1;
    const power = moving ? ease(t / 1.5 + (b.leg ? 0 : 1)) * (1 - ease((t - b.long + 2.5) / 2.5)) : 0;
    b.stroke += (dt * TAU) / (2.9 + noise(clock * 0.3, 4) * 0.6);
    const w = b.stroke,
      a = power * 0.17 * Math.sin(w),
      row = [GRIP[0] + power * 7 * Math.cos(w), GRIP[1] - power * 2 * Math.sin(w)],
      rowLean = power * 6 * Math.cos(w) - 2;
    set('oar', { d: `M${f1(row[0] + 6)} ${f1(row[1] - 9)}L${f1(row[0] - 60 * Math.cos(a))} ${f1(row[1] + 84 - 30 * a)}` });
    if (act === 'cast') {
      q = t;
      k = pose(q);
      for (const i of [4, 6]) if (k[i] < -138) k[i] = -138 + (k[i] + 138) * b.reach;
      const pull = ease((q - 6) / 0.6) * (1 - ease((q - 9.6) / 0.6)),
        s = Math.sin(((q - 6) * TAU) / 1.1);
      hand = [k[1] + pull * 7 * s, k[2] - pull * 2 * s];
      lean = k[3] + pull * 4 * s;
    } else {
      hand = [row[0] + (REST[0] - row[0]) * swap, row[1] + (REST[1] - row[1]) * swap];
      lean = rowLean * (1 - swap) + swap * noise(clock * 0.25, 5) * 2.5;
    }
    if (act === 'wave') {
      const up = ease(t / 0.6) * (1 - ease((t - b.long + 0.7) / 0.7)),
        s = Math.sin(t * 6.5 + noise(t, 6) * 2);
      hand2 = [hand[0] + 3 + up * (4 + 7 * s), hand[1] + 2 - up * (44 - Math.abs(s) * 2)];
      lean += up * 3;
    }
    const [, , , , tx, ty, cx, cy, rx, ry, o] = k,
      ring = (s) =>
        `M${f1(cx + (tx - cx) * (1 - s) - rx * s)} ${f1(cy + (ty - cy) * (1 - s))}a${f1(rx * s)} ${f1(ry * s)} 0 1 0 ${f1(2 * rx * s)} 0a${f1(rx * s)} ${f1(ry * s)} 0 1 0 ${f1(-2 * rx * s)} 0`;
    let mesh = '';
    for (let i = 0; i < 12; i++) {
      const c = (i * TAU) / 12;
      mesh += `M${f1(tx)} ${f1(ty)}L${f1(cx + rx * Math.cos(c))} ${f1(cy + ry * Math.sin(c))}`;
    }
    set('mesh', { d: mesh + ring(0.4) + ring(0.7), 'stroke-opacity': f1(o) });
    set('rim', { d: ring(1), 'stroke-opacity': o.toFixed(2) });
    set('rim2', { d: ring(1), 'stroke-opacity': o.toFixed(2) });
    const sag = Math.min(16, Math.hypot(tx - hand[0], ty - hand[1]) * 0.14);
    set('line', {
      d: `M${f1(hand[0])} ${f1(hand[1])}Q${f1((hand[0] + tx) / 2)} ${f1((hand[1] + ty) / 2 + sag)} ${f1(tx)} ${f1(ty)}`,
    });
    // The catch comes up in the net and drops into the boat. Some casts come up empty.
    const drop = clamp((q - 12.4) / 0.8),
      seen = ease((q - 10.1) / 0.5) * (1 - ease((q - 13) / 0.3));
    [...$('fish').children].forEach((e, i) =>
      set(e, {
        opacity: i < b.catch ? seen.toFixed(2) : 0,
        transform: `translate(${f1(cx + [3, -3, 0][i] + drop * (26 + i * 9))} ${f1(cy - 5 - i * 7 - 26 * Math.sin(drop * Math.PI) + drop * 10)}) rotate(${f1([-80, 70, -60][i] + 20 * Math.sin(clock * 11 + i * 2) * (1 - drop) + drop * 80)}) scale(1.1)`,
      }),
    );
    [...$('rings').children].forEach((e, i) => {
      const z = clamp((q - 3 - i * 0.45) / 2.4);
      set(e, {
        cx: f1(-138 - 74 * (b.reach || 1)),
        rx: f1(40 + 34 * z),
        ry: f1(9 + 8 * z),
        opacity: z > 0 && z < 1 ? (0.75 * (1 - z)).toFixed(2) : 0,
      });
    });
    set('majhi', { transform: `rotate(${f1(lean)} -109 -13)` });
    const c = (lean * Math.PI) / 180,
      sx = -109 + 38 * Math.sin(c),
      sy = -13 - 38 * Math.cos(c);
    const arm = (x, [hx, hy], n) => {
      const far = Math.hypot(hx - x, hy - sy),
        bend = Math.sqrt(Math.max(0, 196 - (far * far) / 4)) * n,
        up = ease((sy - hy) / 24),
        side = n < 1 ? -4 : 4;
      return `M${f1(x)} ${f1(sy)}L${f1((x + hx) / 2 + side + (bend * 0.8 - side) * up)} ${f1((sy + hy) / 2 + bend * (1 - up))}L${f1(hx)} ${f1(hy)}`;
    };
    set('arms', { d: arm(sx - 5, hand, 0.7) + arm(sx + 5, hand2 || [hand[0] + 3, hand[1] + 2], 1) });
  }

  /* The kite floats softly with the wind. */
  function flyKite() {
    const [x0, y0] = geo.m ? [44, -192] : [46, -250],
      far = Math.hypot(x0, y0),
      drift = noise(clock * 0.3, 10) * 0.2 + wind * 0.1 + noise(clock * 0.85, 14) * 0.035,
      ang = Math.atan2(x0, -y0) + drift,
      len = far * (0.94 + 0.055 * noise(clock * 0.26, 11)),
      x = len * Math.sin(ang),
      y = -len * Math.cos(ang),
      turn = 16 + drift * 55 + noise(clock * 0.7, 12) * 7;
    set('string', { d: `M0 0Q${f1(x * 0.62 - wind * 8)} ${f1(y * 0.3)} ${f1(x)} ${f1(y + 4)}` });
    set('kite', { transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn.toFixed(2)})` });
    set('kiteTail', { transform: `rotate(${(noise(clock * 1.1, 13) * 18 - turn * 0.3).toFixed(2)} 0 30)` });
  }

  /* The sister wanders: beside her brother, next to father, behind the pot with her parents, and down by the river flowers. */
  const PLACES = { brother: [0, 0], father: [45, 4], pot: [106, -11], river: [-80, -6] };
  // Corners on the way, so she walks round people and not through them.
  const WAYS = {
    'brother>pot': [
      [36, -4],
      [52, -13],
    ],
    'father>pot': [
      [38, -5],
      [52, -13],
    ],
    'brother>river': [[-38, -12]],
    'father>river': [
      [4, -6],
      [-38, -12],
    ],
    'river>pot': [
      [-38, -12],
      [36, -6],
      [52, -13],
    ],
  };
  // All the way around both parents: along the water in front of them, past mother, and back behind them.
  const ROUND = [
    [30, 6],
    [56, 16],
    [100, 18],
    [150, 19],
    [190, 16],
    [205, 8],
    [206, -4],
    [196, -12],
    [150, -13],
    [106, -13],
    [54, -13],
    [40, -6],
  ];
  const girl = {
    first: true,
    act: 'stay',
    t: 0,
    long: rand(3, 5),
    x: 0,
    y: 0,
    at: 'brother',
    way: null,
    face: 1,
    step: 0,
    plays: 0,
    hands: [
      [-20, -55],
      [11, -21],
    ],
    last: '',
    greet: false,
  };
  function walk(g, start, points, to, speed) {
    const sum = [0];
    for (let i = 1; i < points.length; i++)
      sum[i] = sum[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    g.way = { points, sum };
    g.at = to;
    start('walk', sum[sum.length - 1] / speed + 0.6);
  }
  function nextPlay(g) {
    const start = (act, long) => Object.assign(g, { act, long, t: 0 });
    if (g.act === 'walk') g.plays = pick([1, 2, 2, 3]);
    if (g.greet) {
      g.greet = false;
      return start('wave', rand(2.2, 3.2));
    }
    if (g.plays-- > 0) {
      const acts = g.at === 'pot' ? ['look', 'clap', 'wave'] : ['hop', 'clap', 'dance', 'wave', 'look'];
      g.last = pick(acts.filter((a) => a !== g.last));
      return start(g.last, g.last === 'look' ? rand(1.5, 3) : rand(2, 3.4));
    }
    if (g.at === 'brother' && g.act !== 'stay' && Math.random() < 0.5) return start('stay', rand(3, 7));
    // Home to her brother more often than anywhere else.
    if ((g.at === 'brother' || g.at === 'father') && (g.first || Math.random() < 0.28)) {
      const lap = Math.random() < 0.5 || g.first ? ROUND : [...ROUND].reverse();
      g.first = false;
      return walk(g, start, [[g.x, g.y], ...lap, PLACES.father], 'father', 27);
    }
    const to = pick(['brother', 'brother', 'father', 'pot', 'river'].filter((p) => p !== g.at)),
      key = g.at + '>' + to,
      back = to + '>' + g.at;
    walk(g, start, [[g.x, g.y], ...(WAYS[key] || [...(WAYS[back] || [])].reverse()), PLACES[to]], to, 21);
  }
  // Her head turns through a front view: f is 1 looking left, 0 to the front, -1 looking right.
  function sisterHead(f) {
    const side = Math.abs(f),
      x = (v) => f1(v * f);
    set('sisTail', { d: `M${x(6)}-47Q${x(14)} ${f1(-45 + side)} ${x(12)} ${f1(-33 - (1 - side) * 11)}` });
    set('sisHair', { cx: x(1) });
    set('sisFace', { cx: x(-2.2), rx: f1(5.8 - side * 0.3) });
    set('sisFringe', {
      d: `M${f1(-7.8 + f * 0.4)}-43Q${f1(-8.4 + f * 0.4)}-52.5 0-52.5T${f1(7.8 + f * 0.4)}-43Q${f1(5.5 + f * 0.2)}-47.5 ${x(1.5)}-47.6T${f1(-7.8 + f * 0.4)}-43Z`,
    });
    set('sisBow', { cx: x(8), cy: f1(-46 - (1 - side) * 7) });
  }
  function play(dt) {
    const g = girl;
    g.t += dt;
    if (g.t >= g.long) nextPlay(g);
    const { act, t, long } = g,
      wasX = g.x,
      wasY = g.y,
      go = act === 'walk',
      fade = ease(t / 0.4) * (1 - ease((t - long + 0.4) / 0.4));
    if (go) {
      // Steady steps, with a soft start and stop.
      const { points, sum } = g.way,
        k = 0.6,
        v = 1 / (long - k),
        p = t < k ? (v * t * t) / (2 * k) : t > long - k ? 1 - (v * (long - t) ** 2) / (2 * k) : v * (t - k / 2),
        d = clamp(p) * sum[sum.length - 1],
        i = Math.max(
          1,
          sum.findIndex((q) => q >= d - 1e-6),
        ),
        f = (d - sum[i - 1]) / (sum[i] - sum[i - 1] || 1);
      g.x = points[i - 1][0] + (points[i][0] - points[i - 1][0]) * f;
      g.y = points[i - 1][1] + (points[i][1] - points[i - 1][1]) * f;
      if (Math.abs(g.x - wasX) > dt * 4) g.heading = g.x > wasX ? -1 : 1;
    }
    const moved = Math.hypot(g.x - wasX, g.y - wasY);
    g.step += moved * 0.33;
    const look = go ? g.heading || g.face : act === 'wave' || g.at === 'brother' || g.at === 'river' ? 1 : -1;
    g.face += clamp(look - g.face, -dt * 2.8, dt * 2.8);
    // Behind the parents she is drawn first, so they stay in front of her.
    const behind = g.x > 44 && g.y < -6;
    if (behind !== g.behind || !el.sis) {
      const me = $('sis').parentNode;
      behind ? $('mumArm').parentNode.before(me) : $('dad').parentNode.after(me);
      g.behind = behind;
    }
    const pace = go ? Math.min(1, moved / (dt || 1) / 14) : 0,
      swing = Math.sin(g.step) * pace,
      hop = act === 'hop' ? Math.abs(Math.sin(t * 3.6)) * 7 * fade : 0,
      beat = Math.sin(t * 5);
    const up = [
        [-13, -45],
        [13, -45],
      ],
      aim =
        act === 'stay'
          ? [
              [-20, -55],
              [11, -21],
            ]
          : act === 'wave'
            ? [
                [-16 + 4 * beat, -52],
                [11, -21],
              ]
            : act === 'hop'
              ? up
              : act === 'dance'
                ? [
                    [-15, -46 + 5 * beat],
                    [15, -46 - 5 * beat],
                  ]
                : act === 'clap'
                  ? [
                      [-11 - Math.abs(beat) * 4, -33],
                      [-9 + Math.abs(beat) * 7, -33],
                    ]
                  : [
                      [-9 - swing * 7, -20],
                      [10 - swing * 7, -20],
                    ];
    // Poses are written for looking left; looking right mirrors them.
    const want =
      look > 0
        ? aim
        : [
            [-aim[1][0], aim[1][1]],
            [-aim[0][0], aim[0][1]],
          ];
    g.hands.forEach((h, i) => h.forEach((v, k) => (h[k] += (want[i][k] - v) * (1 - Math.exp(-dt * 6)))));
    const arm = (x, [hx, hy], o) =>
        `M${x}-33L${f1((x + hx) / 2 + o)} ${f1((-33 + hy) / 2 + (hy > -33 ? 1 : 2))}L${f1(hx)} ${f1(hy)}`,
      foot = (x, s) => `M${x}-13L${f1(x - s * 5)} ${f1(-Math.max(0, Math.cos(g.step) * Math.sign(x)) * 3 * pace)}`;
    set('sis', {
      transform: `translate(${g.x.toFixed(2)} ${(g.y - hop - Math.abs(swing) * 1.2).toFixed(2)}) rotate(${f1(act === 'dance' ? Math.sin(t * 2.5) * 6 * fade : noise(clock * 0.3, 20) * 1.5)})`,
    });
    sisterHead(Math.sin((g.face * Math.PI) / 2));
    set('sisLegs', { d: foot(-4.5, swing) + foot(4.5, -swing) });
    set('sisArms', { d: arm(-5, g.hands[0], -2) + arm(5, g.hands[1], 2) });
    set('dad', { transform: `rotate(${f1(-4 * ease(1 - Math.hypot(g.x - 45, g.y - 4) / 16))})` });
  }
  actor(
    rand(7, 12),
    [9, 22],
    () => rand(3.5, 5),
    (a) => {
      const s = a.on ? ease(a.t / 0.9) * (1 - ease((a.t - a.long + 0.9) / 0.9)) : 0;
      set('dadArm', { d: `M8-39L${f1(20 + s * 2)} ${f1(-29 - s * 3)}L${f1(12 - s)} ${f1(-22 - s * 20)}` });
      set('cup', { transform: `translate(${f1(-3 * s)} ${f1(-19 * s)}) rotate(${f1(-22 * s)} 9 -24)` });
    },
  );
  const stir = actor(
    rand(1, 3),
    [3, 10],
    () => rand(3, 7),
    (a) => {
      const s = a.on ? ease(a.t / 0.5) * (1 - ease((a.t - a.long + 0.5) / 0.5)) : 0,
        x = s * 4 * Math.sin(a.t * 4.4 + noise(a.t * 0.7, 21) * 2);
      set('mumArm', { d: `M-6-34L-19-27L${f1(-30 + x)}-31` });
      set('spoon', { transform: `translate(${f1(x)} 0) rotate(${f1(x * 1.6)} -34 -31)` });
    },
  );

  /* The two cows graze, look up and brush flies away, each in its own time. */
  ['cowA', 'cowB'].forEach((id, i) => {
    actor(
      rand(1, 8),
      [5, 16],
      () => rand(9, 20),
      (a) => {
        const s = a.on ? ease(a.t / 2.6) * (1 - ease((a.t - a.long + 2.6) / 2.6)) : 0;
        set(id + 'Head', {
          transform: `rotate(${(s * (64 + noise(clock * 0.9, 360 + i) * 5) + (1 - s) * noise(clock * 0.3, 362 + i) * 5).toFixed(2)} 20 -27)`,
        });
      },
    );
    actor(
      rand(2, 6),
      [3, 12],
      () => rand(1.6, 3.2),
      (a) => {
        const s = a.on ? Math.sin((a.t / a.long) * Math.PI) : 0;
        set(id + 'Tail', {
          transform: `rotate(${(s * Math.sin(a.t * 4.2) * 20 + noise(clock * 0.4, 364 + i) * 4).toFixed(2)} -28 -31)`,
        });
      },
    );
  });

  /* The doel flicks its tail, hops or turns to look the other way. */
  let facing = 1;
  actor(
    rand(2, 4),
    [2.5, 11],
    (a) => {
      a.kind = pick(['flick', 'flick', 'hop', 'turn']);
      a.n = pick([1, 2, 3]);
      a.was = facing;
      return a.kind === 'flick' ? a.n * 0.32 : 0.42;
    },
    (a) => {
      const p = a.on ? a.t / a.long : 0,
        up = a.on && a.kind !== 'flick' ? Math.sin(p * Math.PI) * 13 : 0;
      if (a.on && a.kind === 'turn' && p > 0.5) facing = -a.was;
      set('bird', { transform: `translate(${facing < 0 ? 6 : 0} ${f1(-up)}) scale(${facing} 1)` });
      set('tail', {
        transform: `rotate(${f1((a.on && a.kind === 'flick' ? -Math.abs(Math.sin(p * a.n * Math.PI)) * 18 : 0) + noise(clock * 0.6, 30) * 2)} -10 -26)`,
      });
    },
  );

  /* Birds, fish and a falling star come and go. The birds and the plane take turns: the birds wait for the plane to be gone, and always fly lower. */
  const flock = actor(
    Infinity,
    [0, 0],
    (a) => {
      a.dir = pick([1, 1, -1]);
      a.y = rand(0.52, 0.7);
      a.low = rand(0.3, 0.5);
      a.n = pick([2, 3, 4, 5, 6, 7]);
      a.rise = geo.m ? rand(-14, 14) : rand(-20, 35);
      a.spot = [...Array(7)].map((_, i) => [
        i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * rand(24, 34) * -a.dir : 0,
        Math.ceil(i / 2) * rand(11, 17),
      ]);
      return rand(17, 30);
    },
    (a) => {
      set('flock', { opacity: a.on ? 1 : 0 });
      if (!a.on) {
        if (a.flew) {
          a.flew = false;
          a.next = Infinity;
          clearTimeout(timer);
          timer = setTimeout(loop, rand(4000, 14000));
        }
        return;
      }
      a.flew = true;
      const { W, m, u, hz, sy, sr } = geo,
        p = a.t / a.long,
        s = a.dir > 0 ? p : 1 - p,
        x0 = m ? -110 * u : W * 0.47;
      set('flock', {
        opacity: clamp(s / 0.09).toFixed(2),
        transform: `translate(${f1(x0 + (W + 110 * u - x0) * s)} ${f1((m ? sy - sr * a.low : hz * a.y) - a.rise * u * p + noise(a.t * 0.3, 40) * 9 * u)}) scale(${u})`,
      });
      [...el.flock.children].forEach((g, i) => {
        const [x, y] = a.spot[i],
          flap = noise(a.t * 0.5, 41 + i) > -0.35 ? 0.62 + 0.38 * Math.sin(a.t * (9 + i * 0.45) + i) : 0.8;
        set(g, {
          opacity: i < a.n ? 1 : 0,
          transform: `translate(${f1(x + noise(a.t * 0.4, 50 + i) * 6)} ${f1(y + noise(a.t * 0.4, 60 + i) * 6)}) scale(1 ${flap.toFixed(2)})`,
        });
      });
    },
  );
  actor(
    rand(4, 8),
    [6, 22],
    (a) => {
      const { W, m, u, hz } = geo,
        T = $('page').clientHeight;
      a.x = m ? rand(0.15, 0.75) * W : rand(0.3, 0.72) * W;
      a.y = rand(hz + (m ? 178 : 158) * u + (m ? 40 * geo.k : 0), T - (m ? 95 * geo.k : 62 * u));
      a.dir = pick([1, -1]);
      a.high = rand(26, 48) * u;
      a.wide = rand(34, 60) * u;
      return 3;
    },
    (a) => {
      const p = a.t / 0.8,
        on = a.on && p < 1;
      set('jumper', { opacity: on ? 1 : 0 });
      if (on)
        set('jumper', {
          transform: `translate(${f1(a.x + a.dir * a.wide * p)} ${f1(a.y - a.high * 4 * p * (1 - p))}) scale(${(f1(a.dir * 10) / 10) * geo.u} ${geo.u}) rotate(${f1((Math.atan2(-a.high * 4 * (1 - 2 * p), a.wide) * 180) / Math.PI)})`,
        });
      [...$('splash').children].forEach((e, i) => {
        const z = a.on ? clamp((a.t - [0, 0.78, 1.05][i]) / 1.7) : 0;
        set(e, {
          opacity: z > 0 && z < 1 ? (0.7 * (1 - z)).toFixed(2) : 0,
          ...(a.on && { cx: f1(a.x + (i ? a.dir * a.wide : 0)), cy: f1(a.y) }),
          rx: f1((6 + 30 * z) * geo.u),
          ry: f1((1.5 + 7 * z) * geo.u),
        });
      });
    },
  );
  actor(
    rand(14, 30),
    [25, 80],
    (a) => {
      const { W, hz, m } = geo;
      a.x = rand(m ? 0.3 : 0.5, 0.85) * W;
      a.y = rand(0.03, 0.12) * hz;
      a.dir = pick([1, -1]);
      return 0.9;
    },
    (a) => {
      const p = a.on ? a.t / a.long : 0,
        L = 170 * geo.u;
      set('meteor', {
        opacity: a.on ? (Math.sin(p * Math.PI) * 0.8).toFixed(2) : 0,
        ...(a.on && {
          transform: `translate(${f1(a.x + a.dir * L * p)} ${f1(a.y + L * 0.4 * p)}) scale(${a.dir * geo.u} ${geo.u}) rotate(22)`,
        }),
      });
    },
  );

  /* Smoke and steam: each puff has its own time, path and size. Lanterns rise the same way on the day home. */
  const puffs = (cls, gap, long, dx, dy, big) => {
    let next = 0;
    const live = new Map();
    return () => {
      const free = [...document.getElementsByClassName(cls)];
      if (clock >= next) {
        const e = free.findIndex((_, i) => !live.has(i));
        if (e >= 0) live.set(e, { t: clock, long: rand(...long), dx: rand(...dx), dy: rand(...dy), big: rand(...big) });
        next = clock + rand(...gap) / (cls === 'steam' && stir.on ? 2 : 1);
      }
      free.forEach((e, i) => {
        const a = live.get(i),
          p = a ? (clock - a.t) / a.long : 1;
        if (p >= 1) {
          live.delete(i);
          set(e, { opacity: 0 });
          return;
        }
        set(e, {
          opacity: (0.36 * Math.min(1, p * 4) * (1 - p)).toFixed(3),
          transform: `translate(${f1(a.dx * p + wind * 16 * p * p + noise(clock * 0.5 + i, 80 + i) * 4 * p)} ${f1(a.dy * p)}) scale(${(0.4 + a.big * p).toFixed(2)})`,
        });
      });
    };
  };
  const smoke = puffs('smoke', [1.2, 4], [5, 9], [8, 34], [-110, -70], [1.2, 2.2]),
    steam = puffs('steam', [0.9, 3], [4, 7], [-6, 24], [-95, -55], [1, 1.8]);
  const sent = [];
  function lanterns() {
    const { W, m, u, hz } = geo;
    [...document.getElementsByClassName('fanush')].forEach((e, i) => {
      let a = sent[i];
      if (!a || clock > a.t + a.long)
        a = sent[i] = {
          t: clock + (a ? rand(0.5, 7) : i * 0.9),
          long: rand(11, 19),
          x: rand(m ? 0.1 : 0.35, m ? 0.9 : 0.92) * W,
          dx: rand(-30, 60),
          size: rand(0.7, 1.3) * u,
          high: rand(0.75, 1) * hz,
        };
      const p = clamp((clock - a.t) / a.long);
      set(e, {
        opacity: (Math.min(1, p * 8) * Math.min(1, (1 - p) * 4)).toFixed(2),
        transform: `translate(${f1(a.x + a.dx * p + noise(clock * 0.3, 90 + i) * 10)} ${f1(hz - a.high * p)}) scale(${a.size.toFixed(2)})`,
      });
    });
  }

  /* Wind and water move everything a little, never the same way twice. */
  let still = {};
  const gather = () => {
    el = {};
    const q = (s) => [...document.querySelectorAll(s)];
    still = {
      sway: q('.sway').map((e) => [e, e.parentNode.getAttribute('transform').includes('scale(-') ? -1 : 1]),
      grass: q('.grass'),
      glint: q('.glint').map((e) => [e, +e.getAttribute('x') + e.getAttribute('width') / 2]),
      bobb: q('.bobb'),
      fly: q('.fly'),
    };
  };
  function nature() {
    wind = noise(clock * 0.11, 100) * 0.65 + noise(clock * 0.37, 101) * 0.35;
    still.sway.forEach(([e, d], i) =>
      set(e, { transform: `rotate(${(d * (wind * 2.4 + noise(clock * 0.3, 110 + i) * 0.9)).toFixed(2)})` }),
    );
    still.grass.forEach((e, i) =>
      set(e, { transform: `rotate(${(1 + wind * 6 + noise(clock * 0.45 + i * 0.12, 120) * 3).toFixed(2)})` }),
    );
    still.glint.forEach(([e, x], i) => {
      const n = noise(clock * 0.38, 200 + i);
      set(e, {
        opacity: (0.68 + n * 0.27).toFixed(2),
        transform: `translate(${f1(x)} 0) scale(${(0.9 + n * 0.18).toFixed(3)} 1) translate(${f1(-x)} 0)`,
      });
    });
    still.bobb.forEach((e, i) => set(e, { transform: `translate(0 ${f1(1 + noise(clock * 0.24, 300 + i) * 3)})` }));
    still.fly.forEach((e, i) =>
      set(e, {
        opacity: clamp(noise(clock * 0.4, 310 + i) * 1.6 + 0.2).toFixed(2),
        transform: `translate(${f1(noise(clock * 0.13, 320 + i) * 30)} ${f1(noise(clock * 0.15, 330 + i) * 24)})`,
      }),
    );
    set('flame', {
      transform: `translate(0 4) scale(${(1 + noise(clock * 3.1, 340) * 0.2).toFixed(2)} ${(1.1 + noise(clock * 4.3, 341) * 0.35).toFixed(2)}) translate(0 -4)`,
    });
    set('fire', { opacity: (0.82 + noise(clock * 2.2, 342) * 0.18).toFixed(2) });
  }
  function live(dt) {
    clock += dt;
    for (const a of cast) {
      if (a.on) {
        a.t += dt;
        if (a.t >= a.long) {
          a.on = false;
          a.next = clock + rand(...a.gap);
        }
      } else if (clock >= a.next) {
        a.t = 0;
        a.long = a.act(a);
        a.on = true;
      }
      a.move(a);
    }
    nature();
    flyKite();
    play(dt);
    rowing(dt);
    smoke();
    steam();
    if (arrived) lanterns();
  }
  // A quiet, still picture for people who ask their device for less motion.
  if (calm) Object.assign(boatman, { act: 'cast', t: 4, at: 1, leg: 1, long: CAST, reach: 1, catch: 0, pace: 1, left: Infinity });
  else {
    let last = 0;
    requestAnimationFrame(function tick(now) {
      if (geo) live(last ? Math.min(0.1, (now - last) / 1000) * PACE : 0);
      last = now;
      requestAnimationFrame(tick);
    });
  }
  /* The plane crosses high above the river at one steady speed, each time at a different height and pace. */
  const flight = () => {
    const { W, m, u, hz, sy, sr } = geo,
      // On phones the plane stays between the words and the birds.
      top = m ? Math.max(wordsEnd + 15 * geo.k, sy - sr * 1.36) : 0,
      j = calm ? 0 : rand(-1, 1),
      k = calm ? 0 : rand(-1, 1),
      a = [m ? -20 : W * (0.46 + 0.07 * j), m ? top + sr * (0.2 + 0.06 * j) : hz * (0.12 + 0.04 * j)],
      b = [W + 345 * u, m ? top + sr * (0.06 + 0.06 * k) : hz * (0.33 + 0.05 * k)];
    return { ms: calm ? 0 : rand(48000, 60000), path: (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] };
  };
  function frames(f) {
    const at = f.path,
      N = 900,
      pts = [...Array(N + 1)].map((_, i) => at(i / N)),
      sum = [0];
    for (let i = 1; i <= N; i++) sum[i] = sum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const K = 180,
      size = geo.u * (geo.m ? 0.62 : 0.5),
      out = [];
    let j = 0,
      turn = 0,
      last = null;
    for (let k = 0; k <= K; k++) {
      const want = (sum[N] * k) / K;
      while (j < N - 1 && sum[j + 1] < want) j++;
      const w = (want - sum[j]) / (sum[j + 1] - sum[j] || 1),
        x = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * w,
        y = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * w,
        a = pts[Math.max(0, j - 6)],
        b = pts[Math.min(N, j + 7)];
      let ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
      if (last !== null) {
        while (ang - last > 180) ang -= 360;
        while (ang - last < -180) ang += 360;
      }
      last = ang;
      out.push({
        transform: `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${ang.toFixed(3)}deg)`,
        opacity: Math.min(1, k / (K * 0.09)),
      });
    }
    return { out, size };
  }
  function loop() {
    clearTimeout(timer);
    clearTimeout(frame);
    if (run) {
      run.onfinish = null;
      run.cancel();
    }
    // A new screen size while the birds are out: the plane waits for its turn.
    if (flock.on) {
      $('plane').innerHTML = '';
      return;
    }
    flock.next = Infinity;
    const f = flight(),
      { out, size } = frames(f),
      el = $('plane');
    // Drawn at its final size, so the moving layer stays sharp.
    el.innerHTML = `<svg><g transform="scale(${size})">${craft}</g></svg>`;
    $('front').classList.remove('landed');
    if (calm) {
      Object.assign(el.style, out[64]);
      return;
    }
    run = el.animate(out, { duration: f.ms, easing: 'linear', fill: 'both' });
    frame = setTimeout(() => $('front').classList.add('landed'), f.ms * 0.7);
    run.onfinish = () => {
      flock.next = clock + rand(2, 7);
    };
  }
  // Where the words end on phones. The date box does not change it, so the scene stays still while the box is open.
  let wordsEnd = 0;
  const measure = () => {
    const c = $('count');
    if (!c.hidden || !wordsEnd)
      wordsEnd =
        $('page').querySelector('.words').offsetHeight -
        parseFloat(getComputedStyle($('page').querySelector('.words')).paddingBottom);
  };
  const paint = (force) => {
    measure();
    const now = $('page').clientWidth + 'x' + $('page').clientHeight + ($('page').clientWidth < 700 ? 'x' + wordsEnd : '');
    if (!force && now === size) return;
    size = now;
    draw();
    loop();
  };

  /* ---------- Countdown ---------- */
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (v) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) return null;
    const [y, m, d] = v.split('-').map(Number),
      x = new Date(y, m - 1, d);
    return x.getFullYear() === y && x.getMonth() === m - 1 && x.getDate() === d ? x : null;
  };
  const put = (id, v) => {
    const e = $(id);
    if (e.textContent === v) return;
    const first = !e.textContent;
    e.textContent = v;
    if (!calm && !first && id !== 'en')
      e.animate(
        [
          { opacity: 0.15, transform: 'translateY(-14%)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 350, easing: 'ease-out' },
      );
  };
  function update() {
    if (!target) return;
    const now = new Date(),
      home = now >= target,
      left = Math.floor(Math.max(0, target - now) / 1000),
      days = Math.floor(left / 86400);
    if (home !== arrived) {
      arrived = home;
      if (size) paint(true);
    }
    $('hms').hidden = $('din').hidden = $('lead').hidden = home;
    $('big').classList.toggle('done', home);
    // The example sentence is about waiting, so it goes away on the day of arrival.
    $('note').hidden = home && !store.get('daymark-final-note');
    const date = target.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      ...(target.getFullYear() !== now.getFullYear() && { year: 'numeric' }),
    });
    put('days', home ? 'বাড়ি ফিরে এসেছি' : bn(days));
    put('en', home ? 'Welcome home' : `${days} ${days === 1 ? 'day' : 'days'} until home,\n${date}`);
    put('h', bn(pad(Math.floor((left % 86400) / 3600))));
    put('m', bn(pad(Math.floor((left % 3600) / 60))));
    put('s', bn(pad(left % 60)));
  }
  // iPhones show nothing in an empty date field, so the style sheet adds a hint there.
  function dateHint() {
    $('targetInput').parentNode.classList.toggle('empty', !$('targetInput').value);
  }
  function show(edit) {
    const has = !!target;
    $('count').hidden = !has || edit;
    $('dateForm').hidden = has && !edit;
    $('cancel').hidden = !has;
    document.querySelector('.go').textContent = has ? 'Save' : 'Start counting';
    // An empty note is saved as empty, and the page shows the example sentence from the box instead.
    $('homeNote').value = store.get('daymark-final-note') || '';
    $('note').textContent = $('homeNote').value || $('homeNote').placeholder;
    $('message').textContent = '';
    if (has) {
      $('targetInput').value = iso(target);
      dateHint();
      update();
    }
  }
  $('targetInput').min = iso(new Date());
  $('targetInput').addEventListener('input', dateHint);
  $('targetInput').addEventListener('change', dateHint);
  $('dateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = parse($('targetInput').value),
      n = new Date(),
      bad = !d
        ? 'আগে বাড়ি ফেরার তারিখটি দিন।'
        : d < new Date(n.getFullYear(), n.getMonth(), n.getDate())
          ? 'আজকের বা সামনের কোনো তারিখ দিন।'
          : '';
    if (bad) {
      $('message').textContent = bad;
      $('targetInput').focus();
      return;
    }
    target = d;
    store.set('daymark-final-date', iso(d));
    store.set('daymark-final-note', $('homeNote').value.trim());
    show(false);
    $('change').focus({ preventScroll: true });
  });
  $('homeNote').addEventListener('input', () => {
    if (!target) store.set('daymark-final-note', $('homeNote').value);
  });
  $('change').addEventListener('click', () => {
    show(true);
    $('targetInput').focus();
  });
  $('cancel').addEventListener('click', () => {
    show(false);
    $('change').focus();
  });
  // An earlier version saved the example sentence as a real note. It is removed once; a note typed later always stays.
  if (!store.get('daymark-note-checked')) {
    if (store.get('daymark-final-note') === 'এখন শুধু বাড়ি ফেরার অপেক্ষা') store.set('daymark-final-note', '');
    store.set('daymark-note-checked', '1');
  }
  target = parse(store.get('daymark-final-date'));
  show(false);
  // The first drawing waits a moment for the font, because the scene on phones starts where the words end.
  let wait;
  const fontReady = document.fonts ? document.fonts.load('20px "Tiro Bangla"', 'আ').catch(() => {}) : 0;
  Promise.race([fontReady, new Promise((r) => setTimeout(r, 800))]).then(() => {
    paint();
    const watch = new ResizeObserver(() => {
      clearTimeout(wait);
      wait = setTimeout(paint, 150);
    });
    watch.observe($('page'));
    watch.observe($('count'));
  });
  setInterval(update, 1000);

  /* ---------- Sound ---------- */
  let audio = null;
  const soundButton = (on) => {
    $('sound').setAttribute('aria-pressed', on);
    $('soundText').textContent = on ? 'Mute' : 'Play sound';
    $('waves').style.display = on ? '' : 'none';
    $('muted').style.display = on ? 'none' : '';
  };
  // The tunes in the music folder, with their length in seconds.
  const TUNES = { river: 81, baul: 69.12, evening: 77.76, village: 69.888, race: 68.8, festival: 69.12 };
  // A tune is downloaded only when it is needed, so nothing loads before someone presses play.
  const loadTune = async (ctx, id) => {
    const r = await fetch(`music/${id}.mp3`);
    if (!r.ok) throw new Error(r.status);
    return ctx.decodeAudioData(await r.arrayBuffer());
  };
  // The tunes play in a new random order each time, never the same one twice in a row. The recording also loops, so a late timer never leaves silence.
  let queue = [],
    lastTune = '';
  const nextTune = () => {
    if (!queue.length) {
      queue = Object.keys(TUNES)
        .map((id) => [Math.random(), id])
        .sort((a, b) => a[0] - b[0])
        .map((a) => a[1]);
      if (queue[0] === lastTune) queue.push(queue.shift());
    }
    return (lastTune = queue.shift());
  };
  const prepare = (a) => {
    const id = nextTune();
    return loadTune(a.ctx, id).then((buf) => ({ id, buf }));
  };
  async function playTune(a) {
    let tune;
    try {
      tune = await (a.ready || prepare(a));
    } catch {
      // No connection: a tune that is already playing goes on and the next one is tried again later.
      a.ready = null;
      if (audio === a) {
        if (a.now) a.next = setTimeout(() => playTune(a), 20000);
        else setSound(false);
      }
      return;
    }
    a.ready = null;
    if (audio !== a) return;
    const { id, buf } = tune;
    const now = a.ctx.currentTime,
      length = TUNES[id],
      g = a.ctx.createGain(),
      s = a.ctx.createBufferSource();
    if (a.now) {
      a.now.g.gain.setTargetAtTime(0, now, 0.4);
      a.now.s.stop(now + 2.5);
    }
    s.buffer = buf;
    s.loop = true;
    s.loopStart = 0.25;
    s.loopEnd = 0.25 + length;
    g.gain.value = 0;
    s.connect(g);
    g.connect(a.ctx.destination);
    s.start(now, 0.25);
    g.gain.setTargetAtTime(1, now, 0.5);
    a.now = { s, g };
    const wait = () => {
      if (audio !== a) return;
      const left = now + length - a.ctx.currentTime;
      if (left <= 0.05) return playTune(a);
      // The next tune is downloaded shortly before this one ends.
      if (left <= 15 && !a.ready) {
        a.ready = prepare(a);
        a.ready.catch(() => {});
      }
      a.next = setTimeout(wait, left > 15 ? Math.max(250, (left - 15) * 1000) : Math.max(50, left * 1000));
    };
    wait();
  }
  function setSound(on) {
    store.set('daymark-sound', on ? 'on' : 'off');
    soundButton(on);
    if (!on) {
      if (audio) {
        const a = audio;
        audio = null;
        clearTimeout(a.next);
        if (a.now) a.now.g.gain.setTargetAtTime(0, a.ctx.currentTime, 0.18);
        setTimeout(() => a.ctx.close(), 1100);
      }
      return;
    }
    if (audio) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) {
      soundButton(false);
      return;
    }
    audio = { ctx: new C(), now: null };
    audio.ctx.resume();
    playTune(audio);
  }
  $('sound').addEventListener('click', (e) => {
    e.stopPropagation();
    setSound(!audio);
  });
  document.addEventListener('visibilitychange', () => {
    if (audio) document.hidden ? audio.ctx.suspend() : audio.ctx.resume();
  });
  soundButton(false);
  // Browsers allow sound only after a tap, so a remembered "on" starts with the first tap or key.
  if (store.get('daymark-sound') === 'on') {
    const go = (e) => {
      removeEventListener('pointerup', go);
      removeEventListener('keyup', go);
      if (!e.target.closest?.('#sound') && !audio && store.get('daymark-sound') === 'on') setSound(true);
    };
    addEventListener('pointerup', go);
    addEventListener('keyup', go);
  }
})();
