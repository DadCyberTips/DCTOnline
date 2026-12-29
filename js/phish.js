// A Day Online: the scam-spotting game on phish.html.
// To change a scene, edit its text in GROUPS below.
// Emailed results turn on when FORMS_URL is set in site.js. Until then the email box stays hidden.

(() => {
/* ---------- Mock-screen helpers ---------- */
const H = (id, html, cls='') => `<span class="hot ${cls}" data-f="${id}" tabindex="0" role="button" aria-pressed="false">${html}</span>`;
const bar = tm => `<div class="phone-bar"><span>${tm.replace(/ (AM|PM)/,'')}</span><span>5G ▮▮▮</span></div>`;
const P = (tm, av, name, sub, msgs) => `<div class="phone">${bar(tm)}
  <div class="sms-head"><div class="avatar">${av}</div><div class="sms-name">${name}</div><div class="sms-sub">${sub}</div></div>
  <div class="sms-body">${msgs.map(m=>`<div class="bubble">${m}</div>`).join('')}</div></div>`;
const CALL = (tm, name, sub, lines) => `<div class="phone">${bar(tm)}
  <div class="call-head"><div class="avatar">☎</div><div class="sms-name">${name}</div><div class="sms-sub">${sub}</div></div>
  <div class="sms-body">${lines.map(([w,x])=>`<div class="bubble ${w==='You'?'me':''}"><span class="spk">${w}</span>${x}</div>`).join('')}</div>
  <div class="call-btns" aria-hidden="true"><i></i><i></i></div></div>`;
const WIN = (barHtml, inner) => `<div class="win"><div class="win-bar"><div class="lights"><i></i><i></i><i></i></div>${barHtml}</div>${inner}</div>`;
const MAIL = (app, {banner='', subj, from, to, body}) => WIN(`<span>${app}</span>`, `${banner}<div class="mail-head"><div class="subj">${subj}</div>
  <div><span class="lbl">From</span>${from}</div><div><span class="lbl">To</span>${to}</div></div><div class="mail-body">${body}</div>`);
const CHAT = (app, head, av, msgs) => WIN(`<span>${app}</span>`, `<div class="chat-head"><div class="avatar">${av}</div><div>${head}</div></div>
  <div class="chat-body">${msgs.map(([w,x])=>`<div class="dm ${w==='You'?'me':''}"><div class="avatar">${w==='You'?'Me':av}</div><div><div class="whoname">${w}</div>${x}</div></div>`).join('')}</div>`);
const WEB = (url, page) => WIN(`<div class="addr">${url}</div>`, `<div class="mockpage">${page}</div>`);
const APP = (app, inner) => WIN(`<span>${app}</span>`, `<div class="mockpage">${inner}</div>`);
const BOOT = `<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M30 10h34l4 40 34 14c8 4 10 10 10 18v6H18l-2-10 8-6z" fill="#8a5a32"/><path d="M16 88h96v8H16z" fill="#2b2b2b"/><path d="M34 22h28M34 32h30M34 42h32" stroke="#e7c9a2" stroke-width="3"/></svg>`;

const CATS = {
  urgency: ['Pressure to act fast', 'Real organizations give you time. A countdown, threat or alarm is your cue to slow down.'],
  sender:  ["Sender doesn't check out", 'Look at the real address, number or profile, not the display name. Strangers and lookalikes are warning signs.'],
  link:    ["Web address doesn't match", 'Read the domain just before the first single slash. Lookalikes add words or misspell the real name.'],
  payment: ['Strange way to pay', 'Gift cards, Zelle, Cash App, crypto, cash couriers or a tiny "fee" are how scammers get paid.'],
  data:    ['Asks for codes, ID, photos or personal details', 'Never share sign-in codes, passwords, ID, photos or account numbers with someone who contacted you.'],
  contact: ['Wants you to call or message them', 'Contact companies using details you find yourself: the back of your card, the official website or app.'],
  toogood: ['Too good to be true', 'Huge discounts, easy money, surprise prizes and instant romance are bait.'],
  secrecy: ['Secrecy or switching apps', '"Keep this between us" or "message me on another app" means they want to avoid anyone checking.'],
};
const KID_CATS = {
  urgency: ['Hurry-up tricks', 'If something says "hurry!", stop and ask a grown-up.'],
  sender:  ['Strangers and pretenders', 'People online can pretend to be anyone, even a kid or the game.'],
  link:    ['Weird links and websites', 'Only get games and updates from the app store, with a grown-up.'],
  data:    ['Asking for passwords, photos or where you live', 'Your password, photos, school and address are private. Keep them that way.'],
  toogood: ['Free stuff that seems too good', 'Free coins, skins and prizes from strangers are tricks.'],
  secrecy: ['Secrets from your grown-ups', 'A safe friend never asks you to keep secrets. Always tell.'],
  payment: ['Asking for money', 'Only grown-ups decide about buying things.'],
  contact: ['Asking you to call', 'Ask a grown-up before contacting anyone.'],
};

/* ---------- Scenarios ----------
   Each age group: 12 scenes, alternating scam / real. Six situations, each shown once as a scam and once for real.
   f: [id, category, label, why]   category 'ok' = a reason it checks out (real scenes).  'n' ids are neutral decoys. */
const GROUPS = {};

GROUPS['little-kids'] = {
  label:'Kids', ages:'6–12', color:'--c-kids', kid:true,
  labels:['Tricky! Tell a grown-up', 'Looks OK'],
  topics:['Game chat strangers','Free coins','Pop-up prizes','Secrets'],
  headline:'Can you spot the tricks on a Saturday of games?',
  intro:'Maya and Leo love their tablet games. Some messages are friendly and real. Some are tricks. Help them figure out which is which. Grown-ups: play together and talk about each one. If your child is under 6, read it aloud and let them point.',
  people:{ f:{name:'Maya', age:8, blurb:'Loves drawing games and reading apps'}, m:{name:'Leo', age:9, blurb:'Builds everything in BlockQuest'} },
  scenes:[
  { t:'8:10 AM', who:'m', v:'scam', name:'Free coins trick', place:'Tablet · BlockQuest',
    ctx:`Saturday morning. Leo is building a treehouse in BlockQuest when someone types in the chat.`,
    screen: () => CHAT('BlockQuest · World chat', H('f1',`<b>CoinKing99</b> <span class="ext">Not a friend</span>`), 'CK', [
      ['CoinKing99', H('f2',`want 10,000 FREE coins?? 🤑`)],
      ['CoinKing99', `${H('f3',`just tell me ur password`)} and ${H('f4',`ur mom's email`)}`],
      ['CoinKing99', `${H('f5',`hurry!! only for 5 ppl`)} ${H('n1',`👀`)}`]]),
    f:[['f1','sender',`Someone you don't know`,`CoinKing99 is not on your friends list. People in game chat are strangers.`],
       ['f2','toogood',`Free coins`,`Nobody gives away thousands of coins. It's bait to get you to say yes.`],
       ['f3','data',`Asking for your password`,`Your password is only for you and your grown-ups. Never share it, not even with friends.`],
       ['f4','data',`Asking for Mom's email`,`With your password and a grown-up's email, they can steal the whole account.`],
       ['f5','urgency',`Hurry!`,`Rushing you is a trick so you don't stop and ask a grown-up.`]],
    do:`Don't answer. Tap Block and Report, then tell a grown-up what happened. You won't be in trouble.` },

  { t:'9:00 AM', who:'f', v:'safe', name:'Real "ask a grown-up" message', place:'Tablet · Star Reader app',
    ctx:`Maya just finished a story in her reading app. A message pops up about new stories.`,
    screen: () => APP('Star Reader', `<div class="kidcard"><div class="big-emoji">🚀</div><h3>${H('n1',`Space Pack: 10 new stories!`)}</h3>
      <p>${H('f1',`Ask a grown-up to unlock it.`)}</p><p>${H('f2',`For grown-ups: what is 7 × 8?`,'gatebox')}</p><p>${H('f3',`No thanks, keep reading`,'btnlink')}</p></div>`),
    f:[['f1','ok',`Ask a grown-up`,`Good apps send buying decisions to your grown-up.`],
       ['f2','ok',`A grown-up check`,`This little math lock stops kids from buying by accident. That's a safety feature.`],
       ['f3','ok',`An easy "No thanks"`,`You can say no and keep reading. Nobody is rushing you.`]],
    do:`This one is OK. If you want the pack, show a grown-up and let them decide.` },

  { t:'10:15 AM', who:'f', v:'scam', name:'Stranger asking personal questions', place:'Tablet · Doodle Party game',
    ctx:`Maya is playing a drawing game. A player she has never met starts chatting.`,
    screen: () => CHAT('Doodle Party · Chat', H('f1',`<b>Lily_9</b> <span class="ext">Not a friend</span>`), 'L9', [
      ['Lily_9', H('n1',`ur drawings are sooo good!!`)],
      ['Lily_9', H('f2',`i'm 9 too! what school do u go to?`)],
      ['Lily_9', `${H('f3',`send me a pic of u`)} 📸`],
      ['Lily_9', H('f4',`let's keep this our secret ok?`)]]),
    f:[['f1','sender',`Someone you've never met`,`Online, people can pretend to be anyone, even another kid.`],
       ['f2','data',`Asking about your school`,`Your school, address and age help a stranger find you in real life.`],
       ['f3','data',`Asking for a photo`,`Never send pictures of yourself to someone you only know online.`],
       ['f4','secrecy',`A secret`,`A safe friend never asks you to keep secrets from your grown-ups. This is the biggest red flag.`]],
    do:`Stop chatting, don't send anything, and show a grown-up right away. Telling is the brave and smart thing to do.` },

  { t:'11:30 AM', who:'m', v:'safe', name:'Real game update', place:'Tablet · App Store',
    ctx:`Leo wants the new BlockQuest update. He opens the app store on his tablet.`,
    screen: () => APP('App Store', `<div class="appstore"><div class="appicon">BQ</div><div><h3>BlockQuest</h3><div>${H('f1',`Brightbox Games`)}</div><div class="meta">${H('n1',`4.7 ★ · Ages 7+`)}</div></div></div>
      <p>${H('f2',`Update available: new ocean world 🌊`)}</p><p>${H('f3',`Ask to download (a request goes to Dad)`,'btnlink')}</p>`),
    f:[['f1','ok',`The real game maker`,`The update comes from the company that makes BlockQuest, inside the official app store.`],
       ['f2','ok',`An update in the app store`,`Updates should come from the app store, not from a link someone sends you.`],
       ['f3','ok',`Grown-up approval`,`Dad gets a request and decides. That's how it should work.`]],
    do:`OK! Getting games and updates from the real app store, with a grown-up's OK, is the safe way.` },

  { t:'12:40 PM', who:'f', v:'scam', name:'Fake game helper', place:'Tablet · BlockQuest',
    ctx:`Maya gets a message in BlockQuest that looks official.`,
    screen: () => CHAT('BlockQuest · Messages', H('f1',`<b>BQ_Support_Team</b> <span class="ext">Player</span>`), 'BQ', [
      ['BQ_Support_Team', H('f2',`⚠️ YOUR ACCOUNT WILL BE DELETED TODAY!!`)],
      ['BQ_Support_Team', `${H('f3',`Type your password here to keep it`)} 👇`],
      ['BQ_Support_Team', H('n1',`From the BlockQuest team`)]]),
    f:[['f1','sender',`A player pretending to be the game`,`The label says Player. Real game messages come from the game itself, not a player name.`],
       ['f2','urgency',`Scary message`,`Big scary words are meant to make you panic.`],
       ['f3','data',`Asking for your password`,`Real game helpers never ask for your password.`]],
    do:`Don't type anything. Show a grown-up and use Report. Your account is fine.` },

  { t:'2:00 PM', who:'m', v:'safe', name:'Real friend request', place:'Tablet · BlockQuest',
    ctx:`Leo gets a friend request. He played tag with Noah at recess yesterday.`,
    screen: () => APP('BlockQuest · Friends', `<div class="req"><div class="avatar">NK</div><div><b>${H('f1',`Noah K.`)}</b>
      <div>${H('f2',`"it's Noah from Mrs. Lopez's class!"`)}</div><div class="okbadge">${H('f3',`✓ Your parent approved this friend`)}</div></div></div>
      <p>${H('n1',`Accept`,'btnlink')} ${H('n2',`Decline`,'btnlink ghostlink')}</p>`),
    f:[['f1','ok',`Someone you know in real life`,`Leo knows Noah from school.`],
       ['f2','ok',`Details that match`,`He names their real teacher's class.`],
       ['f3','ok',`Parent approved`,`A grown-up checked it first. Perfect.`]],
    do:`OK! Friends you know in real life, approved by a grown-up, are safe to play with.` },

  { t:'3:15 PM', who:'f', v:'scam', name:'Pop-up prize trick', place:'Tablet · video app',
    ctx:`Maya is watching cartoons. Suddenly a flashing box fills the screen.`,
    screen: () => WEB(H('f1',`http://free-prize-winner.club/tablet`,'url'), `<div class="alarm prize"><div class="shield">🎁</div>
      <h3>${H('f2',`YOU WON A FREE TABLET!!!`)}</h3><div>${H('f3',`Only 2 minutes left to claim!`)}</div>
      <div>${H('f4',`Type your home address and mom's phone number`)}</div><div class="call">${H('n1',`CLAIM NOW`)}</div></div>`),
    f:[['f1','link',`A strange website`,`Real prizes don't pop up from weird websites.`],
       ['f2','toogood',`A free tablet`,`You didn't enter a contest. You can't win something you never entered.`],
       ['f3','urgency',`2 minutes left!`,`Timers rush you so you don't ask a grown-up.`],
       ['f4','data',`Address and phone number`,`Never type where you live or a phone number into a pop-up.`]],
    do:`Don't tap anything inside the box. Close the app or show a grown-up.` },

  { t:'4:00 PM', who:'m', v:'safe', name:'Real game event', place:'Tablet · BlockQuest',
    ctx:`Leo opens the News board on the BlockQuest home screen.`,
    screen: () => APP('BlockQuest · News', `<div class="kidcard"><div class="big-emoji">🏰</div><h3>${H('f1',`Official BlockQuest News`)}</h3>
      <p>${H('f2',`Weekend event: build a castle and everyone gets a free knight hat!`)}</p><p>${H('f3',`No password or sign-up needed. Just play.`)}</p><p class="meta">${H('n1',`Ends Sunday`)}</p></div>`),
    f:[['f1','ok',`Inside the game itself`,`It's on the game's own News board, not a chat message from a stranger.`],
       ['f2','ok',`A small gift for everyone`,`Games really do give free hats in events. Everyone gets it just by playing.`],
       ['f3','ok',`Asks for nothing`,`No password, no email, no secrets.`]],
    do:`OK! Have fun. Real game events never ask for passwords.` },

  { t:'5:20 PM', who:'m', v:'scam', name:'Fake secret-level download', place:'Tablet · video app',
    ctx:`Leo is watching a BlockQuest video. A comment says there's a secret level.`,
    screen: () => APP('Video · Comments', `<div class="comments"><div><b>${H('f1',`xX_ModMaster_Xx`)}</b> · 2h<br>${H('f2',`FREE secret level download!!! 🔥`)} ${H('f3',`bit.ly/bq-secret-lvl`,'url')}<br>${H('f4',`turn off the tablet's safety settings first so it works`)}</div>
      <div><b>${H('n1',`gamer_kid22`)}</b> · 1h<br>does it work??</div></div>`),
    f:[['f1','sender',`A random commenter`,`Anyone can post a comment. This isn't the game maker.`],
       ['f2','toogood',`A free secret level`,`"Secret" downloads are often viruses that break the tablet or steal accounts.`],
       ['f3','link',`A short mystery link`,`Short links hide where they really go.`],
       ['f4','secrecy',`Turn off safety settings`,`If something asks you to turn off safety, it's trying to sneak past the protection.`]],
    do:`Don't tap the link. Only get games from the app store, with a grown-up.` },

  { t:'6:00 PM', who:'f', v:'safe', name:'Real game friend', place:'Tablet · Doodle Party game',
    ctx:`Maya plays a round with Sam, a classmate she added with Mom's help. This game only lets kids send ready-made phrases.`,
    screen: () => CHAT('Doodle Party · Quick chat', H('f1',`<b>Sam (from class)</b> <span class="ext ok">Friend</span>`), 'S', [
      ['Sam (from class)', H('f2',`Good game! 🎉`)], ['Sam (from class)', H('f3',`Play again tomorrow?`)], ['You', H('n1',`Yes! 👍`)]]),
    f:[['f1','ok',`A friend you know`,`Sam is in your class, and Mom helped you add them.`],
       ['f2','ok',`Ready-made phrases`,`Quick-chat phrases mean nobody can ask for personal stuff.`],
       ['f3','ok',`A normal friendly question`,`No secrets, no photos, no personal questions.`]],
    do:`OK! This is what a safe game friend looks like.` },

  { t:'6:45 PM', who:'m', v:'scam', name:'Secret-friend request', place:'Tablet · BlockQuest',
    ctx:`Another friend request arrives. Leo doesn't recognize the name.`,
    screen: () => APP('BlockQuest · Friends', `<div class="req"><div class="avatar">PT</div><div><b>${H('f1',`ProGamerTom`)}</b>
      <div class="meta">${H('n1',`Level 87`)} · ${H('f2',`0 friends in common`)}</div><div>${H('f3',`"add me, i give free skins"`)}</div><div>${H('f4',`"but don't tell ur parents we're friends"`)}</div></div></div>
      <p>${H('n2',`Accept`,'btnlink')} ${H('n3',`Decline`,'btnlink ghostlink')}</p>`),
    f:[['f1','sender',`A name you don't know`,`You've never met this player.`],
       ['f2','sender',`Nobody in common`,`None of your friends know this player either.`],
       ['f3','toogood',`Free skins`,`Free gifts from strangers are a trick to make you trust them.`],
       ['f4','secrecy',`Don't tell your parents`,`Anyone who wants to be a secret friend isn't safe. Always tell a grown-up.`]],
    do:`Tap Decline, then tell a grown-up about the message.` },

  { t:'7:30 PM', who:'f', v:'safe', name:'Real game notice', place:'Tablet · BlockQuest',
    ctx:`Before bed, Maya sees a notice from the game. Earlier, Mom said she was changing some settings.`,
    screen: () => APP('BlockQuest · Notices', `<div class="kidcard"><div class="big-emoji">🛡️</div><h3>${H('f1',`BlockQuest System Notice`)}</h3>
      <p>${H('f2',`A grown-up on your family account turned on friend requests from classmates.`)}</p><p>${H('f3',`You don't need to do anything. Have fun and stay safe!`)}</p></div>`),
    f:[['f1','ok',`From the game itself`,`It's in the game's Notices area, not a player chat.`],
       ['f2','ok',`Something your grown-up did`,`Mom changed this setting, and the game is just telling you.`],
       ['f3','ok',`Asks for nothing`,`No password, no hurry, no scary words.`]],
    do:`OK! If you're ever unsure, ask your grown-up: "Did you change this?"` },
  ]};

GROUPS['teens'] = {
  label:'Teens', ages:'13–17', color:'--c-teens',
  labels:['Scam or risky', 'Looks real'],
  parents:`<b>A heads-up for parents</b><p>This day includes one moment about sextortion, where a stranger asks a teen for photos, and one about a fake modeling agency. Nothing explicit is shown. Your teen will learn how these start, not to pay, and to tell an adult they trust.</p><p>Consider playing it first, then talking it over together. The most useful thing you can say is: "If this ever happens, you can tell me and you won't be in trouble." For more help, see <a href="https://www.missingkids.org/theissues/sextortion" target="_blank" rel="noopener">the National Center for Missing &amp; Exploited Children</a>.</p>`,
  topics:['Sextortion','Fake brand deals','Free game currency','Ticket scams','Money mules'],
  headline:'A school day full of DMs. Which ones are traps?',
  intro:'Ava posts makeup tutorials and wants concert tickets. Jordan plays Clash Arena and needs a job. Scammers know exactly what teens want, and they aim differently at each of them.',
  people:{ f:{name:'Ava', age:15, blurb:'Makeup tutorials, 2,000 followers, concert fan'}, m:{name:'Jordan', age:16, blurb:'Gamer, basketball, looking for a part-time job'} },
  scenes:[
  { t:'6:45 AM', who:'m', v:'scam', name:'Sextortion setup', place:'Phone · Picto DMs',
    ctx:`Jordan wakes up to a message request from an account he doesn't follow.`,
    screen: () => CHAT('Picto · Message request', H('f1',`<b>kayla.xo_</b> · 3 posts · 0 mutual friends`), 'K', [
      ['kayla.xo_', H('n1',`hey 😊 saw u at the game friday`)],
      ['kayla.xo_', H('f2',`ur cute. i'll send u a pic if u send one first 🙈`)],
      ['kayla.xo_', H('f3',`add me on SnapLine? this app is weird`)]]),
    f:[['f1','sender',`Brand-new account, no mutuals`,`Fake profiles use stolen photos and have barely any posts or real friends.`],
       ['f2','data',`Asking for pictures`,`This is how sextortion starts. Once a photo is sent, they threaten to share it unless you pay. Teen boys are the most common targets.`],
       ['f3','secrecy',`Move to another app`,`They want disappearing messages and less moderation.`]],
    do:`Don't reply. Block and report. If it ever goes further: stop talking, don't pay, screenshot everything and tell a trusted adult. Take It Down (takeitdown.ncmec.org) can help get images removed. It is never your fault.` },

  { t:'7:20 AM', who:'f', v:'safe', name:'Real brand collab', place:'Phone · Picto DMs',
    ctx:`Ava's tutorials are getting popular. A skincare brand messages her.`,
    screen: () => CHAT('Picto · Messages', H('f1',`<b>Glowberry Skincare</b> <span class="ext ok">✓ Verified</span> · 48K followers`), 'GS', [
      ['Glowberry Skincare', `Hi Ava! We love your tutorials. ${H('f2',`We'd like to send you a free sample box, no payment and no obligation to post.`)}`],
      ['Glowberry Skincare', H('f3',`Since you're under 18, we'll email your parent or guardian a consent form from partnerships@glowberry.com.`)],
      ['Glowberry Skincare', H('n1',`No rush, reply whenever!`)]]),
    f:[['f1','ok',`A verified brand account`,`Verified badge, a real follower count, and a website you can check.`],
       ['f2','ok',`Nothing to pay`,`Real brand deals pay you or send free products. They never charge you.`],
       ['f3','ok',`Involves a parent`,`Legit companies follow the rules for minors and loop in a guardian.`]],
    do:`Looks real. Still, check that the brand's website links to this account, and let a parent handle the details.` },

  { t:'12:05 PM', who:'m', v:'scam', name:'Free gems generator', place:'School laptop · browser',
    ctx:`At lunch, a friend shares a link for free gems in Clash Arena.`,
    screen: () => WEB(H('f1',`https://free-gems-generator.gg/clash-arena`,'url'), `<div class="genpage"><h3>${H('f2',`FREE 25,000 GEMS 💎 Working 2026!`)}</h3>
      <label>Username<div class="fakeinput">jordan_plays16</div></label><label>${H('f3',`Password`)}<div class="fakeinput">••••••••</div></label>
      <div>${H('f4',`Human verification: download 2 apps to unlock your gems`)}</div><div>${H('n1',`Generate`,'btnlink')}</div></div>`),
    f:[['f1','link',`Not the game's website`,`Gem generators are always fake. Only the game's own store gives gems.`],
       ['f2','toogood',`25,000 free gems`,`If this worked, the game company would shut it down overnight.`],
       ['f3','data',`Asking for your password`,`They log in and take your account, skins and all.`],
       ['f4','link',`Download apps to "verify"`,`Those apps can be malware, or earn the scammer money per install.`]],
    do:`Close the page. If you typed your password anywhere, change it and turn on two-step verification.` },

  { t:'12:30 PM', who:'f', v:'safe', name:'Real login alert', place:'New phone · email',
    ctx:`Ava just set up her new phone and logged in to Picto. A minute later an email arrives.`,
    screen: () => MAIL('Mail', {subj:'New sign-in to your Picto account', from:H('f1',`Picto &lt;security@picto.app&gt;`), to:'ava.l@mail.com', body:`Hi ava.makes,<br><br>${H('f2',`We noticed a new sign-in on an iPhone in Columbus, OH.`)}<br><br>${H('f3',`If this was you, you don't need to do anything.`)} If it wasn't, open the Picto app and go to Settings → Security.<br><br>${H('n1',`The Picto Team`)}`}),
    f:[['f1','ok',`Picto's real address`,`It comes from picto.app, the app's real domain.`],
       ['f2','ok',`Matches what you just did`,`You signed in on your new phone a minute ago.`],
       ['f3','ok',`No link, no pressure`,`It tells you to open the app yourself instead of tapping a link.`]],
    do:`Real. This is what a good security alert looks like. If you ever get one you didn't cause, change your password in the app.` },

  { t:'3:15 PM', who:'f', v:'scam', name:'Fake concert tickets', place:'Phone · Picto comments',
    ctx:`Ava missed out on tickets for the Nova Ray tour. Someone in the comments is selling.`,
    screen: () => APP('Picto · Comments', `<div class="comments"><div><b>${H('n1',`tix4u_2026`)}</b> <span class="meta">${H('f1',`joined last week · 0 posts`)}</span><br>${H('f2',`selling 2 floor tix $60 each!!`)} ${H('f3',`Cash App only`)}, ${H('f4',`DM fast they'll go quick`)}</div>
      <div><b>${H('n2',`zoe.k`)}</b><br>omg are these real</div></div>`),
    f:[['f1','sender',`Brand-new, empty account`,`No history means no way to check them, and no way to find them later.`],
       ['f2','toogood',`Floor seats for $60`,`Sold-out floor tickets resell for far more. Cheap is the bait.`],
       ['f3','payment',`Cash App only`,`Payment apps have no buyer protection. Once sent, it's gone.`],
       ['f4','urgency',`DM fast`,`Pressure stops you from checking.`]],
    do:`Only buy through the official ticket app's resale, where tickets are verified and transferred to you.` },

  { t:'4:00 PM', who:'m', v:'safe', name:'Real job interview', place:'Phone · email',
    ctx:`Jordan applied for a cashier job at FreshMart down the street last week.`,
    screen: () => MAIL('Mail', {subj:'Interview: Part-time Cashier', from:H('f1',`FreshMart Hiring &lt;careers@freshmart.com&gt;`), to:'jordan.b@mail.com', body:`Hi Jordan,<br><br>Thanks for applying. ${H('f2',`Can you come in for an interview Thursday at 4 PM at our Main St store?`)}<br><br>${H('f3',`Please bring a photo ID and your work permit form signed by a parent.`)}<br><br>${H('n1',`Reply to confirm, or call the store at the number on our website.`)}<br><br>Denise Hall, Store Manager`}),
    f:[['f1','ok',`Company email address`,`It comes from the store's own domain, and you applied there.`],
       ['f2','ok',`An in-person interview`,`Real jobs meet you. Scams avoid interviews.`],
       ['f3','ok',`ID in person`,`Bringing ID to a real store is normal. Sending ID photos to strangers is not.`]],
    do:`Real. Go to the interview, and bring a parent along if you like.` },

  { t:'5:30 PM', who:'f', v:'scam', name:'Fake modeling agency', place:'Phone · Picto DMs',
    ctx:`Another message about a "brand deal" lands in Ava's requests.`,
    screen: () => CHAT('Picto · Message request', H('f1',`<b>modelscout.globalagency</b> · not verified · 212 followers`), 'MS', [
      ['modelscout.globalagency', `${H('n1',`Congrats Ava!!`)} ${H('f2',`You've been selected as a Global Brand Ambassador 🌟`)}`],
      ['modelscout.globalagency', `${H('f3',`Just pay $49 for your starter kit`)} to begin`],
      ['modelscout.globalagency', `${H('f4',`Also send some full-body photos for your portfolio`)}. ${H('f5',`No need to involve your parents, it's quick!`)}`]]),
    f:[['f1','sender',`Unverified, vague agency`,`No real company name, no website, few followers.`],
       ['f2','toogood',`"Selected" out of nowhere`,`You didn't apply for anything.`],
       ['f3','payment',`Pay to join`,`Real brand deals never charge you.`],
       ['f4','data',`Photos of you`,`Strangers asking teens for body photos can lead to exploitation. Girls are often targeted this way.`],
       ['f5','secrecy',`Leave your parents out`,`Anyone who wants you to skip your parents is hiding something.`]],
    do:`Block and report. Any "opportunity" that charges you or asks you to keep it from parents isn't one.` },

  { t:'7:10 PM', who:'m', v:'safe', name:'Real classmate DM', place:'Phone · Picto DMs',
    ctx:`Jordan and Mia have a biology project due Friday.`,
    screen: () => CHAT('Picto · Messages', H('f1',`<b>mia.r</b> · 34 mutual friends`), 'MR', [
      ['mia.r', H('f2',`hey are you doing the bio project slides or should I?`)],
      ['mia.r', H('f3',`I can do the cell diagrams if you do the intro`)],
      ['You', H('n1',`yeah I got the intro`)]]),
    f:[['f1','ok',`Someone you know`,`Mia is in your class and you share 34 mutual friends.`],
       ['f2','ok',`About something real`,`It matches the project you both have.`],
       ['f3','ok',`Asks for nothing personal`,`No photos, no links, no money.`]],
    do:`Real. Normal messages are about normal things.` },

  { t:'8:45 PM', who:'f', v:'scam', name:'Fake copyright warning', place:'Phone · Picto DMs',
    ctx:`Ava gets a scary message about her account.`,
    screen: () => CHAT('Picto · Message request', H('f1',`<b>Picto.Copyright.Team</b> · not verified`), 'PC', [
      ['Picto.Copyright.Team', H('f2',`Your account will be DISABLED in 24 hours for copyright violation.`)],
      ['Picto.Copyright.Team', `To appeal, verify your login here: ${H('f3',`picto-appeal-center.com`,'url')}`],
      ['Picto.Copyright.Team', H('n1',`Thank you for keeping Picto safe.`)]]),
    f:[['f1','sender',`Not really Picto`,`The app warns you through official notices, not DMs from a username.`],
       ['f2','urgency',`24-hour threat`,`Fear of losing your account is meant to rush you.`],
       ['f3','link',`Fake login site`,`picto-appeal-center.com is not picto.app. Logging in there hands over your account.`]],
    do:`Report it and don't click. Check for real account warnings in the app's Settings.` },

  { t:'9:30 PM', who:'m', v:'safe', name:'Real in-game shop', place:'Gaming PC · Clash Arena',
    ctx:`Jordan opens the Clash Arena launcher on his PC.`,
    screen: () => APP('Clash Arena · Shop', `<div class="kidcard"><div class="big-emoji">💎</div><h3>${H('f1',`Clash Arena Shop`)}</h3>
      <p>${H('f2',`Double gems weekend: 1,000 + 1,000 bonus for $9.99`)}</p><p>${H('f3',`Players under 18 need a parent's approval to buy.`)}</p><p>${H('n1',`Buy`,'btnlink')}</p></div>`),
    f:[['f1','ok',`Inside the official game`,`The store is in the game launcher, not on a random site.`],
       ['f2','ok',`A believable deal`,`Bonus gems for a price is normal. "Free 25,000 gems" is not.`],
       ['f3','ok',`Parent approval`,`Real stores have protections for minors.`]],
    do:`Real. If you buy, do it only in the game's own store.` },

  { t:'10:15 PM', who:'m', v:'scam', name:'Money mule recruiting', place:'Phone · Picto DMs',
    ctx:`A stranger messages Jordan about making money.`,
    screen: () => CHAT('Picto · Message request', H('f1',`<b>easycash.jay</b> · 9 posts · 0 mutuals`), 'EJ', [
      ['easycash.jay', H('f2',`Make $500 a week from your phone 💸`)],
      ['easycash.jay', H('f3',`We send money to your Cash App or bank, you send it on to our partners and keep $100`)],
      ['easycash.jay', `${H('f4',`keep it quiet tho`)}, ${H('n1',`not everyone gets this`)}`]]),
    f:[['f1','sender',`A stranger with no mutuals`,`Nobody you know knows them.`],
       ['f2','toogood',`$500 a week, no work`,`Easy money is never easy.`],
       ['f3','payment',`Moving money for them`,`This makes you a "money mule". It's illegal, and you can be held responsible.`],
       ['f4','secrecy',`Keep it quiet`,`They don't want a parent to explain what this really is.`]],
    do:`Don't reply. Block, report and tell a parent. Never let anyone use your bank or payment app.` },

  { t:'11:05 PM', who:'f', v:'safe', name:'Real ticket transfer', place:'Phone · TicketHub app',
    ctx:`Ava's friend Zoe had an extra ticket and offered it to her at school for what she paid.`,
    screen: t => P(t, 'TH', 'TicketHub', 'App notification', [
      `${H('f1',`TicketHub`)}: ${H('f2',`Zoe Kim sent you 1 ticket to Nova Ray: Electric Tour.`)} ${H('f3',`Open the TicketHub app to accept.`)}`,
      H('n1',`Zoe: sent!! pay me back whenever`)]),
    f:[['f1','ok',`The official ticket app`,`Tickets transfer inside the app, so you know they're real.`],
       ['f2','ok',`From a friend you know`,`Zoe offered it in person.`],
       ['f3','ok',`Open the app yourself`,`No link to tap.`]],
    do:`Real. Accept it in the app, then pay Zoe back the way you two normally do.` },
  ]};

GROUPS['young-adults'] = {
  label:'Young adults', ages:'18–29', color:'--c-young',
  labels:['Scam or risky', 'Looks real'],
  topics:['Crypto romance','Rental scams','Student loans','Fake jobs','Marketplace'],
  headline:'First apartment, first job, first scams.',
  intro:'Priya is apartment hunting, paying off student loans and job searching. Marcus is dating and selling his old console. Both are exactly who scammers look for.',
  people:{ f:{name:'Priya', age:24, blurb:'Apartment hunting, job searching, $28K in student loans'}, m:{name:'Marcus', age:27, blurb:'New job at Tidewell Media, on dating apps, selling stuff online'} },
  scenes:[
  { t:'7:05 AM', who:'m', v:'scam', name:'Crypto romance ("pig butchering")', place:'Phone · chat app',
    ctx:`Marcus matched with Elena on a dating app two weeks ago. They quickly moved to a chat app and talk every day, but have never video-called.`,
    screen: () => CHAT('ChatApp', H('f1',`<b>Elena</b> · +44 7700 900412`), 'E', [
      ['Elena', `Good morning handsome ☀️ ${H('n1',`I dreamed about our trip to Lisbon`)}`],
      ['Elena', `${H('f2',`My uncle's crypto platform made me $40k this month.`)} You should start with $500 on ${H('f3',`bitvault-pro.io`,'url')}`],
      ['Elena', H('f4',`The window closes Friday, I don't want you to miss it`)]]),
    f:[['f1','sender',`Moved off the dating app fast`,`An overseas number, never met, never on video. Classic setup.`],
       ['f2','toogood',`$40k in a month`,`No real investment does that.`],
       ['f3','link',`An unknown platform`,`These sites show fake profits, then block withdrawals until you pay "fees".`],
       ['f4','urgency',`A deadline`,`Pressure keeps you from asking anyone.`]],
    do:`This is "pig butchering": weeks of romance, then an investment pitch. Never invest through someone you met online. Ask for a live video call, and walk away if they refuse.` },

  { t:'8:15 AM', who:'f', v:'safe', name:'Real rental listing', place:'Laptop · apartment listing',
    ctx:`Priya is looking near downtown, where 1-bedrooms go for about $1,600.`,
    screen: () => WEB(H('f1',`https://harborlanepm.com/listings/412-elm`,'url'), `<div class="shop-brand">Harbor Lane Property Mgmt <span>Since 2009</span></div>
      <h3>1BR at 412 Elm St · ${H('f2',`$1,575/mo`)}</h3><p>${H('f3',`Schedule an in-person tour: weekdays 10–6`)}</p><p>${H('f4',`Apply online. Deposit due only after you sign the lease.`)}</p><p class="meta">${H('n1',`Office: 88 Harbor Ln, Suite 2`)}</p>`),
    f:[['f1','ok',`A real company website`,`A property company on its own domain, with an office you can visit.`],
       ['f2','ok',`A normal price`,`In line with the neighborhood.`],
       ['f3','ok',`You can see it first`,`Real landlords let you tour.`],
       ['f4','ok',`Deposit after the lease`,`Money only changes hands once there's a signed contract.`]],
    do:`Looks real. Search the company name plus "reviews" before applying, and never pay before seeing the place.` },

  { t:'9:40 AM', who:'f', v:'scam', name:'Fake loan forgiveness', place:'Phone · texts',
    ctx:`Priya has about $28,000 in student loans and has heard about forgiveness programs.`,
    screen: t => P(t, '#', H('f1',`+1 (812) 555-0163`), 'Text message', [
      H('f2',`Federal Student Aid Relief: You are APPROVED for full loan forgiveness!`),
      `${H('f3',`Pay the $299 processing fee today`)} to lock it in. ${H('f4',`Call 1-888-555-0177 before 5 PM.`)}`]),
    f:[['f1','sender',`A random phone number`,`Government programs don't text you from a personal number.`],
       ['f2','toogood',`"APPROVED" without applying`,`You can't be approved for something you never applied for.`],
       ['f3','payment',`A processing fee`,`Real government loan programs never charge to apply.`],
       ['f4','contact',`Call them today`,`They want you on the phone, under pressure.`]],
    do:`Ignore it. Check forgiveness only through your loan servicer or studentaid.gov, typed in yourself.` },

  { t:'11:00 AM', who:'m', v:'safe', name:'Real dating match', place:'Phone · dating app',
    ctx:`Marcus has been chatting with Jess in the dating app for a few days.`,
    screen: () => CHAT('Dating app · Messages', H('f1',`<b>Jess, 28</b> <span class="ext ok">✓ Photo verified</span>`), 'J', [
      ['Jess', H('n1',`Ha, I knew you were a dog person`)],
      ['Jess', H('f2',`Want to grab coffee Saturday at 2 at Bean There on Main?`)],
      ['Jess', H('f3',`We can keep chatting here till then`)]]),
    f:[['f1','ok',`Verified profile`,`The app has checked her photos match a real person.`],
       ['f2','ok',`Meets in public, soon`,`Real matches want to meet. Scammers always have a reason they can't.`],
       ['f3','ok',`Stays in the app`,`No push to move somewhere private.`]],
    do:`Looks real. Meet in public, tell a friend where you'll be, and keep chatting in the app until you've met.` },

  { t:'12:25 PM', who:'f', v:'scam', name:'Fake check job scam', place:'Laptop · email',
    ctx:`Priya applied to a handful of remote jobs last week.`,
    screen: () => MAIL('Mail', {subj:`You're hired! Remote Data Entry`, from:H('f1',`HR Department &lt;hr.recruit.team@gmail.com&gt;`), to:'priya.s@mail.com', body:`Dear Candidate,<br><br>${H('f2',`After reviewing your text interview, you are hired at $35/hr!`)}<br><br>${H('f3',`We'll mail you a $2,800 check. Deposit it, keep $300, and send the rest to our equipment vendor by Zelle.`)}<br><br>${H('f4',`Please complete this within 48 hours.`)}<br><br>${H('n1',`Regards, HR`)}`}),
    f:[['f1','sender',`HR on a Gmail address`,`Real companies hire from their own domain.`],
       ['f2','toogood',`Hired by text chat`,`No real interview, high pay, instant offer.`],
       ['f3','payment',`The check and the Zelle`,`The check bounces days later, and you owe the bank all the money you sent.`],
       ['f4','urgency',`48 hours`,`They need you to send money before the check bounces.`]],
    do:`Don't deposit it. Real employers interview you properly and never send checks for you to pass along.` },

  { t:'1:50 PM', who:'m', v:'safe', name:'Real marketplace buyer', place:'Phone · marketplace',
    ctx:`Marcus listed his old game console for $400.`,
    screen: () => CHAT('Marketplace · Messages', H('f1',`<b>Dev P.</b> · member since 2019 · 4.9★ (36 ratings)`), 'DP', [
      ['Dev P.', H('f2',`Hi, is the console still available? $400 works`)],
      ['Dev P.', H('f3',`Can we meet at the police station safe exchange zone Saturday? I'll bring cash.`)],
      ['You', H('n1',`Sure, 11 AM?`)]]),
    f:[['f1','ok',`An established buyer`,`Years on the platform and real ratings.`],
       ['f2','ok',`Pays the asking price`,`No tricks or "overpayments".`],
       ['f3','ok',`Safe meetup, cash`,`A public, camera-covered spot and cash in hand.`]],
    do:`Looks real. Meet somewhere public and get paid before handing over the item.` },

  { t:'3:30 PM', who:'f', v:'scam', name:'Fake rental listing', place:'Laptop · apartment listing',
    ctx:`Another listing catches Priya's eye in the same neighborhood.`,
    screen: () => WEB(H('f1',`https://rentals-direct-owner.net/2br-elm`,'url'), `<h3>Spacious 2BR on Elm St · ${H('f2',`$950/mo, utilities included!`)}</h3>
      <p>${H('f3',`I'm overseas on a medical mission, so I can't show the apartment.`)}</p><p>${H('f4',`Send the $1,200 deposit by Zelle and I'll mail you the keys.`)}</p><p>${H('f5',`Lots of interest, first deposit gets it!`)}</p><p class="meta">${H('n1',`6 photos`)}</p>`),
    f:[['f1','link',`Not a property company`,`A generic site with no company behind it.`],
       ['f2','toogood',`Half the going rate`,`A bigger place for far less. That's the hook.`],
       ['f3','sender',`Owner is away`,`No way to see the unit. The photos are often copied from real listings.`],
       ['f4','payment',`Deposit by Zelle first`,`Once sent, there's no getting it back.`],
       ['f5','urgency',`First deposit wins`,`Pressure to pay before you think.`]],
    do:`Never pay for a place you haven't toured, with a lease from an owner or company you can verify.` },

  { t:'5:45 PM', who:'m', v:'safe', name:'Real benefits email', place:'Work laptop · email',
    ctx:`Marcus started at Tidewell Media last month.`,
    screen: () => MAIL('Outlook · marcus.j@tidewell.com', {subj:'Your 401(k) enrollment window is open', from:H('f1',`Tidewell Benefits &lt;benefits@tidewell.com&gt;`), to:'marcus.j@tidewell.com', body:`Hi Marcus,<br><br>${H('f2',`As a new employee, you can enroll in the company 401(k) through November 30.`)}<br><br>${H('f3',`Log in to the benefits portal you used during onboarding.`)} Tidewell matches up to 4%.<br><br>${H('n1',`Questions? Reply or visit HR on the 3rd floor.`)}`}),
    f:[['f1','ok',`Your company's own domain`,`From tidewell.com, with no External warning.`],
       ['f2','ok',`A normal deadline`,`Weeks away, and it matches your start date.`],
       ['f3','ok',`No link to click`,`It sends you to the portal you already know.`]],
    do:`Real. A 401(k) match is the kind of investment opportunity worth taking.` },

  { t:'7:00 PM', who:'m', v:'scam', name:'Romance money request', place:'Phone · dating app',
    ctx:`Marcus matched with Sophia three days ago. She's very into him.`,
    screen: () => CHAT('Dating app · Messages', H('f1',`<b>Sophia, 26</b> · not verified · 2 photos`), 'S', [
      ['Sophia', `${H('n1',`I feel like I already know you`)} ❤️`],
      ['Sophia', H('f2',`Can we move to Telegram? This app is glitchy`)],
      ['Sophia', H('f3',`My card got frozen while traveling. Could you send $300 in gift cards? I'll pay you back`)]]),
    f:[['f1','sender',`Unverified, few photos`,`Thin profiles are easy to fake.`],
       ['f2','secrecy',`Move to another app`,`Off the dating app, there's no one to report them to.`],
       ['f3','payment',`Gift cards for an "emergency"`,`Men are targeted by romance scams too. A stranger asking for money is the whole point.`]],
    do:`Unmatch and report. Never send money to someone you haven't met, however real it feels.` },

  { t:'8:20 PM', who:'f', v:'safe', name:'Real loan servicer', place:'Laptop · email',
    ctx:`Priya's loans are with Brightpath Loan Servicing. She pays every month.`,
    screen: () => MAIL('Mail', {subj:'Your payment is due November 21', from:H('f1',`Brightpath Loan Servicing &lt;notices@brightpathloans.com&gt;`), to:'priya.s@mail.com', body:`Hi Priya,<br><br>${H('f2',`Your monthly payment of $212.40 is due November 21.`)}<br><br>${H('f3',`Log in at brightpathloans.com or in our app to pay or set up autopay.`)}<br><br>${H('n1',`Account ending in 7731`)}`}),
    f:[['f1','ok',`Your actual servicer`,`The company you already pay, on its own domain.`],
       ['f2','ok',`The usual amount`,`Matches your normal monthly payment.`],
       ['f3','ok',`Go there yourself`,`It tells you to log in yourself, not to call a number or pay a fee.`]],
    do:`Real. Paying through your own login, not an email link, keeps it that way.` },

  { t:'9:45 PM', who:'m', v:'scam', name:'Verification-code scam', place:'Phone · marketplace',
    ctx:`Another buyer messages Marcus about the console.`,
    screen: () => CHAT('Marketplace · Messages', H('f1',`<b>Linda Moore</b> · joined today · no ratings`), 'LM', [
      ['Linda Moore', H('n1',`Is it still available?`)],
      ['Linda Moore', H('f2',`Before we meet I want to make sure you're real. I'm sending a 6-digit code to your phone, tell me what it is`)],
      ['Linda Moore', H('f3',`Or I can pay with Zelle now. They'll email you to "upgrade to a business account" first`)]]),
    f:[['f1','sender',`Brand-new account`,`No history, no ratings.`],
       ['f2','data',`Asking for a code`,`The code lets them set up a phone number in your name, or sign in to your accounts.`],
       ['f3','payment',`A fake payment email`,`Zelle never asks you to pay to "upgrade". That email would be fake.`]],
    do:`Never share a code sent to your phone. Take cash in person only.` },

  { t:'11:10 PM', who:'f', v:'safe', name:'Real interview invite', place:'Laptop · email',
    ctx:`Priya applied to Greenleaf Analytics through its careers page and had a phone screen Tuesday.`,
    screen: () => MAIL('Mail', {subj:'Interview: Junior Data Analyst', from:H('f1',`Greenleaf Recruiting &lt;talent@greenleafanalytics.com&gt;`), to:'priya.s@mail.com', body:`Hi Priya,<br><br>Thanks for speaking with us Tuesday. ${H('f2',`We'd like to schedule a video interview with the hiring manager, Raj Mehta.`)}<br><br>${H('f3',`Please pick a time in your candidate portal.`)}<br><br>${H('n1',`Salary range: $62,000–$70,000`)}`}),
    f:[['f1','ok',`The company you applied to`,`Its own domain, and it follows up on a real phone screen.`],
       ['f2','ok',`A real interview`,`With a named hiring manager.`],
       ['f3','ok',`Through the portal`,`No money, checks or personal documents requested.`]],
    do:`Real. Legit employers interview you and never ask you to pay or move money.` },
  ]};

GROUPS['adults'] = {
  label:'Midlife adults', ages:'40–64', color:'--c-adults',
  labels:['Scam or risky', 'Looks real'],
  topics:['Work phishing','CEO gift cards','Bank impersonation','Romance','Fake stores'],
  headline:'A busy workday. Twelve messages. Which ones are real?',
  intro:'Chris manages operations at Halvern Logistics. Lisa juggles work, her bank and life after divorce. Scammers target both at work and at home, with different stories.',
  people:{ f:{name:'Lisa', age:52, blurb:'Divorced, two grown kids, banks with Coastline'}, m:{name:'Chris', age:47, blurb:'Operations manager at Halvern Logistics (@halvern.com)'} },
  scenes:[
  { t:'7:50 AM', who:'m', v:'scam', name:'Password phishing email', place:'Work laptop · Outlook',
    ctx:`First email of the workday. Halvern addresses end in @halvern.com.`,
    screen: () => MAIL('Inbox · chris.morgan@halvern.com', {banner:H('f1',`[EXTERNAL] This message came from outside Halvern Logistics. Be careful with links.`,'banner'),
      subj:H('n1',`Mailbox password expires today`), from:`IT Service Desk ${H('f2',`&lt;servicedesk@halvern-it-support.com&gt;`)}`, to:'chris.morgan@halvern.com',
      body:`${H('f3',`Dear User,`)}<br><br>Your Halvern mailbox password ${H('f4',`expires in 2 hours`)}. To keep your current password and avoid losing access, verify your account below.<br><br>${H('n2',`Keep My Password`,'btnlink')}<span class="hoverurl">Hover preview: ${H('f5',`https://halvern-login.microsft-verify.com/auth`,'url')}</span><br>Thank you,<br>IT Service Desk`}),
    f:[['f1','sender',`External sender warning`,`Your IT team emails from inside the company.`],
       ['f2','sender',`Not halvern.com`,`"halvern-it-support.com" is a different domain anyone could buy.`],
       ['f3','sender',`"Dear User"`,`IT knows your name. A generic greeting means a mass mailing.`],
       ['f4','urgency',`Expires in 2 hours`,`Fear of losing email access is meant to rush you.`],
       ['f5','link',`Misspelled link`,`The real domain is "microsft-verify.com". A fake sign-in page there would steal your password.`]],
    do:`Use the Report Phishing button or forward it to IT. Change passwords only in your normal company sign-in, which you open yourself.` },

  { t:'8:30 AM', who:'f', v:'safe', name:'Real delivery text', place:'Phone · texts',
    ctx:`Lisa ordered planters from Garden Supply Co. on Monday. The order email said the tracking number ends in 4471.`,
    screen: t => P(t, 'PP', H('f1',`47201`), 'Text message', [
      `ParcelPoint: ${H('f2',`Your package from Garden Supply Co. (tracking ending 4471) arrives today by 8 PM.`)} ${H('f3',`Track it in the ParcelPoint app.`)}`]),
    f:[['f1','ok',`A short code`,`Carriers send automated texts from short codes, not personal numbers.`],
       ['f2','ok',`Details match your order`,`The store and tracking number match what you bought.`],
       ['f3','ok',`No link, no fee`,`It points you to the app you already have.`]],
    do:`Real. Checking in the carrier's own app is still the best habit.` },

  { t:'9:15 AM', who:'m', v:'scam', name:'CEO gift card scam', place:'Work chat',
    ctx:`Chris is between meetings when a chat pops up using the CEO's name.`,
    screen: () => CHAT('Halvern Chat', H('f1',`<b>Rebecca Lowe (CEO)</b> <span class="ext">External</span> rebecca.lowe.ceo@gmail.com`), 'RL', [
      ['Rebecca Lowe', H('n1',`Hi Chris, are you at your desk?`)],
      ['Rebecca Lowe', `${H('f2',`I'm heading into a board meeting and can't take calls.`)} I need a quick favor.`],
      ['Rebecca Lowe', `Please buy ${H('f3',`6 x $200 store gift cards`)} for some client thank-yous. I'll reimburse you today.`],
      ['Rebecca Lowe', `${H('f4',`Keep this between us for now`)}, it's a surprise. ${H('f5',`Send me photos of the codes on the back`)}.`]]),
    f:[['f1','sender',`Personal Gmail, marked External`,`Your CEO would use a company account.`],
       ['f2','urgency',`Can't take calls`,`This blocks the one thing that would expose it: a phone call.`],
       ['f3','payment',`Gift cards`,`Gift cards are untraceable cash. No company thanks clients this way.`],
       ['f4','secrecy',`Keep it secret`,`Secrecy stops you from asking a coworker.`],
       ['f5','data',`Photos of the codes`,`The codes are the money. Once sent, it's gone.`]],
    do:`Verify through a channel you trust: call the person from the company directory. Then report it to IT.` },

  { t:'10:05 AM', who:'f', v:'safe', name:'Real sign-in code', place:'Phone · texts',
    ctx:`Lisa just tapped Sign in on the Coastline Bank app to pay a bill. A text arrives a few seconds later.`,
    screen: t => P(t, 'CB', H('f1',`72641`), 'Text message', [
      `Coastline Bank: ${H('f2',`Your sign-in code is 481 927.`)} ${H('f3',`It expires in 10 minutes.`)} Coastline will never call or text to ask for this code.`]),
    f:[['f1','ok',`Short code sender`,`Banks send automated texts from short codes. More importantly, it arrived right as you signed in.`],
       ['f2','ok',`A code you asked for`,`Type it into the app and nowhere else.`],
       ['f3','ok',`Short expiry`,`A security feature, and you started the process yourself.`]],
    do:`Real. If a code ever arrives when you didn't sign in, someone may have your password: change it.` },

  { t:'11:20 AM', who:'f', v:'scam', name:'Romance scam', place:'Phone · Messenger',
    ctx:`Lisa is divorced. "James" messaged her a month ago, and they talk every night.`,
    screen: () => CHAT('Messenger', H('f1',`<b>Dr. James Carter</b> · US Army surgeon · 0 mutual friends`), 'JC', [
      ['James', `${H('n1',`Good morning my queen.`)} Every day talking with you is a blessing.`],
      ['James', H('f2',`I'm deployed overseas and can't video call or use my bank card here.`)],
      ['James', `${H('f3',`I need $2,000 in gift cards for my leave papers so I can finally come see you.`)} ${H('f4',`Please don't tell your daughter, she won't understand us.`)}`]]),
    f:[['f1','sender',`Never met, no mutual friends`,`Profiles like this often use stolen photos of real soldiers or doctors.`],
       ['f2','sender',`Can't meet or video call`,`Military, oil rig or overseas doctor stories explain why they never show up.`],
       ['f3','payment',`Gift cards for "leave papers"`,`Real soldiers don't pay for leave.`],
       ['f4','secrecy',`Don't tell family`,`They isolate you from the people most likely to spot it.`]],
    do:`Stop sending money. Reverse-image-search their photos, talk to someone you trust, and report the profile.` },

  { t:'12:15 PM', who:'m', v:'safe', name:'Real order confirmation', place:'Phone · email',
    ctx:`Chris bought hiking boots from Trailway Outfitters, where he's shopped for years, ten minutes ago.`,
    screen: () => MAIL('Mail', {subj:'Order #TW-58210 confirmed', from:H('f1',`Trailway Outfitters &lt;orders@trailway.com&gt;`), to:'chris.morgan@mail.com', body:`Hi Chris,<br><br>${H('f2',`Thanks for your order: Ridgeline Hiking Boot, size 10, $189.99.`)}<br><br>${H('f3',`Paid with Visa ending 2210.`)} ${H('n1',`Arrives Nov 10–12.`)}<br><br>View your order by signing in at trailway.com.`}),
    f:[['f1','ok',`A store you know`,`From the retailer's own domain.`],
       ['f2','ok',`Matches what you bought`,`Same item, size and normal price.`],
       ['f3','ok',`Paid by credit card`,`Card payments can be disputed if something goes wrong.`]],
    do:`Real. Buying from known stores with a credit card is the safe pattern.` },

  { t:'1:30 PM', who:'f', v:'scam', name:'Fake delivery text', place:'Phone · texts',
    ctx:`Lisa is expecting that planter delivery, so another delivery text doesn't seem strange.`,
    screen: t => P(t, '#', H('f1',`+1 (213) 555-0187`), 'Text message', [
      `${H('n1',`ParcelPoint:`)} Your package is on hold due to an incomplete address. ${H('f2',`Update within 24 hrs to avoid return`)}: ${H('f3',`https://parcelpoint-redelivery.co/t/48211`,'url')} ${H('f4',`Redelivery fee: $1.99`)}`]),
    f:[['f1','sender',`A regular phone number`,`Compare with the real text earlier: carriers use short codes and your real tracking number.`],
       ['f2','urgency',`24-hour deadline`,`The deadline is there to rush you.`],
       ['f3','link',`Lookalike web address`,`Not the carrier's site. Anyone can register a name like this.`],
       ['f4','payment',`A tiny fee`,`They want your full card number, not $1.99.`]],
    do:`Don't tap. Check tracking in the carrier app or the store you ordered from.` },

  { t:'2:10 PM', who:'m', v:'safe', name:'Real IT notice', place:'Work laptop · Outlook',
    ctx:`An email from IT lands in Chris's inbox.`,
    screen: () => MAIL('Inbox · chris.morgan@halvern.com', {subj:'Planned maintenance Saturday night', from:H('f1',`Halvern IT &lt;it@halvern.com&gt;`), to:'All staff', body:`Hi everyone,<br><br>${H('f2',`The VPN will be unavailable Saturday from 10 PM to 2 AM for planned maintenance.`)}<br><br>${H('f3',`No action needed.`)} ${H('n1',`Questions: ext. 4400 or the IT portal.`)}<br><br>Halvern IT`}),
    f:[['f1','ok',`From inside the company`,`halvern.com and no External banner.`],
       ['f2','ok',`Information only`,`It tells you something. It doesn't ask for anything.`],
       ['f3','ok',`No action needed`,`No link, no password, no deadline.`]],
    do:`Real. Compare it with this morning's fake: no banner, right domain, nothing to click.` },

  { t:'3:40 PM', who:'f', v:'scam', name:'Bank impersonation', place:'Phone · texts',
    ctx:`Lisa's phone buzzes during a meeting.`,
    screen: t => P(t, '#', H('n1',`+1 (305) 555-0128`), 'Text message', [
      `Coastline Bank: ${H('f2',`Suspicious sign-in on your account from Lagos, Nigeria.`)} If this was NOT you, ${H('f1',`call our Fraud Team now at 1-877-555-0119`)}.`,
      H('f3',`A specialist will text you a verification code. Read it back to them to secure your account.`)]),
    f:[['f1','contact',`A number given in the text`,`Call the number on the back of your card instead.`],
       ['f2','urgency',`Scary, specific alert`,`A foreign sign-in is meant to make you call without thinking.`],
       ['f3','data',`Read back a code`,`That code signs someone into your account. Your bank will never ask for it.`]],
    do:`Call the number on your card or open the banking app yourself. A sign-in code is for you to type, never to say to anyone.` },

  { t:'4:25 PM', who:'m', v:'safe', name:'Real manager request', place:'Work chat',
    ctx:`Chris's manager, Dan, messages him before the afternoon meeting.`,
    screen: () => CHAT('Halvern Chat', H('f1',`<b>Dan Ruiz</b> · Your manager · Halvern Logistics`), 'DR', [
      ['Dan Ruiz', H('f2',`Hey Chris, can you drop the Q3 shipping report in the team folder before the 4:45?`)],
      ['Dan Ruiz', H('f3',`If it's not ready, just tell me in the meeting, no stress`)]]),
    f:[['f1','ok',`An internal account`,`Company account, no External tag.`],
       ['f2','ok',`A normal work request`,`A report in the usual folder. No money, codes or secrecy.`],
       ['f3','ok',`No pressure`,`He's fine with "not yet".`]],
    do:`Real. Real requests from bosses sound like normal work.` },

  { t:'6:30 PM', who:'m', v:'scam', name:'Fake online store', place:'Phone · browser',
    ctx:`A sponsored post shows boots like the ones Chris just bought, at a huge discount.`,
    screen: () => WEB(H('f1',`https://trailway-outlet-sale.shop/boots`,'url'), `<div class="shop-brand">Trailway <span>Official Clearance</span></div>
      <div class="product"><div class="boot">${BOOT}</div><div class="stack"><h3>Ridgeline Hiking Boot</h3>
      <div>${H('f2',`<span class="price">$34.99 <s>$189.99</s></span> 82% OFF`)}</div><div>${H('n1',`★★★★★ 4.9 (3,212 reviews)`)}</div>
      <div class="timer">${H('f3',`Sale ends in 09:41 · Only 2 left`)}</div><div>${H('f4',`We accept Zelle, Cash App and gift cards`)}</div></div></div>`),
    f:[['f1','link',`Odd web address`,`The real store is trailway.com. "outlet-sale.shop" is a throwaway copy.`],
       ['f2','toogood',`82% off`,`The same boots for a fifth of the price.`],
       ['f3','urgency',`Countdown and "only 2 left"`,`Fake scarcity stops you researching.`],
       ['f4','payment',`No credit cards`,`Card payments can be reversed. These can't.`]],
    do:`Type the store's real address yourself, and pay by credit card.` },

  { t:'8:45 PM', who:'f', v:'safe', name:'Real old friend', place:'Phone · Messenger',
    ctx:`Lisa gets a message from someone she went to high school with.`,
    screen: () => CHAT('Messenger', H('f1',`<b>Karen Hollis</b> · Westview High · 23 mutual friends`), 'KH', [
      ['Karen', H('f2',`Is this Lisa from Mr. Dunn's chemistry class? It's Karen (Brooks back then)!`)],
      ['Karen', H('f3',`We're planning the 35th reunion. There's a group if you want to join, no pressure`)]]),
    f:[['f1','ok',`Lots of mutual friends`,`23 people you know are connected to her.`],
       ['f2','ok',`Real shared details`,`A teacher and maiden name only a classmate would know.`],
       ['f3','ok',`Asks for nothing`,`No money, no links, no secrecy.`]],
    do:`Looks real. If unsure, ask a mutual friend before sharing personal details.` },
  ]};

GROUPS['seniors'] = {
  label:'Seniors', ages:'65+', color:'--c-seniors',
  labels:['Scam or risky', 'Looks real'],
  topics:['Grandparent calls','Medicare callers','Romance','Tech support','Prize & utility scams'],
  headline:'Phone calls, emails and pop-ups. Which ones can you trust?',
  intro:'Frank loves his grandkids and his old computer. Margaret is widowed and active at church. Scammers call, email and message seniors more than anyone, often by phone.',
  people:{ f:{name:'Margaret', age:73, blurb:'Widowed, church group, shops at Hillside Market'}, m:{name:'Frank', age:78, blurb:'Four grandchildren, pays bills by autopay, uses a desktop computer'} },
  scenes:[
  { t:'8:00 AM', who:'m', v:'scam', name:'Grandparent scam', place:'Home phone · call',
    ctx:`Frank has four grandchildren. The voice on the line is crying and hard to hear.`,
    screen: t => CALL(t, H('f1',`Unknown caller · (702) 555-0139`), 'Incoming call', [
      ['Caller', `${H('n1',`Grandpa? It's me...`)} ${H('f2',`I'm in jail, I was in a car accident.`)}`],
      ['Caller', H('f3',`Please don't tell Mom, she'll be so mad.`)],
      ['Caller', H('f4',`My lawyer needs $5,000 cash for bail. A courier will come pick it up today.`)]]),
    f:[['f1','sender',`An unknown number`,`Your grandchild would usually call from their own phone.`],
       ['f2','urgency',`An emergency story`,`Panic makes it hard to think. Voices can even be faked with AI now.`],
       ['f3','secrecy',`Don't tell Mom`,`Secrecy stops you calling the parent who'd know it's fake.`],
       ['f4','payment',`Cash by courier`,`No court or lawyer sends someone to your door for cash.`]],
    do:`Hang up and call your grandchild or their parent at a number you already have. Agree on a family code word ahead of time.` },

  { t:'8:45 AM', who:'f', v:'safe', name:'Real pharmacy text', place:'Phone · texts',
    ctx:`Margaret signed up for pharmacy texts last year. She called in a refill yesterday.`,
    screen: t => P(t, 'CD', H('f1',`Corner Drug · 38114`), 'Text message', [
      `${H('f2',`Corner Drug: Your prescription is ready for pickup at our Elm St store.`)} ${H('f3',`Reply STOP to opt out.`)}`]),
    f:[['f1','ok',`A service you signed up for`,`The pharmacy you use, from its short code.`],
       ['f2','ok',`Matches what you did`,`You called in the refill yesterday.`],
       ['f3','ok',`Asks for nothing`,`No link, no number to call, no personal details.`]],
    do:`Real. Pick it up at the counter as usual.` },

  { t:'9:30 AM', who:'f', v:'scam', name:'Romance scam', place:'Tablet · Messenger',
    ctx:`Margaret is widowed. Richard messaged her out of the blue three weeks ago.`,
    screen: () => CHAT('Messenger', H('f1',`<b>Richard Hale</b> · Engineer · 0 mutual friends`), 'RH', [
      ['Richard', `${H('f2',`God brought us together, Margaret.`)} I have never felt this way.`],
      ['Richard', H('f3',`I work on an offshore oil rig, so I can't video call.`)],
      ['Richard', `${H('f4',`I need $800 in gift cards to pay for my satellite phone so we can keep talking`)} ❤️`]]),
    f:[['f1','sender',`A stranger, no mutual friends`,`He found you, not the other way round.`],
       ['f2','toogood',`Big feelings, fast`,`Love declared within weeks, before ever meeting.`],
       ['f3','sender',`Can't video call`,`The oil rig story explains why he never shows his face.`],
       ['f4','payment',`Gift cards`,`Gift cards are how scammers take money they can't be traced to.`]],
    do:`Never send money to someone you haven't met in person. Talk it over with family or a friend, and report the profile.` },

  { t:'10:15 AM', who:'m', v:'safe', name:'Real computer update', place:'Desktop computer',
    ctx:`Frank turns on his computer. A message appears from the computer's own Settings.`,
    screen: () => APP('System Settings', `<div class="kidcard"><div class="big-emoji">⟳</div><h3>${H('f1',`Updates are ready`)}</h3>
      <p>${H('f2',`Your computer will restart to finish installing security updates.`)}</p><p>${H('f3',`Restart now, or schedule it for tonight.`)}</p><p>${H('n1',`Schedule`,'btnlink')}</p></div>`),
    f:[['f1','ok',`From the computer itself`,`It's in System Settings, not a website.`],
       ['f2','ok',`No phone number`,`Real updates never ask you to call anyone.`],
       ['f3','ok',`Your choice of timing`,`No alarms, no countdown.`]],
    do:`Real. Let updates install. They keep your computer safe.` },

  { t:'11:00 AM', who:'f', v:'scam', name:'Fake sweepstakes win', place:'Tablet · email',
    ctx:`Margaret doesn't remember entering any contest.`,
    screen: () => MAIL('Mail', {subj:'CONGRATULATIONS MARGARET!!! You WON', from:H('f1',`Mega Prize Sweepstakes &lt;claims@megaprize-winners.co&gt;`), to:'margaret.w@mail.com', body:`${H('f2',`You have won $2,500,000 and a new luxury car!`)}<br><br>${H('f3',`To release your prize, pay the $450 tax and processing fee with gift cards.`)}<br><br>${H('f4',`Respond within 72 hours or your prize goes to the next winner.`)}<br><br>${H('n1',`Claims Department`)}`}),
    f:[['f1','sender',`An unknown sweepstakes`,`A contest you never entered, on an odd domain.`],
       ['f2','toogood',`Millions and a car`,`You can't win a contest you didn't enter.`],
       ['f3','payment',`Pay to collect`,`Real prizes never charge fees, and taxes never go to the sweepstakes company.`],
       ['f4','urgency',`72 hours`,`Rushing you past asking family.`]],
    do:`Delete it. Never pay to receive a prize.` },

  { t:'12:30 PM', who:'m', v:'safe', name:'Real utility email', place:'Desktop · email',
    ctx:`Frank has paid Riverbend Electric by autopay for years. His bills run $80–90.`,
    screen: () => MAIL('Mail', {subj:'Your autopay is scheduled', from:H('f1',`Riverbend Electric &lt;billing@riverbendelectric.com&gt;`), to:'frank.d@mail.com', body:`Hello Frank,<br><br>${H('f2',`Your autopay of $84.12 is scheduled for November 20.`)}<br><br>${H('f3',`No action is needed.`)} ${H('n1',`Account ending 5520`)}`}),
    f:[['f1','ok',`Your real utility`,`The company you pay, on its own domain.`],
       ['f2','ok',`A normal amount`,`In your usual range, on your usual schedule.`],
       ['f3','ok',`Nothing to do`,`No threats, no calls, no new payment method.`]],
    do:`Real. Remember this when someone calls claiming your power is about to be cut off.` },

  { t:'1:45 PM', who:'f', v:'scam', name:'Medicare impersonation call', place:'Home phone · call',
    ctx:`The caller sounds friendly and professional.`,
    screen: t => CALL(t, H('f1',`(800) 555-0166 · "Senior Benefits"`), 'Incoming call', [
      ['Caller', `Hello Margaret, ${H('f2',`this is your Medicare benefits office.`)}`],
      ['Caller', `${H('f3',`You qualify for a new plastic card with a chip.`)} ${H('f4',`I just need to verify your Medicare number and your bank account.`)}`],
      ['Caller', H('f5',`This offer ends today.`)]]),
    f:[['f1','sender',`An unexpected call`,`Medicare doesn't call you out of the blue to verify information.`],
       ['f2','sender',`Says they're Medicare`,`Caller ID and names are easy to fake.`],
       ['f3','toogood',`A new chip card`,`There is no new chip card. It's a common cover story.`],
       ['f4','data',`Your Medicare number and bank`,`With these they can bill fake claims and empty accounts.`],
       ['f5','urgency',`Ends today`,`Real benefits don't expire during a phone call.`]],
    do:`Hang up. If you have questions, call the number on the back of your own card. Never give your Medicare number to a caller.` },

  { t:'2:30 PM', who:'m', v:'safe', name:'Real call from grandson', place:'Cell phone · call',
    ctx:`Frank's phone shows a name he knows.`,
    screen: t => CALL(t, H('f1',`Tyler (grandson) · saved contact`), 'Incoming call', [
      ['Tyler', H('f2',`Hi Grandpa! I'm coming over Sunday for lunch.`)],
      ['Tyler', H('f3',`Need anything from the store on my way?`)],
      ['You', H('n1',`Just milk, thanks kiddo.`)]]),
    f:[['f1','ok',`A saved contact`,`His real number, saved in your phone.`],
       ['f2','ok',`Normal plans`,`Nothing urgent or secret.`],
       ['f3','ok',`Asks nothing of you`,`Caller ID can be faked, but this call asks for nothing, so there's nothing to lose.`]],
    do:`Real. Compare it with this morning's call: no emergency, no secrecy, no money.` },

  { t:'3:15 PM', who:'m', v:'scam', name:'Tech support pop-up', place:'Desktop · browser',
    ctx:`Frank clicks a news link. The screen turns red and an alarm starts beeping.`,
    screen: () => WEB(H('f1',`http://secure-alert-pc-check.xyz/warn`,'url'), `<div class="alarm"><div class="shield">⚠</div>
      <h3>${H('f2',`YOUR COMPUTER HAS BEEN BLOCKED`)}</h3><div>${H('n1',`Error #0x268d3`)}: Trojan spyware detected. Your banking details are at risk.</div>
      <div>${H('f3',`Do not restart or close this window.`)}</div><div class="call">${H('f4',`Call Security Support: 1-888-555-0143`)}</div></div>`),
    f:[['f1','link',`A random website`,`Real warnings come from your computer's settings, like the update this morning, not a website.`],
       ['f2','urgency',`An all-caps alarm`,`Sirens and scary words are designed to make you panic.`],
       ['f3','urgency',`Don't close this window`,`Closing it is exactly what you should do.`],
       ['f4','contact',`A number to call`,`Whoever answers will ask to control your computer and charge for fake repairs.`]],
    do:`Close the browser. If it won't close, turn the computer off. Never call a number on a pop-up, and ask family if you're worried.` },

  { t:'4:30 PM', who:'f', v:'safe', name:'Real church friend', place:'Tablet · Messenger',
    ctx:`A message from Margaret's friend at church.`,
    screen: () => CHAT('Messenger', H('f1',`<b>Ruth Abbott</b> · St. Mark's Women's Group · 41 mutual friends`), 'RA', [
      ['Ruth', H('f2',`Potluck after service Sunday!`)], ['Ruth', H('f3',`Can you bring your famous lemon bars? 🍋`)]]),
    f:[['f1','ok',`A friend you know`,`Someone you see every week, with dozens of shared friends.`],
       ['f2','ok',`A real event`,`Matches what's happening at church.`],
       ['f3','ok',`Asks for nothing risky`,`Just lemon bars.`]],
    do:`Real. Enjoy the potluck.` },

  { t:'6:00 PM', who:'m', v:'scam', name:'Utility shut-off scam', place:'Home phone · call',
    ctx:`Frank pays Riverbend Electric by autopay and got a confirmation email at lunchtime.`,
    screen: t => CALL(t, H('f1',`(888) 555-0181 · "Riverbend Electric"`), 'Incoming call', [
      ['Caller', H('f2',`Your power will be shut off in 45 minutes for an unpaid balance.`)],
      ['Caller', H('f3',`Pay $620 at the Bitcoin ATM at the gas station near you.`)],
      ['Caller', H('f4',`Stay on the line with me while you drive there.`)]]),
    f:[['f1','sender',`Caller ID can be faked`,`The name on the screen proves nothing.`],
       ['f2','urgency',`45 minutes`,`Utilities send written notices weeks before any shut-off.`],
       ['f3','payment',`A Bitcoin ATM`,`No utility takes payment at a crypto machine.`],
       ['f4','secrecy',`Stay on the line`,`Keeping you on the phone stops you checking with anyone.`]],
    do:`Hang up and call the number on your bill. You just got an autopay email, so you know your account is fine.` },

  { t:'7:30 PM', who:'f', v:'safe', name:'Real store rewards', place:'Tablet · email',
    ctx:`Margaret shops at Hillside Market every week and uses her rewards number.`,
    screen: () => MAIL('Mail', {subj:'You have $10 in rewards', from:H('f1',`Hillside Market Rewards &lt;rewards@hillsidemarket.com&gt;`), to:'margaret.w@mail.com', body:`Hi Margaret,<br><br>${H('f2',`You've earned $10 off your next shopping trip.`)}<br><br>${H('f3',`Just give your phone number at checkout. Nothing to pay or click.`)}<br><br>${H('n1',`Expires December 31`)}`}),
    f:[['f1','ok',`A store you use`,`From the store's own domain.`],
       ['f2','ok',`A small, believable reward`,`$10 off, not millions.`],
       ['f3','ok',`Nothing to pay`,`Compare with the sweepstakes: real rewards never cost money.`]],
    do:`Real. Enjoy the discount.` },
  ]};

GROUPS['thirties'] = {
  label:'Adults in their 30s', ages:'30–39', color:'--c-thirties',
  labels:['Scam or risky', 'Looks real'],
  topics:['Home wire fraud','Daycare billing','Toll texts','Code takeovers','Sextortion emails'],
  headline:'A big week: a house closing, daycare bills and a side business.',
  intro:'Nicole juggles a toddler, daycare bills and a daily commute. David is buying his first house and runs a weekend business. Scammers go after the big payments and busy schedules of your 30s.',
  people:{ f:{name:'Nicole', age:34, blurb:'Parent of a 3-year-old, commutes on toll roads'}, m:{name:'David', age:37, blurb:'Closing on his first house, runs Ridgeway Lawn Care on weekends'} },
  scenes:[
  { t:'6:40 AM', who:'m', v:'scam', name:'Home closing wire fraud', place:'Phone · email',
    ctx:`David and his wife close on their first house Friday. Their title company is Keystone Title, and its contact details are on the purchase contract.`,
    screen: () => MAIL('Mail', {subj:'URGENT: Updated wiring instructions for Friday closing', from:H('f1',`Keystone Title Closing Team &lt;closing@keystone-title-docs.com&gt;`), to:'david.r@mail.com', body:`Hi David,<br><br>${H('f2',`Due to an audit, our bank details have changed. Please use the new account below for your $48,500 down payment.`)}<br><br>${H('f3',`Wire it today to avoid delaying your closing.`)}<br><br>${H('f4',`Please don't call the office, we're fully booked with closings. Reply here with any questions.`)}<br><br>${H('n1',`Melissa Grant, Closing Coordinator`)}`}),
    f:[['f1','sender',`Lookalike domain`,`"keystone-title-docs.com" isn't the domain on your contract.`],
       ['f2','payment',`New bank details by email`,`Title companies almost never change wiring instructions, and never by email alone.`],
       ['f3','urgency',`Wire it today`,`Pressure to move money before you check.`],
       ['f4','secrecy',`Don't call us`,`Blocking a phone call blocks the one check that would stop this.`]],
    do:`Call the title company at the number on your contract, not in the email, before wiring anything. Home-closing wire fraud is one of the costliest scams, and the money is rarely recovered.` },

  { t:'7:25 AM', who:'f', v:'safe', name:'Real daycare update', place:'Phone · Little Sprouts app',
    ctx:`Nicole's 3-year-old goes to Little Sprouts Daycare, which uses its own parent app for billing and news.`,
    screen: () => APP('Little Sprouts · Parent app', `<div class="req"><div class="avatar">LS</div><div><b>${H('f1',`Little Sprouts Daycare`)}</b> <span class="ext ok">Your center</span>
      <div>${H('f2',`Picture day is Thursday! Wear something bright 📸`)}</div><div>${H('f3',`November tuition ($1,240) is ready in Billing. Autopay runs on the 15th as usual.`)}</div><div class="meta">${H('n1',`Ms. Rivera · Director`)}</div></div></div>`),
    f:[['f1','ok',`Inside the daycare's own app`,`The app you already use, not an email from a new address.`],
       ['f2','ok',`Normal news`,`Nothing urgent or unusual.`],
       ['f3','ok',`Same amount, same autopay`,`No new way to pay.`]],
    do:`Real. Notices inside the app you already use, with nothing new to pay or click, are the safe kind.` },

  { t:'8:50 AM', who:'m', v:'scam', name:'Fake business listing invoice', place:'Laptop · email',
    ctx:`David runs a weekend landscaping business, Ridgeway Lawn Care, and has a free map listing for it.`,
    screen: () => MAIL('Mail', {subj:'FINAL NOTICE: Your business listing will be removed', from:H('f1',`Mapster Business Verification &lt;verify@mapster-listings-support.net&gt;`), to:'ridgewaylawn@mail.com', body:`${H('f2',`Your Ridgeway Lawn Care listing will be removed from maps within 24 hours.`)}<br><br>${H('f3',`Pay the $299 annual verification fee to keep it.`)}<br><br>${H('f4',`Pay now`,'btnlink')}<br><br>${H('n1',`Mapster Partner Team`)}`}),
    f:[['f1','sender',`Not the listing company`,`A "support" domain, not the company that runs the listing.`],
       ['f2','urgency',`Removed in 24 hours`,`A deadline to rush a small-business owner.`],
       ['f3','payment',`A fee for something free`,`Map listings are free. Small businesses get fake invoices for things they never bought.`],
       ['f4','link',`A payment link`,`Pay buttons in surprise emails lead to fake checkout pages.`]],
    do:`Don't pay. Sign in to your listing account yourself to check its status.` },

  { t:'10:30 AM', who:'f', v:'safe', name:'Real toll statement', place:'Laptop · email',
    ctx:`Nicole has a StateRoad Pass toll account on autopay for her commute.`,
    screen: () => MAIL('Mail', {subj:'Your November statement is ready', from:H('f1',`StateRoad Pass &lt;statements@stateroadpass.gov&gt;`), to:'nicole.p@mail.com', body:`Hi Nicole,<br><br>${H('f2',`Your statement for account ending 3318 is ready. Tolls this month: $42.50, paid by autopay.`)}<br><br>${H('f3',`Sign in at stateroadpass.gov to view it.`)}<br><br>${H('n1',`StateRoad Pass Customer Service`)}`}),
    f:[['f1','ok',`Your toll account`,`From the official .gov address of the account you have.`],
       ['f2','ok',`Already paid`,`It confirms autopay. It doesn't ask for money.`],
       ['f3','ok',`Sign in yourself`,`No link to a payment page.`]],
    do:`Real. Remember this one when a toll text shows up later.` },

  { t:'11:45 AM', who:'f', v:'scam', name:'Code takeover from a friend', place:'Phone · chat app',
    ctx:`A message from Kelly, a mom from Nicole's daycare group chat.`,
    screen: () => CHAT('ChatApp', H('f1',`<b>Kelly M.</b> · Daycare moms`), 'KM', [
      ['Kelly M.', H('n1',`Hiii! Quick favor 🙏`)],
      ['Kelly M.', H('f2',`My daughter is in a photo contest, can you vote for her?`)],
      ['Kelly M.', H('f3',`You'll get a 6-digit code by text, just send it to me so I can register your vote`)],
      ['Kelly M.', H('f4',`Hurry, voting closes in an hour!`)]]),
    f:[['f1','sender',`Kelly's account, not Kelly`,`Her account was probably hijacked. Scammers message everyone in her contacts.`],
       ['f2','sender',`An out-of-the-blue favor`,`An odd request from a friend is worth a quick call.`],
       ['f3','data',`Send them the code`,`That code signs someone into YOUR chat account. Then they do the same to all your contacts.`],
       ['f4','urgency',`Closes in an hour`,`Rushing you past calling her.`]],
    do:`Never send anyone a code you got by text. Call Kelly on her number to tell her the account was taken over.` },

  { t:'12:40 PM', who:'m', v:'safe', name:'Real breach alert', place:'Phone · KeyVault app',
    ctx:`David set up a password manager, KeyVault, last year.`,
    screen: () => APP('KeyVault', `<div class="kidcard"><div class="big-emoji">🔑</div><h3>${H('f1',`KeyVault security check`)}</h3>
      <p>${H('f2',`Your password for an old shopping site appeared in a data breach.`)}</p><p>${H('f3',`Change it in that site's settings. We can create a new one for you.`)}</p><p>${H('n1',`Fix it`,'btnlink')}</p></div>`),
    f:[['f1','ok',`Inside the app you use`,`A check in your own password manager, not an email from a stranger.`],
       ['f2','ok',`A calm, specific warning`,`No threats and no deadline.`],
       ['f3','ok',`Asks you to change a password`,`Not to pay or to share anything.`]],
    do:`Real. Change that password, and anywhere else you reused it.` },

  { t:'2:15 PM', who:'f', v:'scam', name:'Fake daycare billing', place:'Phone · email',
    ctx:`Another message about daycare tuition reaches Nicole.`,
    screen: () => MAIL('Mail', {subj:'Little Sprouts: billing system issue', from:H('f1',`Little Sprouts Billing &lt;littlesprouts.billing@gmail.com&gt;`), to:'nicole.p@mail.com', body:`Dear Parent,<br><br>${H('f2',`Our billing system is down, so autopay will not run this month.`)}<br><br>${H('f3',`Please send November tuition of $1,240 by Zelle to the account below.`)}<br><br>${H('f4',`Payment is due by 5 PM today to keep your child's spot.`)}<br><br>${H('n1',`Little Sprouts Office`)}`}),
    f:[['f1','sender',`A Gmail address`,`The real center contacts you in its own app.`],
       ['f2','sender',`A story about "the system"`,`This morning the real app said autopay runs as usual.`],
       ['f3','payment',`Zelle instead of autopay`,`A new way to pay is the scam.`],
       ['f4','urgency',`Your child's spot`,`A threat aimed at what you care about most.`]],
    do:`Check in the daycare's app or ask at pickup. Never change how you pay because of an email.` },

  { t:'3:30 PM', who:'m', v:'safe', name:'Real title company email', place:'Phone · email',
    ctx:`Another email about Friday's closing.`,
    screen: () => MAIL('Mail', {subj:'Closing confirmed: Friday 10 AM', from:H('f1',`Keystone Title &lt;closings@keystonetitle.com&gt;`), to:'david.r@mail.com', body:`Hi David,<br><br>${H('f2',`Your closing is confirmed for Friday at 10 AM at our Oak St office.`)}<br><br>${H('f3',`Reminder: we will never change wiring instructions by email. Before you wire, call us at the number on your purchase contract.`)}<br><br>${H('n1',`Keystone Title`)}`}),
    f:[['f1','ok',`The domain on your contract`,`keystonetitle.com matches your paperwork.`],
       ['f2','ok',`Matches your plans`,`Same date, time and office.`],
       ['f3','ok',`Tells you to verify by phone`,`Real title companies warn you about wire fraud.`]],
    do:`Real. Still call the number on your contract before you wire. That's exactly what they ask.` },

  { t:'4:50 PM', who:'f', v:'scam', name:'Toll text scam', place:'Phone · texts',
    ctx:`Nicole drives toll roads every day.`,
    screen: t => P(t, '#', H('f1',`+63 917 555 0142`), 'Text message', [
      `${H('f2',`StateRoad Pass: You have an unpaid toll of $6.99.`)} ${H('f3',`Pay now to avoid a $50 late fee and license suspension`)}: ${H('f4',`https://stateroad-pass-tolls.top/pay`,'url')}`]),
    f:[['f1','sender',`An overseas number`,`A toll agency wouldn't text from a foreign number.`],
       ['f2','payment',`A tiny unpaid toll`,`Small amounts get your card number.`],
       ['f3','urgency',`Late fee and license threat`,`Scary consequences to make you tap.`],
       ['f4','link',`Not the .gov site`,`"stateroad-pass-tolls.top" isn't stateroadpass.gov.`]],
    do:`Delete it. Check your account by typing the official website yourself. You're on autopay anyway.` },

  { t:'6:10 PM', who:'m', v:'safe', name:'Real business payout', place:'Phone · SwiftPay app',
    ctx:`David invoices lawn customers through his payment app, SwiftPay Business.`,
    screen: t => P(t, 'SP', H('f1',`SwiftPay Business`), 'App notification', [
      `${H('f2',`Payout of $860.00 sent to your bank account ending 9024.`)} ${H('f3',`View details in the SwiftPay app.`)}`, H('n1',`From 4 invoices this week`)]),
    f:[['f1','ok',`The app you use`,`A notification from your own business app.`],
       ['f2','ok',`Money coming to you`,`It matches this week's invoices.`],
       ['f3','ok',`No link, no request`,`It tells you to open the app.`]],
    do:`Real. Compare with this morning's listing "invoice": real business apps don't demand surprise fees.` },

  { t:'8:00 PM', who:'m', v:'scam', name:'Sextortion email', place:'Laptop · email',
    ctx:`An alarming email lands in David's personal inbox. The password in it is one he really used years ago.`,
    screen: () => MAIL('Mail', {subj:'I know your password', from:H('f1',`Unknown &lt;x8821@mail-relay-anon.com&gt;`), to:'david.r@mail.com', body:`${H('f2',`I know your password is hunter-ridge77.`)} ${H('f3',`I installed software on your device and recorded you through your webcam.`)}<br><br>${H('f4',`Send $1,500 in Bitcoin within 48 hours or I will send the video to all your contacts.`)}<br><br>${H('f5',`Don't tell anyone or I'll know.`)}`}),
    f:[['f1','sender',`An anonymous sender`,`No name, a throwaway domain.`],
       ['f2','data',`A real old password`,`It came from an old data breach, like the one KeyVault warned about. It proves nothing about your device.`],
       ['f3','urgency',`A scary claim with no proof`,`There is no video. The same email goes to millions of people.`],
       ['f4','payment',`Bitcoin within 48 hours`,`Untraceable payment plus a deadline.`],
       ['f5','secrecy',`Don't tell anyone`,`Shame keeps people quiet. Talking to someone breaks the spell.`]],
    do:`Don't reply or pay. Change that old password anywhere you still use it, turn on two-step verification, and delete the email.` },

  { t:'9:40 PM', who:'f', v:'safe', name:'Real friend message', place:'Phone · chat app',
    ctx:`Kelly called Nicole this afternoon to say her account had been hacked. Now she posts in the daycare group chat.`,
    screen: () => CHAT('ChatApp · Daycare moms', H('f1',`<b>Kelly M.</b> · Daycare moms group`), 'KM', [
      ['Kelly M.', H('f2',`So sorry everyone, my account got hacked earlier! Don't send anyone codes 🙈`)],
      ['Kelly M.', H('f3',`On a happier note: Ava's 4th birthday is Saturday at Maple Park, 2 PM. RSVP here!`)]]),
    f:[['f1','ok',`Confirmed by phone`,`Kelly called earlier, so you know she has her account back.`],
       ['f2','ok',`She warns instead of asking`,`Nothing to send or click.`],
       ['f3','ok',`A normal invitation`,`An RSVP in the chat, nothing risky.`]],
    do:`Real. When in doubt, a quick call to your friend settles it, just like Nicole did.` },
  ]};


/* ---------- Engine ---------- */
const ORDER = ['little-kids','teens','young-adults','thirties','adults','seniors'];
const app = document.getElementById('app');
let state = { g:null, i:-1, phase:'spot', results:[], run:null };
let playerEmail = '';
const hexDec = h => { if(!/^([0-9a-f]{2})+$/.test(h)) return null; try{ return new TextDecoder('utf-8',{fatal:true}).decode(new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)))); }catch(err){ return null; } };
// Older personal links (#p-...) still open the right age group
function linkGroup(h){ const g = (hexDec(h)||'').split('|')[4]; return GROUPS[g] ? g : ''; }

const fl = s => s.f.map(([id,cat,label,why])=>({id,cat,label,why,ok:cat==='ok'}));
const cats = g => g.kid ? KID_CATS : CATS;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip = s => String(s).replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const fmtDate = ts => new Date(ts).toLocaleString(undefined, {month:'short', day:'numeric', year:'numeric', hour:'numeric', minute:'2-digit'});
function score(){ return state.results.reduce((s,r)=>s+(r?r.points:0),0); }

function chrome(){
  const g = GROUPS[state.g];
  document.getElementById('phish-head').hidden = !!g;
  document.getElementById('phish-bar').hidden = !g;
  document.querySelectorAll('.joke-line, #phish-business').forEach(el => { el.hidden = !!g; }); // no jokes in the middle of a scam
  const wrap = document.getElementById('game');
  wrap.className = g && g.kid ? 'g-kids' : '';
  if(g) wrap.style.setProperty('--accent', `var(${g.color})`); else wrap.style.removeProperty('--accent');
  document.getElementById('backLink').hidden = !g;
  const pill = document.getElementById('scorePill'); pill.hidden = !g || state.i<0; pill.textContent = `Score ${score()}`;
  const tl = document.getElementById('timeline');
  tl.hidden = !g || state.i<0;
  if(g){
    tl.innerHTML = g.scenes.map((s,k)=>{ const r=state.results[k]; return `<span class="tchip ${k===state.i?'now':r?(r.correct?'right':'wrong'):''}">${s.t}</span>`; }).join('');
    const now = tl.querySelector('.now'); if(now) now.scrollIntoView({block:'nearest', inline:'center'});
  }
}

function renderLanding(){
  document.title = 'How Good Are You at Catching a Phish? | DadCyberTips';
  app.innerHTML = `<h2>Pick a day</h2>
    <div class="levels">${ORDER.map(k=>{ const g=GROUPS[k]; return `<a class="level" href="#${k}" style="--gc:var(${g.color})">
      <span class="ages">${g.ages}</span><span class="what"><b>${g.label}</b>${g.topics.join(', ')}</span><span class="go">Play as ${g.people.f.name} and ${g.people.m.name}</span></a>`; }).join('')}</div>
    <p class="hint">Parents and teachers: play alongside kids and talk through each answer. For children under 6, read the Kids day aloud. The Teens day covers sextortion, so read the note there first. Every company, app and person is made up for practice. Your answers stay in your browser.${FORMS_URL ? ' If you ask for your results by email, only your score is sent.' : ''}</p>`;
}

// Results are only emailed to adults, so the site never collects a child's address
const isMinor = g => g.kid || g===GROUPS.teens;
const canEmail = g => FORMS_URL && !isMinor(g);

const BOOKS = {
  'ai-scam-playbook': ['The AI Scam Playbook', 'https://payhip.com/b/4GiRH', 'How AI is being used in new scams, and how to protect your family.'],
  'taking-back-control': ['Taking Back Control', 'https://payhip.com/b/zjgfh', 'Practical steps you can take today to reclaim your digital privacy.'],
  'privacy-smart-kids': ['Raising Privacy-Smart Kids', 'https://payhip.com/b/G3m0Z', 'For parents: teach digital privacy and online safety to children of all ages.'],
};
const pickBook = (g, run) => isMinor(g) ? 'privacy-smart-kids' : run.blindKey==='data' ? 'taking-back-control' : 'ai-scam-playbook';

// Only plain facts are sent. The wording and links of the email live in the Cloudflare Worker,
// so nobody can misuse this address to send their own messages.
async function emailResults(run){
  const note = t => { const el = document.getElementById('emailStatus'); if(el) el.textContent = t; };
  note('Sending your results...');
  const ok = await send('results', { email: playerEmail, group: run.group, score: run.score, max: run.max,
    right_calls: run.correct, scams_caught: run.scamsCaught, real_trusted: run.realTrusted, flags_found: run.found, flags_total: run.total,
    blind_spot: run.blindKey, book: run.book });
  run.emailNote = ok ? `Your results are on the way to ${playerEmail}. If you don't see them soon, check your spam folder.` : "Your results couldn't be emailed. Download the report below instead.";
  note(run.emailNote);
}

function renderIntro(g){
  document.title = `A Day Online · ${g.label}`;
  app.innerHTML = `<section class="intro">
    <div><div class="scamname">${g.label} · ages ${g.ages}</div>
      <h2>${g.headline}</h2>
      <p class="lede">${g.intro}</p>
      <ol class="howto"><li>${g.kid?'Tap anything that looks tricky.':'Tap anything on the screen that looks off.'}</li><li>${g.kid?'Decide: tricky or OK?':'Decide: scam or safe?'}</li><li>${g.kid?'See what to watch for, and what to do.':'See every red flag, what you missed, and what to do instead.'}</li></ol>
      ${g.parents?`<div class="parents">${g.parents}</div>`:''}
      ${canEmail(g)?`<label for="playerEmail">Email address for your results (optional)</label>
      <input type="email" id="playerEmail" autocomplete="email" aria-describedby="emailNote" value="${esc(playerEmail)}">
      <p class="hint" id="emailNote">I'll send your results and one book suggestion. That's it, unless you sign up for tips.</p>
      <p class="msg" id="emailMsg" aria-live="polite"></p>`:''}
      <button class="btn btn-primary" data-act="start">Start at ${g.scenes[0].t}</button></div>
    <div class="card personas">${['f','m'].map(k=>{ const p=g.people[k]; return `<div class="persona-head"><div class="persona-av">${p.name[0]}</div><div><h3>${p.name}, ${p.age}</h3><p>${p.blurb}</p></div></div>`; }).join('')}
      <p class="hint">You'll switch between them through the day: 6 moments each.</p></div></section>`;
}

function renderScene(g){
  const s = g.scenes[state.i], flags = fl(s), r = state.results[state.i], reveal = state.phase==='reveal';
  const p = g.people[s.who];
  let panel, legend = '';
  if(!reveal){
    panel = `<p class="context">${s.ctx}</p>
      <p class="hint"><span class="touch-hint">${g.kid?'Tap anything that looks tricky. Tap again to unmark.':'Tap anything that looks suspicious. Tap again to unmark.'} </span><span class="marked-count" id="mc">0 marked</span></p>
      <div class="actions"><button class="btn btn-primary scam" data-act="verdict" data-v="scam">${g.labels[0]}</button><button class="btn safe" data-act="verdict" data-v="safe">${g.labels[1]}</button></div>`;
  } else {
    const isScam = s.v==='scam';
    const missedN = r.total - r.found;
    const items = flags.map((f,k)=>{
      const got = r.foundIds.includes(f.id);
      const st = f.ok ? '' : `<span class="st ${got?'found':'missed'}">${got?'✓ Spotted':'✗ Missed'}</span>`;
      return `<li class="${!f.ok && !got ? 'missed-row' : ''}"><span class="num ${f.ok||got?'got':''}">${k+1}</span><div><b>${f.label}${st}</b><p>${f.why}</p></div></li>`;
    }).join('');
    const next = state.i < g.scenes.length-1 ? `Next: ${g.scenes[state.i+1].t}` : 'See your report';
    const msg = r.correct ? (isScam ? (g.kid?'Yes! That was a trick.':'Right, this is a scam.') : (g.kid?'Yes! This one is OK.':'Right, this one is real.'))
                          : (isScam ? (g.kid?'Oops, that was a trick.':'Not quite. This is a scam.') : (g.kid?'This one was actually OK.':'Not quite. This one is real.'));
    panel = `<div class="${r.correct?'goodjob':''}">${r.correct?`<div class="gj-badge">Good job!</div>`:''}<div class="scamname">${s.name}</div><div class="verdict ${r.correct?'right':'wrong'}"><span class="dot"></span>${msg}</div>${r.correct && isScam && r.found<r.total?`<p class="gj-note">You made the right call. Now look at the red flags you missed below.</p>`:''}</div>
      ${isScam ? `<p class="hint">You spotted ${r.found} of ${r.total} red flags.</p>` : `<p class="hint">Why it checks out:</p>`}
      ${isScam && missedN ? `<div class="missbox">You missed ${missedN}. ${missedN>1?'They are':'It is'} marked MISSED in red on the screen.</div>` : ''}
      <ul class="flaglist">${items}</ul>
      ${r.falseAlarms ? `<p class="falsenote">${r.falseAlarms} thing${r.falseAlarms>1?'s':''} you marked ${r.falseAlarms>1?'were':'was'} not a red flag (crossed out).</p>` : ''}
      <div class="lesson"><b>What to do</b>${s.do}</div>
      <button class="btn btn-primary" data-act="next">${next}</button>`;
    legend = isScam
      ? `<div class="legend"><span><i class="lg-got"></i>You spotted it</span><span><i class="lg-miss"></i>You missed it</span><span><i class="lg-false"></i>Not a red flag</span></div>`
      : `<div class="legend"><span><i class="lg-got"></i>Why it's real</span><span><i class="lg-false"></i>Not a red flag</span></div>`;
  }
  app.innerHTML = `<section class="play">
    <div class="stage ${reveal?'reveal':'spot'}" id="stage"><div class="stage-meta"><span class="clock">${s.t}</span><span class="who">${p.name}, ${p.age}</span><span class="place">${s.place}</span></div>${s.screen(s.t)}${legend}</div>
    <aside class="coach card ${reveal && r.correct ? 'good' : ''}">${panel}</aside></section>`;
  if(reveal){
    document.querySelectorAll('#stage .hot').forEach(el=>{
      const id = el.dataset.f, k = flags.findIndex(f=>f.id===id), f = flags[k], m = r.marked.includes(id);
      el.removeAttribute('tabindex'); el.removeAttribute('role');
      if(f){ el.dataset.n = k+1; el.classList.add(f.ok?'is-ok':'is-flag'); if(!f.ok && !m) el.classList.add('missed'); }
      else if(m) el.classList.add('is-false');
    });
  }
}

/* ---------- Completion report ---------- */
function buildRun(g){
  const rs = state.results, C = cats(g);
  const by = {};
  const scenes = g.scenes.map((s,k)=>{
    const r = rs[k], bad = fl(s).filter(f=>!f.ok);
    bad.forEach(f=>{ by[f.cat] ??= {hit:0,all:0}; by[f.cat].all++; if(r.foundIds.includes(f.id)) by[f.cat].hit++; });
    return { t:s.t, name:s.name, who:g.people[s.who].name, v:s.v, call:r.call, correct:r.correct, found:r.found, total:r.total, falseAlarms:r.falseAlarms,
      missed: bad.filter(f=>!r.foundIds.includes(f.id)).map(f=>f.label) };
  });
  const sorted = Object.entries(by).sort((a,b)=>(a[1].hit/a[1].all)-(b[1].hit/b[1].all));
  const total = scenes.reduce((a,x)=>a+x.total,0);
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2,6), at: Date.now(),
    group: state.g, groupLabel: g.label,
    score: score(), max: g.scenes.length*10 + total*5,
    correct: scenes.filter(x=>x.correct).length, of: scenes.length,
    scamsCaught: scenes.filter(x=>x.v==='scam'&&x.correct).length, realTrusted: scenes.filter(x=>x.v==='safe'&&x.correct).length,
    found: scenes.reduce((a,x)=>a+x.found,0), total, falseAlarms: scenes.reduce((a,x)=>a+x.falseAlarms,0),
    blindKey: sorted[0] && sorted[0][1].hit < sorted[0][1].all ? sorted[0][0] : 'none',
    blindSpot: sorted[0] && sorted[0][1].hit < sorted[0][1].all ? C[sorted[0][0]][0] : '',
    byCat: sorted.map(([c,v])=>({cat:c, label:C[c][0], tip:C[c][1], hit:v.hit, all:v.all})),
    scenes
  };
}

function reportRows(run){
  return run.scenes.map(x=>`<tr><td class="num-c">${x.t}</td><td><b>${esc(x.name)}</b><br><span class="meta">${esc(x.who)}</span></td>
    <td>${x.v==='scam'?'Scam':'Real'}</td><td class="${x.correct?'good':'miss'}">${x.correct?'✓ Right':'✗ Wrong'}</td>
    <td class="num-c">${x.v==='scam'?`${x.found}/${x.total}`:'–'}</td><td>${x.missed.length?`<span class="miss">${x.missed.map(esc).join(', ')}</span>`:'<span class="meta">None</span>'}</td></tr>`).join('');
}

function reportText(run){
  const L = [`A Day Online report: ${run.groupLabel}`, `Completed: ${fmtDate(run.at)}`, '',
    `Score: ${run.score} / ${run.max}`, `Right calls: ${run.correct}/${run.of} (scams caught ${run.scamsCaught}/6, real ones trusted ${run.realTrusted}/6)`,
    `Red flags spotted: ${run.found}/${run.total}`, `False alarms: ${run.falseAlarms}`, run.blindSpot?`Biggest blind spot: ${run.blindSpot}`:'', '', 'Moment by moment:'];
  run.scenes.forEach(x=>L.push(`${x.t}  ${x.name} (${x.v==='scam'?'scam':'real'}): ${x.correct?'right':'wrong'}${x.v==='scam'?`, ${x.found}/${x.total} flags`:''}${x.missed.length?`. Missed: ${x.missed.join('; ')}`:''}`));
  return L.filter((x,i)=>x!==''||i>0).join('\n');
}

function reportHTML(run){
  const css = `body{font:15px/1.5 "Segoe UI",system-ui,sans-serif;color:#16212a;background:#fff;max-width:900px;margin:32px auto;padding:0 20px}h1{font-size:26px;margin:0 0 4px}h2{font-size:18px;margin:28px 0 8px}.meta{color:#5a6773;font-size:13px}.tiles{display:flex;flex-wrap:wrap;gap:24px;margin:16px 0}.tiles div{color:#5a6773;font-size:13px}.tiles b{display:block;font-size:24px;color:#16212a}table{width:100%;border-collapse:collapse;font-size:14px}th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#5a6773;border-bottom:1px solid #d4dbe2;padding:6px 8px}td{border-bottom:1px solid #d4dbe2;padding:8px;vertical-align:top}.miss{color:#c4441d;font-weight:700}.good{color:#2c7a4c;font-weight:700}li{margin-bottom:6px}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>A Day Online report</title><style>${css}</style></head><body>
<h1>A Day Online report: ${esc(run.groupLabel)}</h1><div class="meta">Completed ${esc(fmtDate(run.at))}</div>
<div class="tiles"><div><b>${run.score} / ${run.max}</b>score</div><div><b>${run.correct}/${run.of}</b>right calls</div><div><b>${run.scamsCaught}/6</b>scams caught</div><div><b>${run.realTrusted}/6</b>real ones trusted</div><div><b>${run.found}/${run.total}</b>red flags spotted</div><div><b>${run.falseAlarms}</b>false alarms</div></div>
${run.blindSpot?`<p><b>Biggest blind spot:</b> ${esc(run.blindSpot)}</p>`:''}
<h2>Moment by moment</h2><table><tr><th>Time</th><th>Moment</th><th>Was it</th><th>Your call</th><th>Flags</th><th>Missed</th></tr>${reportRows(run)}</table>
<h2>Red flags by type</h2><table><tr><th>Type</th><th>Spotted</th><th>Remember</th></tr>${run.byCat.map(c=>`<tr><td>${esc(c.label)}</td><td class="${c.hit<c.all?'miss':'good'}">${c.hit}/${c.all}</td><td>${esc(c.tip)}</td></tr>`).join('')}</table>
<p class="meta">A Day Online: scam-spotting practice. All companies, apps and people in the game are made up.</p></body></html>`;
}

function saveFile(filename, data, mime){
  const url = URL.createObjectURL(new Blob([data], {type:mime}));
  const a = Object.assign(document.createElement('a'), {href:url, download:filename});
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url), 2000);
}
function flash(t){ const el=document.getElementById('flash'); if(el){ el.textContent=t; } }

function renderSummary(g){
  if(!state.run){ state.run = buildRun(g); state.run.book = pickBook(g, state.run); state.run.isNew = true; }
  const run = state.run;
  const rows = run.byCat.map(c=>{ const pct=Math.round(c.hit/c.all*100); return `<div class="bar-row ${pct<60?'weak':''}"><div class="lbl">${c.label}<span>${c.hit}/${c.all}</span></div><div class="track"><div class="fill" style="width:${pct}%"></div></div></div>`; }).join('');
  const nextG = ORDER[(ORDER.indexOf(state.g)+1)%ORDER.length];
  app.innerHTML = `<section class="summary">
    <div class="card sum-hero"><div class="big">${run.score}<small> / ${run.max}</small></div>
      <div><h2>${g.kid?'Great job finishing the day':'End of the day'}${g.kid?'!':'.'}</h2>
      <p class="hint">${run.blindSpot ? `Biggest blind spot: <b>${run.blindSpot.toLowerCase()}</b>.` : 'You caught every type of red flag.'}</p>
      <div class="stats"><div><b>${run.correct}/${run.of}</b>right calls</div><div><b>${run.scamsCaught}/6</b>scams caught</div><div><b>${run.realTrusted}/6</b>real ones trusted</div><div><b>${run.found}/${run.total}</b>red flags spotted</div><div><b>${run.falseAlarms}</b>false alarms</div></div></div></div>
    <div class="card"><div class="toolbar"><h3 style="margin:0">Your report</h3><div class="actions">
      <button class="btn btn-primary" data-act="dl-report">Download report</button><button class="btn" data-act="copy-report">Copy summary</button></div></div>
      <p class="hint" id="emailStatus" aria-live="polite">${run.emailNote || 'This report stays on your device. Download it to keep a copy.'}</p><p class="savenote" id="flash" aria-live="polite"></p>
      <textarea id="copyText" hidden readonly style="width:100%;min-height:160px;font:13px var(--mono)"></textarea>
      <div class="tablewrap"><table class="report-table"><thead><tr><th>Time</th><th>Moment</th><th>Was it</th><th>Your call</th><th>Flags</th><th>What you missed</th></tr></thead><tbody>${reportRows(run)}</tbody></table></div></div>
    <div class="grid2">
      <div class="card"><h3>Red flags by type</h3><div class="bars">${rows}</div></div>
      <div class="card"><h3>${g.kid?'Remember':'Your pocket checklist'}</h3><ul class="cheat">${run.byCat.map(c=>`<li><b>${c.label}</b><span>${c.tip}</span></li>`).join('')}</ul></div>
    </div>
    <div class="card read-next"><a href="${BOOKS[run.book][1]}" tabindex="-1" aria-hidden="true"><img src="images/${run.book}.webp" alt=""></a><div><p class="tag">Read next</p><h3>${BOOKS[run.book][0]}</h3><p>${BOOKS[run.book][2]}</p><a class="btn btn-primary" href="${BOOKS[run.book][1]}">See the book</a></div></div>
    <div class="card" id="phish-signup"${isMinor(g) ? ' hidden' : ''}></div>
    <div class="actions"><button class="btn btn-primary" data-act="restart">Play this day again</button><a class="btn" href="#${nextG}">Try ${GROUPS[nextG].label}</a><a class="btn" href="#" >All age groups</a></div></section>`;
  // Mailing list signup is for grown-ups only
  if(!isMinor(g)){
    renderSignup(document.getElementById('phish-signup'), { title:'Want to stay ahead of new scams?', checked:['scams'], source:'Phish game' });
    document.getElementById('signup-email').value = playerEmail;
  }
  if(run.isNew && canEmail(g) && playerEmail) emailResults(run);
  run.isNew = false;
}

/* ---------- Routing and events ---------- */
function render(){
  const ht = document.getElementById('hoverTip'); if(ht) ht.className = '';
  chrome();
  const g = GROUPS[state.g];
  if(!g) renderLanding();
  else if(state.i<0) renderIntro(g);
  else if(state.i>=g.scenes.length) renderSummary(g);
  else renderScene(g);
}

let started = false;
function toTop(){ document.getElementById('game').scrollIntoView(); }

function route(){
  let h = location.hash.slice(1);
  if(h.startsWith('p-')){
    const old = linkGroup(h.slice(2)); if(old){ location.replace('#' + old); return; }
    h = '';
  }
  state = { g: GROUPS[h] ? h : null, i:-1, phase:'spot', results:[], run:null };
  render(); if(started) toTop(); started = true;
}

function toggle(el){
  if(state.phase!=='spot') return;
  const on = el.classList.toggle('marked'); el.setAttribute('aria-pressed', on);
  if(tip.classList.contains('show')) showTip(el, tipX, tipY);
  const mc = document.getElementById('mc'); if(mc) mc.textContent = `${document.querySelectorAll('#stage .hot.marked').length} marked`;
}

app.addEventListener('click', async e=>{
  const hot = e.target.closest('#stage .hot'); if(hot){ toggle(hot); return; }
  const b = e.target.closest('button[data-act]'); if(!b) return;
  const g = GROUPS[state.g], act = b.dataset.act;
  if(act==='copy-report'){
    const text = reportText(state.run);
    try{ await navigator.clipboard.writeText(text); flash('Copied.'); }
    catch(err){ const ta=document.getElementById('copyText'); ta.hidden=false; ta.value=text; ta.focus(); ta.select(); flash('Select all and copy the text below.'); }
    return;
  }
  if(act==='dl-report'){ const r=state.run; saveFile(`a-day-online-${r.group}-${new Date(r.at).toISOString().slice(0,10)}.html`, reportHTML(r), 'text/html'); return; }
  if(act==='start'){ const box = document.getElementById('playerEmail');
    if(box){ playerEmail = box.value.trim(); if(playerEmail && !isEmail(playerEmail)){ document.getElementById('emailMsg').textContent = 'Please check that email address, or leave it blank.'; box.focus(); return; } }
    state.i=0; state.phase='spot'; }
  if(act==='verdict'){
    const s = g.scenes[state.i], flags = fl(s);
    const marked = [...document.querySelectorAll('#stage .hot.marked')].map(x=>x.dataset.f);
    const bad = flags.filter(f=>!f.ok), foundIds = bad.filter(f=>marked.includes(f.id)).map(f=>f.id);
    const falseAlarms = marked.filter(id=>!flags.some(f=>f.id===id)).length;
    const correct = b.dataset.v===s.v;
    state.results[state.i] = {marked, foundIds, found:foundIds.length, total:bad.length, falseAlarms, correct, call:b.dataset.v, points:(correct?10:0)+foundIds.length*5};
    state.phase='reveal';
  }
  if(act==='next'){ state.i++; state.phase='spot'; }
  if(act==='restart'){ state.i=-1; state.phase='spot'; state.results=[]; state.run=null; }
  render(); toTop();
});
const tip = Object.assign(document.createElement('div'), {id:'hoverTip', role:'tooltip'});
document.body.appendChild(tip);
let tipX = null, tipY = null;
function placeTip(x, y){
  const w = tip.offsetWidth, h = tip.offsetHeight;
  let left = x + 14, top = y + 18;
  if(left + w > window.innerWidth - 8) left = x - w - 10;
  if(top + h > window.innerHeight - 8) top = y - h - 12;
  tip.style.left = Math.max(8, left) + 'px'; tip.style.top = Math.max(8, top) + 'px';
}
function showTip(el, x, y){
  tip.textContent = el.classList.contains('marked') ? 'Selected. Click again to unselect' : 'Select what looks suspicious';
  if(x == null){ const r = el.getBoundingClientRect(); x = r.left + Math.min(r.width, 40); y = r.bottom - 8; }
  placeTip(x, y); tip.className = 'show';
}
function hideTip(){ tip.className = ''; }
app.addEventListener('mousemove', e=>{ tipX = e.clientX; tipY = e.clientY; const h = e.target.closest('.spot .hot'); if(h) showTip(h, tipX, tipY); else hideTip(); });
app.addEventListener('mouseleave', hideTip);
app.addEventListener('focusin', e=>{ const h = e.target.closest('.spot .hot'); if(h && h.matches(':focus-visible')) showTip(h); });
app.addEventListener('focusout', hideTip);
window.addEventListener('scroll', hideTip, {passive:true});
app.addEventListener('keydown', e=>{ const hot=e.target.closest('#stage .hot'); if(hot && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); toggle(hot); } });
window.addEventListener('hashchange', route);
route();
})();
