// The security quiz. Edit the questions here.
// Answers go from best to worst. topic matches a key in TOPICS in site.js.
const quizData = [
    {
        question: "How many of your passwords do you use on more than one website or app?",
        options: ["None — every account has its own password", "1 or 2 of them", "Several of them", "Almost all of them"],
        topic: 'passwords',
        weight: 3,
        tip: "A password manager app can remember a different password for every account, so you only have to remember one."
    },
    {
        question: "When a website offers a second step to log in (like a code sent to your phone), do you turn it on?",
        options: ["Yes — on all my important accounts", "Yes — but only on a few, like email or banking", "No — I only use security questions, like \"your first pet's name\"", "No — my password is my only protection"],
        topic: 'passwords',
        weight: 3,
        tip: "This is called 2-step login. After your password, the site asks for a code from your phone. Turn it on for your email and bank first."
    },
    {
        question: "How often do you update your computer, your phone, and the apps on them?",
        options: ["As soon as an update is ready (or I have automatic updates turned on)", "Within a week or so", "Every few months, when it's convenient", "Rarely or never — I ignore the update messages"],
        topic: 'devices',
        weight: 3,
        tip: "Turn on automatic updates. Updates fix the weak spots that criminals look for."
    },
    {
        question: "How is the password on your home WiFi set up?",
        options: ["I made my own password that is long and hard to guess", "I still use the password that came with my WiFi box (the router)", "My password is simple, and I give it to lots of people", "My WiFi has no password at all"],
        topic: 'devices',
        weight: 3,
        tip: "Change the password that came with your router to your own long one. The old one is usually printed on a sticker on the router."
    },
    {
        question: "Do you keep a second copy of everything important (tax papers, insurance cards, family photos)?",
        options: ["Yes — copies are saved automatically to the cloud and to a drive at home", "Yes — I copy them to a drive or the cloud about once a week", "Only once in a while, when I remember", "No — I don't keep any extra copies"],
        topic: 'devices',
        weight: 2,
        tip: "Keep at least two copies, and keep one in a different place, like online storage. Then a broken or locked device won't wipe out everything."
    },
    {
        question: "How careful are you with emails and texts that have links or ask for your information?",
        options: ["Very careful — I check who sent it and never click links I don't trust", "Somewhat careful — I click if it looks real", "Not very careful — I usually click if it seems important", "Not careful — I click on whatever looks interesting"],
        topic: 'scams',
        weight: 2,
        tip: "Scam messages pretend to be your bank, a store, or a friend. If a message feels rushed or odd, don't click. Go to the company's real website or call them instead."
    },
    {
        question: "Where do you get new apps and programs?",
        options: ["Only from official app stores or the company's own website", "Mostly from official stores, but sometimes from other websites", "From whatever website I find online", "From free-movie, free-game, or file-sharing sites"],
        topic: 'scams',
        weight: 2,
        tip: "Stick to the Apple App Store, Google Play, or the company's own website. Free copies of paid games and movies often hide viruses."
    },
    {
        question: "Do you have smart gadgets at home (cameras, TVs, doorbells, speakers)? If so, did you change their passwords and keep them updated?",
        options: ["Yes — I changed every password and keep them updated", "I changed most of the passwords and update them sometimes", "I use the passwords they came with", "I have several and never changed any settings"],
        topic: 'devices',
        weight: 2,
        tip: "Smart gadgets often come with an easy password that everyone knows. Change it when you set one up. Many routers also have a \"guest WiFi\" that keeps gadgets away from your computers."
    },
    {
        question: "How often do you check who can see your posts and personal info on social media?",
        options: ["Every few months", "About once a year", "Only when the app reminds me", "Never — I've never looked"],
        topic: 'privacy',
        weight: 1,
        tip: "Look at the privacy settings in each app once or twice a year. Share posts with friends only, and turn off location sharing."
    },
    {
        question: "Do you use anything to block ads and trackers when you browse the internet?",
        options: ["Yes — an ad blocker plus a privacy add-on I trust", "Yes — a basic ad blocker", "I added some add-ons years ago and forgot about them", "No — I use my browser just as it came"],
        topic: 'privacy',
        weight: 1,
        tip: "A trusted ad blocker (like uBlock Origin) stops many scam ads and trackers. Remove any add-ons you don't use or don't remember adding."
    },
    {
        question: "Have you ever checked if your email address was part of a data leak (when a company gets hacked)?",
        options: ["Yes — and I get an alert if it happens again", "Yes — I checked once or twice", "I've heard of this but never checked", "No — I didn't know I could check"],
        topic: 'passwords',
        weight: 1,
        tip: "Go to haveibeenpwned.com, type in your email, and see if it was leaked. If it was, change that password right away."
    },
    {
        question: "What do you do on free public WiFi (like at a coffee shop or airport)?",
        options: ["I never do banking or shopping on it — I use my phone's data instead", "I try to avoid banking and shopping on it", "I use it for most things and don't worry about it", "I bank and shop on any WiFi I can find"],
        topic: 'privacy',
        weight: 1,
        tip: "Other people can snoop on public WiFi. For banking and shopping, switch to your phone's data. A VPN app (a tool that hides what you're doing) also helps."
    }
];

