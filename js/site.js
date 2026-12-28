// Shared by every page: menu, dad jokes, contact form and mailing list signup.
const CONTACT_URL = 'https://hook.us2.make.com/ojmt2rjmx8lhejmt1o9n8nfiwjz4vsml';
const SIGNUP_URL = 'https://hook.us2.make.com/bsksqjoatho6opxrxhmzpj5t5jmc5dgi';

const TOPICS = {
  passwords: 'Passwords and logins',
  devices: 'Devices, WiFi and backups',
  scams: 'Scams and fake messages',
  privacy: 'Social media and privacy',
  kids: 'Kids and first phones',
  parents: 'Helping aging parents',
  class: 'The 6-week live class'
};

const JOKES = [
  ['Why did the hacker go to the beach?', 'Because they wanted to catch some WAVES (Wireless Access Vector Exploits)!'],
  ['I told my password to my therapist...', 'But they said, "That\'s not your secret anymore—it\'s compromised!"'],
  ['What did the firewall say to the malware?', '"You shall not PASS!"'],
  ['Did you hear about the claustrophobic server?', 'It had a serious compression problem!'],
  ['Why do programmers prefer dark mode?', 'Because light attracts bugs!'],
  ['How many programmers does it take to change a lightbulb?', 'None, that\'s a hardware problem!'],
  ['Why did the cybersecurity expert break up with their girlfriend?', 'She didn\'t meet his security requirements!'],
  ['What is a password manager favorite music?', 'Heavy metal encryption!'],
  ['Why do hackers never get tired?', 'Because they\'re always running scripts!'],
  ['What do you call a cybersecurity expert who bakes?', 'Someone who knows how to protect their cookies!']
];

const isEmail = text => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

// Sends to Make.com, which saves to Notion. Tries twice before giving up.
async function send(url, data) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, timestamp: new Date().toISOString() })
      });
      if (response.ok) return true;
    } catch (err) { console.error('Send failed:', err); }
    if (attempt === 1) await new Promise(done => setTimeout(done, 2000));
  }
  return false;
}

function say(el, text, ok) {
  el.textContent = text;
  el.classList.toggle('ok', Boolean(ok));
}

// Mailing list form. Used on the home page, the class page and the quiz results.
function renderSignup(box, { title = 'Get tips by email', checked = [], source = 'Signup', extra = {} } = {}) {
  box.innerHTML = `
    <form novalidate>
      <h2>${title}</h2>
      <p>Pick your topics and I'll email you practical tips, plus the occasional book or class. Unsubscribe any time.</p>
      <fieldset><legend>Topics</legend><div class="topics">
        ${Object.entries(TOPICS).map(([key, label]) => `<label><input type="checkbox" name="topic" value="${key}"${checked.includes(key) ? ' checked' : ''}>${label}</label>`).join('')}
      </div></fieldset>
      <label for="signup-email">Your email</label>
      <input type="email" id="signup-email" autocomplete="email" aria-describedby="signup-msg">
      <input type="text" name="website" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
      <p id="signup-msg" class="msg" aria-live="polite"></p>
      <button class="btn btn-primary" type="submit">Send me the tips</button>
      <p class="meta"><a href="${document.documentElement.dataset.root}privacy.html">How I handle your email</a></p>
    </form>`;
  const form = box.querySelector('form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const msg = form.querySelector('.msg');
    const button = form.querySelector('button');
    const email = form.querySelector('[type=email]').value.trim();
    const topics = [...form.querySelectorAll('[name=topic]:checked')].map(el => el.value);
    if (!isEmail(email)) return say(msg, 'Please enter a valid email address.');
    if (!topics.length) return say(msg, 'Please pick at least one topic.');
    button.disabled = true;
    say(msg, 'Sending...', true);
    const bot = form.elements.website.value; // people never see this field
    const sent = bot || await send(SIGNUP_URL, {
      email, ...extra, source, category: source === 'Quiz' ? 'Quiz' : 'Signup',
      topics: topics.join(', '), subscribed: true
    });
    if (sent) {
      box.innerHTML = '<h2 tabindex="-1">You\'re on the list</h2><p>Thanks for looking out for your family. Talk soon. Gavin</p>';
      box.querySelector('h2').focus();
    } else {
      button.disabled = false;
      say(msg, 'That didn\'t go through. Please try again in a minute.');
    }
  });
}

document.querySelectorAll('[data-signup]').forEach(box => {
  const topic = box.dataset.signup;
  renderSignup(box, topic === 'class'
    ? { title: 'Hear when it opens', checked: ['class'], source: 'Class' }
    : {});
});

const contact = document.getElementById('contact-form');
if (contact) {
  const category = contact.elements.category;
  document.querySelectorAll('[data-category]').forEach(link =>
    link.addEventListener('click', () => { category.value = link.dataset.category; }));
  contact.addEventListener('submit', async event => {
    event.preventDefault();
    const msg = contact.querySelector('.msg');
    const button = contact.querySelector('button');
    const data = Object.fromEntries([...new FormData(contact)].map(([key, value]) => [key, value.trim()]));
    if (!data.name || !data.category) return say(msg, 'Please add your name and choose what this is about.');
    if (!isEmail(data.email)) return say(msg, 'Please enter a valid email address.');
    button.disabled = true;
    say(msg, 'Sending...', true);
    const sent = await send(CONTACT_URL, { ...data, source: 'Contact Form' });
    button.disabled = false;
    if (sent) contact.reset();
    say(msg, sent ? `Thanks, ${data.name.split(' ')[0]}! Your message was sent.` : 'That didn\'t go through. Please try again in a minute.', sent);
  });
}

const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = document.getElementById('nav').classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});

// Dad jokes. Everyone sees the same first joke each day.
document.querySelectorAll('[data-joke]').forEach(box => {
  let n = Math.floor(Date.now() / 864e5) % JOKES.length;
  const [question, answer] = box.querySelectorAll('p');
  const button = box.querySelector('button');
  const ask = () => { question.textContent = JOKES[n][0]; answer.textContent = ''; button.textContent = 'Go on, tell me'; };
  button.addEventListener('click', () => {
    if (answer.textContent) { n = (n + 1) % JOKES.length; ask(); }
    else { answer.textContent = JOKES[n][1]; button.textContent = 'Another one, Dad'; }
  });
  ask();
});