// Share of the points earned by each answer position
const ANSWER_CREDIT = [1, 2 / 3, 1 / 3, 0];

const levels = [
    { scoreMin: 9, scoreMax: 10, name: "Cyber Fortress",
      desc: "Great job! Your family's digital defenses are excellent." },
    { scoreMin: 7, scoreMax: 8, name: "Fortified Home",
      desc: "Strong protection with just a few small gaps to fix." },
    { scoreMin: 5, scoreMax: 6, name: "Basic Lock",
      desc: "You have some protection, but a few things need attention soon." },
    { scoreMin: 3, scoreMax: 4, name: "Vulnerable House",
      desc: "There are gaps that criminals could use. Your digital home needs attention now." },
    { scoreMin: 1, scoreMax: 2, name: "Digital Door Open Wide",
      desc: "Your digital home has a lot of open doors. The good news: you can close them one step at a time." }
];

// What to read next for each topic: title, link, cover in the images folder (optional)
const NEXT = {
  passwords: ['Gmail Privacy Guide (free)', 'https://payhip.com/b/q2FOf', 'gmail-guide'],
  devices: ['Taking Back Control', 'https://payhip.com/b/zjgfh', 'taking-back-control'],
  scams: ['The AI Scam Playbook', 'https://payhip.com/b/4GiRH', 'ai-scam-playbook'],
  privacy: ['Facebook Privacy (free)', 'https://payhip.com/b/oc2J3']
};

const quiz = document.getElementById('quiz');
let at = 0;
let answers = [];

function ask(focus) {
  const q = quizData[at];
  quiz.innerHTML = `
    <div class="steps" aria-hidden="true">${quizData.map((_, i) => `<i class="${i <= at ? 'on' : ''}"></i>`).join('')}</div>
    <p class="meta">Question ${at + 1} of ${quizData.length}</p>
    <h2 tabindex="-1">${q.question}</h2>
    ${q.options.map((text, i) => `<button type="button" class="answer" data-i="${i}" aria-pressed="${answers[at] === i}">${text}</button>`).join('')}
    ${at ? '<button type="button" class="btn" id="back">Back</button>' : ''}`;
  quiz.querySelectorAll('.answer').forEach(button => button.addEventListener('click', () => {
    answers[at] = Number(button.dataset.i);
    at++;
    if (at < quizData.length) ask(true); else finish();
  }));
  if (at) document.getElementById('back').addEventListener('click', () => { at--; ask(true); });
  if (focus) show();
}

function show() {
  const heading = quiz.querySelector('h2');
  heading.focus({ preventScroll: true });
  if (quiz.getBoundingClientRect().top < 0) quiz.scrollIntoView();
}

function finish() {
  let points = 0;
  const gaps = [];
  quizData.forEach((q, i) => {
    const earned = q.weight * ANSWER_CREDIT[answers[i]];
    points += earned;
    if (answers[i] > 0) gaps.push({ ...q, lost: q.weight - earned });
  });
  const max = quizData.reduce((sum, q) => sum + q.weight, 0);
  const score = Math.max(1, Math.min(10, Math.round(points / max * 10)));
  const level = levels.find(l => score >= l.scoreMin && score <= l.scoreMax);
  const top = gaps.sort((a, b) => b.lost - a.lost).slice(0, 3);
  const next = top.length && NEXT[top[0].topic];
  quiz.innerHTML = `
    <p class="score lit">${score}/10</p>
    <h2 tabindex="-1">${level.name}</h2>
    <p>${level.desc}</p>
    ${top.length ? `<h3>Fix these first</h3><ol class="fixes">${top.map(g => `<li>${g.tip}</li>`).join('')}</ol>` : ''}
    ${next ? `<div class="read-next">${next[2] ? `<a href="${next[1]}" tabindex="-1" aria-hidden="true"><img src="images/${next[2]}.webp" alt=""></a>` : ''}<div><p class="tag">Read next</p><h3>${next[0]}</h3><a class="btn btn-cyan" href="${next[1]}">Take a look</a></div></div>` : ''}
    <button type="button" class="btn" id="again">Retake the quiz</button>
    <div class="after" id="quiz-signup"></div>`;
  renderSignup(document.getElementById('quiz-signup'), {
    title: top.length ? 'Want help fixing it?' : 'Want to stay sharp?',
    checked: [...new Set(top.map(g => g.topic))],
    source: 'Quiz',
    extra: { score, level: level.name }
  });
  document.getElementById('again').addEventListener('click', () => { at = 0; answers = []; ask(true); });
  show();
}

ask(false);
