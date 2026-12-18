/* Trance Family chat – Firebase Auth + Firestore. Loaded only when the Chat page opens. */
(function(){
const FB_CONFIG = { apiKey: "AIzaSyBbBkQ19XahfFSvfxn326vSFRXWylg270s", authDomain: "trancefamily-chat.firebaseapp.com", projectId: "trancefamily-chat", storageBucket: "trancefamily-chat.firebasestorage.app", messagingSenderId: "484536707050", appId: "1:484536707050:web:361558d98c17c69a40f493" }; /* filled in after the Firebase project is created */
const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
const MAX_ONLINE = 45, MIN_AGE = 21, ROOMS = () => (window.LANG === 'he' ? ['lobby','trance','intl-lobby','intl-trance'] : ['intl-lobby','intl-trance']);
/* blocks phones, emails, links, domains and social handles */
const BAD = /(https?:\/\/|www\.|@|\b[a-z0-9-]+\s*(\.|\(dot\)|\[dot\]| dot )\s*(com|net|org|co|il|io|me|ru|de|fr|info|biz|xyz|app|link|ly|gg|tv|live|online|site)\b|\d[\d\s().\-]{6,}\d|t\.me|wa\.me|whats\s*app|telegram|instagram|insta\b|facebook|snapchat|snap\b|tiktok|discord|signal\b|וואטסאפ|ווטסאפ|טלגרם|אינסטגרם|פייסבוק|טלפון|מספר שלי|מייל שלי)/i;

const S = {
 title:['צ\'אט Trance Family','Trance Family Chat'],
 sub:['צ\'אט חי לקהילת הטראנס · מגיל 21 · עד 45 מחוברים','Live chat for the trance community · Ages 21+ · Up to 45 online'],
 lobby:['לובי ישראל','Lobby'], trance:['רק טראנס','Trance Talk'], ilobby:['International Lobby','Lobby'], itrance:['International Trance','Trance Talk'],
 ilobbySub:['באנגלית, עם הקהילה מכל העולם','Open chat for the community'], itranceSub:['טראנס באנגלית, מכל העולם','Trance only – talk about tracks, artists and events'],
 r5:['החדרים הישראליים בעברית. החדרים הבינלאומיים באנגלית ופתוחים לכולם.','International rooms are in English and open to everyone.'],
 tranceSub:['רק טראנס: טראקים, אמנים ומסיבות','Trance only – talk about tracks, artists and events'],
 lobbySub:['שיחה חופשית לחברי הקהילה','Open chat for the community'],
 signin:['כניסה','Sign in'], register:['הרשמה','Register'], email:['מייל','Email'], password:['סיסמה','Password'],
 nick:['כינוי','Nickname'], dob:['תאריך לידה','Date of birth'],
 agree:['אני מאשר/ת שאני בן/בת 21 ומעלה ומסכים/ה לכללי הצ\'אט','I confirm I am 21 or older and agree to the chat rules'],
 create:['יצירת חשבון','Create account'], privacyNote:['המייל שלך לא מוצג לאף משתמש.','Your email is never shown to other users.'],
 under21:['הכניסה לצ\'אט מגיל 21 בלבד.','You must be 21 or older to join the chat.'],
 nickTaken:['הכינוי תפוס. בחרו כינוי אחר.','This nickname is taken. Choose another one.'],
 nickRule:['כינוי: 3–20 תווים – אותיות, מספרים, רווח, _ . -','Nickname: 3–20 letters, numbers, spaces, _ . -'],
 nickBad:['הכינוי לא יכול להכיל פרטים אישיים.','Your nickname cannot contain personal details.'],
 verify:['שלחנו לך מייל אימות. לחצו על הקישור במייל ואז על "אימתתי".','Check your inbox and click the verification link, then press "I verified".'],
 verified:['אימתתי','I verified'], resend:['שליחה חוזרת','Resend email'], signout:['יציאה','Sign out'],
 type:['כתבו הודעה…','Type a message…'], send:['שליחה','Send'],
 personal:['אסור לשתף פרטים אישיים: טלפון, מייל או רשתות חברתיות. קישורים – רק Spotify, YouTube ו-SoundCloud.','Personal details are not allowed: no phone numbers, emails or social handles. Links: Spotify, YouTube and SoundCloud only.'],
 full:['הצ\'אט מלא (45 מחוברים). נסו שוב בעוד כמה דקות.','The chat is full (45 online). Please try again in a few minutes.'],
 online:['מחוברים','online'], report:['דיווח','Report'], reported:['דווח. תודה!','Reported. Thank you.'],
 del:['מחיקה','Delete'], ban:['חסימה','Ban user'], banned:['נחסמת מהצ\'אט.','You have been blocked from the chat.'],
 hidden:['הוסתר בעקבות דיווחים','Hidden after reports'],
 rules:['כללי הצ\'אט','Chat rules'],
 r1:['נשארים אנונימיים – בלי טלפון, מייל או רשתות חברתיות. מותר לשתף רק קישורים של Spotify, YouTube ו-SoundCloud.','Stay anonymous – no phone, email or social handles. Only Spotify, YouTube and SoundCloud links are allowed.'],
 r2:['מכבדים את כולם. בלי שנאה, הטרדות או ספאם.','Respect everyone. No hate, harassment or spam.'],
 r3:['חדר "רק טראנס" מיועד לשיחה על טראנס בלבד.','The Trance Talk room is for trance only.'],
 r4:['המנהל רשאי למחוק הודעות ולחסום משתמשים.','Messages may be removed and users blocked by the moderator.'],
 wrong:['מייל או סיסמה שגויים.','Wrong email or password.'], error:['משהו השתבש. נסו שוב.','Something went wrong. Please try again.'],
 soon:['הצ\'אט ייפתח בקרוב.','The chat is opening soon.'], pw8:['הסיסמה צריכה להכיל לפחות 8 תווים.','Password must be at least 8 characters.'],
 admin:['מנהל','Admin'], loading:['טוען…','Loading…'], noMsg:['עדיין אין הודעות. תהיו הראשונים!','No messages yet. Be the first!'],
 emailUsed:['המייל כבר רשום. נסו להיכנס.','This email is already registered. Try signing in.'],
 enter:['כניסה לצ\'אט','Enter chat'], leave:['יציאה','Leave'], adminLogin:['כניסת מנהל','Admin sign-in'], back:['חזרה','Back'], noReg:['בלי הרשמה, בלי מייל ובלי טלפון – רק כינוי.','No registration, no email, no phone – just a nickname.'],
 forgot:['שכחתי סיסמה','Forgot password?'], resetSent:['שלחנו מייל לאיפוס סיסמה.','We sent you a password reset email.']
};
const X = {
 de:{r5:'Die internationalen Räume sind auf Englisch und für alle offen.',enter:'Chat betreten',leave:'Verlassen',adminLogin:'Admin-Anmeldung',back:'Zurück',noReg:'Keine Registrierung, keine E-Mail, kein Telefon – nur ein Nickname.',title:'Trance Family Chat',sub:'Live-Chat für die Trance-Community · ab 21 · bis zu 45 online',lobby:'Lobby',trance:'Trance Talk',tranceSub:'Nur Trance – Tracks, Artists und Events',lobbySub:'Offener Chat für die Community',signin:'Anmelden',register:'Registrieren',email:'E-Mail',password:'Passwort',nick:'Nickname',dob:'Geburtsdatum',agree:'Ich bestätige, dass ich mindestens 21 bin, und akzeptiere die Chat-Regeln',create:'Konto erstellen',privacyNote:'Deine E-Mail wird anderen nie angezeigt.',under21:'Der Chat ist erst ab 21 Jahren.',nickTaken:'Dieser Nickname ist vergeben. Wähle einen anderen.',nickRule:'Nickname: 3–20 Buchstaben, Zahlen, Leerzeichen, _ . -',nickBad:'Dein Nickname darf keine persönlichen Daten enthalten.',verify:'Prüfe dein Postfach, klicke auf den Bestätigungslink und dann auf „Bestätigt“.',verified:'Bestätigt',resend:'Erneut senden',signout:'Abmelden',type:'Nachricht schreiben…',send:'Senden',personal:'Persönliche Daten sind nicht erlaubt: keine Telefonnummern, E-Mails, Links oder Social-Media-Namen.',full:'Der Chat ist voll (45 online). Bitte versuche es in ein paar Minuten erneut.',online:'online',report:'Melden',reported:'Gemeldet. Danke!',del:'Löschen',ban:'Sperren',banned:'Du wurdest aus dem Chat gesperrt.',hidden:'Nach Meldungen ausgeblendet',rules:'Chat-Regeln',r1:'Bleib anonym – kein Telefon, keine E-Mail, keine Social-Media-Namen. Erlaubt sind nur Links zu Spotify, YouTube und SoundCloud.',r2:'Respektiere alle. Kein Hass, keine Belästigung, kein Spam.',r3:'Der Raum „Trance Talk“ ist nur für Trance.',r4:'Der Moderator kann Nachrichten löschen und Nutzer sperren.',wrong:'Falsche E-Mail oder falsches Passwort.',error:'Etwas ist schiefgelaufen. Bitte versuche es erneut.',soon:'Der Chat öffnet bald.',pw8:'Das Passwort muss mindestens 8 Zeichen haben.',admin:'Admin',loading:'Lädt…',noMsg:'Noch keine Nachrichten. Sei der Erste!',emailUsed:'Diese E-Mail ist bereits registriert. Melde dich an.',forgot:'Passwort vergessen?',resetSent:'Wir haben dir eine E-Mail zum Zurücksetzen geschickt.'},
 es:{r5:'Las salas internacionales son en inglés y abiertas a todos.',enter:'Entrar al chat',leave:'Salir',adminLogin:'Acceso admin',back:'Volver',noReg:'Sin registro, sin email ni teléfono: solo un apodo.',title:'Chat de Trance Family',sub:'Chat en vivo para la comunidad trance · +21 · hasta 45 conectados',lobby:'Lobby',trance:'Solo Trance',tranceSub:'Solo trance: temas, artistas y eventos',lobbySub:'Chat abierto para la comunidad',signin:'Entrar',register:'Registrarse',email:'Email',password:'Contraseña',nick:'Apodo',dob:'Fecha de nacimiento',agree:'Confirmo que tengo 21 años o más y acepto las normas del chat',create:'Crear cuenta',privacyNote:'Tu email nunca se muestra a otros usuarios.',under21:'Debes tener 21 años o más para entrar al chat.',nickTaken:'Ese apodo ya está en uso. Elige otro.',nickRule:'Apodo: 3–20 letras, números, espacios, _ . -',nickBad:'Tu apodo no puede contener datos personales.',verify:'Revisa tu correo, haz clic en el enlace de verificación y luego pulsa «Ya verifiqué».',verified:'Ya verifiqué',resend:'Reenviar',signout:'Salir',type:'Escribe un mensaje…',send:'Enviar',personal:'No se permiten datos personales: ni teléfonos, emails, enlaces ni redes sociales.',full:'El chat está lleno (45 conectados). Inténtalo de nuevo en unos minutos.',online:'conectados',report:'Reportar',reported:'Reportado. ¡Gracias!',del:'Borrar',ban:'Bloquear',banned:'Has sido bloqueado del chat.',hidden:'Oculto tras reportes',rules:'Normas del chat',r1:'Mantente anónimo: sin teléfono, email ni redes sociales. Solo se permiten enlaces de Spotify, YouTube y SoundCloud.',r2:'Respeta a todos. Sin odio, acoso ni spam.',r3:'La sala Solo Trance es solo para trance.',r4:'El moderador puede borrar mensajes y bloquear usuarios.',wrong:'Email o contraseña incorrectos.',error:'Algo salió mal. Inténtalo de nuevo.',soon:'El chat abrirá pronto.',pw8:'La contraseña debe tener al menos 8 caracteres.',admin:'Admin',loading:'Cargando…',noMsg:'Aún no hay mensajes. ¡Sé el primero!',emailUsed:'Este email ya está registrado. Prueba a entrar.',forgot:'¿Olvidaste la contraseña?',resetSent:'Te enviamos un email para restablecer la contraseña.'},
 fr:{r5:'Les salons internationaux sont en anglais et ouverts à tous.',enter:'Entrer dans le chat',leave:'Quitter',adminLogin:'Connexion admin',back:'Retour',noReg:'Sans inscription, sans e-mail ni téléphone – juste un pseudo.',title:'Chat Trance Family',sub:'Chat en direct pour la communauté trance · 21 ans et + · jusqu\'à 45 connectés',lobby:'Lobby',trance:'Trance Talk',tranceSub:'Uniquement la trance : titres, artistes et soirées',lobbySub:'Chat libre pour la communauté',signin:'Connexion',register:'Inscription',email:'E-mail',password:'Mot de passe',nick:'Pseudo',dob:'Date de naissance',agree:'Je confirme avoir 21 ans ou plus et j\'accepte les règles du chat',create:'Créer un compte',privacyNote:'Votre e-mail n\'est jamais montré aux autres.',under21:'Le chat est réservé aux 21 ans et plus.',nickTaken:'Ce pseudo est déjà pris. Choisissez-en un autre.',nickRule:'Pseudo : 3–20 lettres, chiffres, espaces, _ . -',nickBad:'Votre pseudo ne peut pas contenir de données personnelles.',verify:'Vérifiez votre boîte mail, cliquez sur le lien de vérification puis sur « J\'ai vérifié ».',verified:'J\'ai vérifié',resend:'Renvoyer',signout:'Déconnexion',type:'Écrivez un message…',send:'Envoyer',personal:'Les données personnelles sont interdites : pas de téléphone, e-mail, lien ou réseau social.',full:'Le chat est complet (45 connectés). Réessayez dans quelques minutes.',online:'connectés',report:'Signaler',reported:'Signalé. Merci !',del:'Supprimer',ban:'Bannir',banned:'Vous avez été bloqué du chat.',hidden:'Masqué après signalements',rules:'Règles du chat',r1:'Restez anonyme : pas de téléphone, d\'e-mail ni de réseaux sociaux. Seuls les liens Spotify, YouTube et SoundCloud sont autorisés.',r2:'Respectez tout le monde. Pas de haine, de harcèlement ni de spam.',r3:'Le salon Trance Talk est réservé à la trance.',r4:'Le modérateur peut supprimer des messages et bloquer des utilisateurs.',wrong:'E-mail ou mot de passe incorrect.',error:'Une erreur est survenue. Réessayez.',soon:'Le chat ouvre bientôt.',pw8:'Le mot de passe doit contenir au moins 8 caractères.',admin:'Admin',loading:'Chargement…',noMsg:'Pas encore de messages. Soyez le premier !',emailUsed:'Cet e-mail est déjà inscrit. Connectez-vous.',forgot:'Mot de passe oublié ?',resetSent:'Nous vous avons envoyé un e-mail de réinitialisation.'},
 ru:{r5:'Международные комнаты — на английском и открыты для всех.',enter:'Войти в чат',leave:'Выйти',adminLogin:'Вход для админа',back:'Назад',noReg:'Без регистрации, email и телефона — только ник.',title:'Чат Trance Family',sub:'Живой чат транс-сообщества · 21+ · до 45 онлайн',lobby:'Лобби',trance:'Только транс',tranceSub:'Только транс: треки, артисты и события',lobbySub:'Свободный чат сообщества',signin:'Вход',register:'Регистрация',email:'Email',password:'Пароль',nick:'Ник',dob:'Дата рождения',agree:'Подтверждаю, что мне 21 год или больше, и принимаю правила чата',create:'Создать аккаунт',privacyNote:'Ваш email никогда не показывается другим.',under21:'Чат доступен только с 21 года.',nickTaken:'Этот ник занят. Выберите другой.',nickRule:'Ник: 3–20 букв, цифр, пробелов, _ . -',nickBad:'Ник не может содержать личные данные.',verify:'Проверьте почту, перейдите по ссылке подтверждения и нажмите «Я подтвердил».',verified:'Я подтвердил',resend:'Отправить снова',signout:'Выйти',type:'Напишите сообщение…',send:'Отправить',personal:'Личные данные запрещены: без телефонов, email, ссылок и соцсетей.',full:'Чат заполнен (45 онлайн). Попробуйте через несколько минут.',online:'онлайн',report:'Пожаловаться',reported:'Жалоба отправлена. Спасибо!',del:'Удалить',ban:'Заблокировать',banned:'Вы заблокированы в чате.',hidden:'Скрыто после жалоб',rules:'Правила чата',r1:'Оставайтесь анонимными — без телефона, email и соцсетей. Разрешены только ссылки на Spotify, YouTube и SoundCloud.',r2:'Уважайте всех. Без ненависти, травли и спама.',r3:'Комната «Только транс» — только о трансе.',r4:'Модератор может удалять сообщения и блокировать пользователей.',wrong:'Неверный email или пароль.',error:'Что-то пошло не так. Попробуйте снова.',soon:'Чат скоро откроется.',pw8:'Пароль должен быть не короче 8 символов.',admin:'Админ',loading:'Загрузка…',noMsg:'Сообщений пока нет. Будьте первым!',emailUsed:'Этот email уже зарегистрирован. Войдите.',forgot:'Забыли пароль?',resetSent:'Мы отправили письмо для сброса пароля.'},
 ja:{r5:'国際ルームは英語で、誰でも参加できます。',enter:'チャットに入る',leave:'退出',adminLogin:'管理者ログイン',back:'戻る',noReg:'登録不要・メールも電話番号も不要 — ニックネームだけ。',title:'Trance Family チャット',sub:'トランスコミュニティのライブチャット · 21歳以上 · 最大45人',lobby:'ロビー',trance:'トランス専用',tranceSub:'トランスのみ：トラック、アーティスト、イベント',lobbySub:'コミュニティのフリーチャット',signin:'ログイン',register:'登録',email:'メール',password:'パスワード',nick:'ニックネーム',dob:'生年月日',agree:'21歳以上であることを確認し、チャットのルールに同意します',create:'アカウント作成',privacyNote:'メールアドレスが他のユーザーに表示されることはありません。',under21:'チャットは21歳以上のみ参加できます。',nickTaken:'このニックネームは使われています。別のものを選んでください。',nickRule:'ニックネーム：3〜20文字（文字、数字、スペース、_ . -）',nickBad:'ニックネームに個人情報は使えません。',verify:'メールを確認し、認証リンクをクリックしてから「認証しました」を押してください。',verified:'認証しました',resend:'再送信',signout:'ログアウト',type:'メッセージを入力…',send:'送信',personal:'個人情報は禁止です：電話番号、メール、リンク、SNSアカウントは共有できません。',full:'チャットは満員です（45人）。数分後にもう一度お試しください。',online:'オンライン',report:'報告',reported:'報告しました。ありがとうございます！',del:'削除',ban:'ブロック',banned:'チャットからブロックされました。',hidden:'報告により非表示',rules:'チャットのルール',r1:'匿名を守る — 電話番号、メール、SNSは共有しない。リンクはSpotify、YouTube、SoundCloudのみ可。',r2:'全員を尊重する。ヘイト、嫌がらせ、スパムは禁止。',r3:'「トランス専用」ルームはトランスの話題のみ。',r4:'モデレーターはメッセージを削除し、ユーザーをブロックできます。',wrong:'メールまたはパスワードが違います。',error:'問題が発生しました。もう一度お試しください。',soon:'チャットはまもなくオープンします。',pw8:'パスワードは8文字以上にしてください。',admin:'管理者',loading:'読み込み中…',noMsg:'まだメッセージはありません。最初の投稿をどうぞ！',emailUsed:'このメールは登録済みです。ログインしてください。',forgot:'パスワードをお忘れですか？',resetSent:'パスワード再設定メールを送信しました。'},
 zh:{r5:'国际房间使用英语，向所有人开放。',enter:'进入聊天室',leave:'离开',adminLogin:'管理员登录',back:'返回',noReg:'无需注册、邮箱或电话——只要一个昵称。',title:'Trance Family 聊天室',sub:'Trance 社区实时聊天 · 21 岁以上 · 最多 45 人在线',lobby:'大厅',trance:'只聊 Trance',tranceSub:'只聊 Trance：曲目、艺人和活动',lobbySub:'社区自由聊天',signin:'登录',register:'注册',email:'邮箱',password:'密码',nick:'昵称',dob:'出生日期',agree:'我确认已满 21 岁并同意聊天室规则',create:'创建账号',privacyNote:'你的邮箱不会显示给其他用户。',under21:'聊天室仅限 21 岁及以上。',nickTaken:'该昵称已被占用，请换一个。',nickRule:'昵称：3–20 个字符（字母、数字、空格、_ . -）',nickBad:'昵称不能包含个人信息。',verify:'请查收邮件，点击验证链接，然后点“我已验证”。',verified:'我已验证',resend:'重新发送',signout:'退出',type:'输入消息…',send:'发送',personal:'禁止分享个人信息：不得发送电话、邮箱、链接或社交账号。',full:'聊天室已满（45 人在线），请几分钟后再试。',online:'在线',report:'举报',reported:'已举报，谢谢！',del:'删除',ban:'封禁',banned:'你已被禁止进入聊天室。',hidden:'因举报已隐藏',rules:'聊天室规则',r1:'保持匿名——不要分享电话、邮箱或社交账号。只允许 Spotify、YouTube 和 SoundCloud 链接。',r2:'尊重每个人。禁止仇恨、骚扰和垃圾信息。',r3:'“只聊 Trance”房间仅限 Trance 话题。',r4:'管理员可以删除消息并封禁用户。',wrong:'邮箱或密码错误。',error:'出错了，请重试。',soon:'聊天室即将开放。',pw8:'密码至少需要 8 个字符。',admin:'管理员',loading:'加载中…',noMsg:'还没有消息，来做第一个发言的人吧！',emailUsed:'该邮箱已注册，请直接登录。',forgot:'忘记密码？',resetSent:'我们已发送重置密码邮件。'}
};
/* only Spotify, YouTube and SoundCloud links are allowed */
const OKLINK = /(?:https?:\/\/)?(?:www\.|open\.|m\.|music\.|on\.)?(?:spotify\.com|spotify\.link|youtube\.com|youtu\.be|soundcloud\.com)\/[^\s<>"']*/gi;
const isBad = t => BAD.test(String(t).replace(OKLINK, ' '));
const linkify = h => h.replace(OKLINK, u => { const href = /^https?:/i.test(u) ? u : 'https://' + u; return `<a href="${href}" target="_blank" rel="noopener nofollow ugc">${u}</a>`; });
const L = k => { const lg = window.LANG || 'en'; if (lg === 'he') return S[k][0]; if (lg !== 'en' && X[lg] && X[lg][k]) return X[lg][k]; return S[k][1]; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const age = d => { const b = new Date(d + 'T00:00:00'), n = new Date(); let a = n.getFullYear() - b.getFullYear(); const m = n.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--; return a; };
const NICK_RE = /^[A-Za-z0-9\u05D0-\u05EA _.\-]{3,20}$/;

let fb = null, user = null, profile = null, isAdmin = false, room = '', unsubMsgs = null, unsubPres = null, hb = null, onlineCount = 0, mode = 'entry', msgs = [];
const LS = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
const box = () => $('chatApp');

function shell(inner){ return `<div class="chh"><div><a class="chback" href="#top" aria-label="${L('back')}">${window.LANG === 'he' ? '›' : '‹'}</a><h2>${L('title')}</h2><p class="sub">${L('sub')}</p></div>${user && profile ? `<div class="chme"><span class="chon"><i></i>${onlineCount}<span class="chonw"> ${L('online')}</span></span><b dir="auto">${esc(profile.nick)}</b>${isAdmin?`<em>${L('admin')}</em>`:''}<button type="button" class="btn o" data-act="leave">${L('leave')}</button></div>`:''}</div>${inner}`; }
function rulesBox(){ return `<details class="chrules"><summary>${L('rules')}</summary><ul><li>${L('r1')}</li><li>${L('r2')}</li><li>${L('r3')}</li><li>${L('r4')}</li><li>${L('r5')}</li></ul></details>`; }

function renderAuth(msg){
 if (mode === 'admin') {
  box().innerHTML = shell(`<div class="chauth"><form id="chForm" novalidate>
  <label>${L('email')}<input type="email" name="email" autocomplete="email" required dir="ltr"></label>
  <label>${L('password')}<input type="password" name="pw" autocomplete="current-password" required dir="ltr"></label>
  <p class="cherr" id="chErr" role="alert">${msg ? esc(msg) : ''}</p>
  <button class="btn" type="submit">${L('signin')}</button>
  <button type="button" class="chlink" data-act="m-entry">${L('back')}</button></form></div>`);
  $('chForm').onsubmit = onAdminSubmit; return;
 }
 box().innerHTML = shell(`<div class="chauth"><form id="chForm" novalidate>
  <p class="chnote">${L('noReg')}</p>
  <label>${L('nick')}<input name="nick" maxlength="20" required autocomplete="off" dir="auto" value="${esc(LS.get('tf-chat-nick'))}"><small>${L('nickRule')}</small></label>
  <label class="chk"><input type="checkbox" name="ok" required ${LS.get('tf-chat-21') ? 'checked' : ''}> <span>${L('agree')}</span></label>
  <p class="cherr" id="chErr" role="alert">${msg ? esc(msg) : ''}</p>
  <button class="btn" type="submit">${L('enter')}</button>
  <button type="button" class="chlink" data-act="m-admin">${L('adminLogin')}</button>
 </form>${rulesBox()}</div>`);
 $('chForm').onsubmit = onEntrySubmit;
}

async function onEntrySubmit(e){
 e.preventDefault(); const f = e.target, err = $('chErr'); err.textContent = '';
 const nick = f.nick.value.trim().replace(/\s+/g, ' ');
 if (!NICK_RE.test(nick)) return err.textContent = L('nickRule');
 if (BAD.test(nick)) return err.textContent = L('nickBad');
 if (!f.ok.checked) return err.textContent = L('under21');
 const { auth, A, db, F } = fb; const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
 try {
  const u = auth.currentUser || (await A.signInAnonymously(auth)).user;
  const ban = await F.getDoc(F.doc(db, 'bans', u.uid)).catch(() => null);
  if (ban && ban.exists()) { btn.disabled = false; return err.textContent = L('banned'); }
  const key = nick.toLowerCase();
  const ps = await F.getDocs(F.collection(db, 'presence')).catch(() => null);
  if (ps) { const now = Date.now(); if (ps.docs.some(d => d.id !== u.uid && (d.data().nick || '').toLowerCase() === key && d.data().at && now - d.data().at.toMillis() < 90000)) { btn.disabled = false; return err.textContent = L('nickTaken'); } }
  await F.setDoc(F.doc(db, 'users', u.uid), { nick, nickLower: key, at: F.serverTimestamp() });
  LS.set('tf-chat-nick', nick); LS.set('tf-chat-21', '1');
  profile = { nick }; user = u;
  const ad = await F.getDoc(F.doc(db, 'admins', u.uid)).catch(() => null); isAdmin = !!(ad && ad.exists());
  enter();
 } catch (x) { btn.disabled = false; err.textContent = String(x.code || '').includes('permission') ? L('nickBad') : L('error'); }
}

async function onAdminSubmit(e){
 e.preventDefault(); const f = e.target, err = $('chErr'); err.textContent = '';
 const { auth, A } = fb;
 try { if (auth.currentUser && auth.currentUser.isAnonymous) await A.signOut(auth); await A.signInWithEmailAndPassword(auth, f.email.value.trim(), f.pw.value); mode = 'entry'; renderAuth(); }
 catch (x) { err.textContent = L('wrong'); }
}

function renderRoom(){
 box().innerHTML = shell(`<div class="chwrap"><div class="chrooms" role="tablist">${ROOMS().map(r => { const intl = r.startsWith('intl-'), k = intl ? (window.LANG === 'he' ? 'i' + r.slice(5) : r.slice(5)) : r, base = r.replace('intl-', ''); return `<button type="button" role="tab" aria-selected="${r===room}" data-room="${r}"><b>${intl ? '🌍' : (base==='lobby'?'#':'♫')} ${L(k)}</b><small>${L(k + 'Sub')}</small></button>`; }).join('')}</div>
 <div class="chlog" id="chLog" aria-live="polite"><p class="chempty">${L('loading')}</p></div>
 <form class="chsend" id="chSend"><input id="chIn" maxlength="500" autocomplete="off" placeholder="${L('type')}" dir="auto"><button class="btn" type="submit">${L('send')}</button></form>
 <p class="cherr" id="chErr" role="alert"></p>${rulesBox()}</div>`);
 $('chSend').onsubmit = onSend;
 drawMsgs();
}

function drawMsgs(){
 const log = $('chLog'); if (!log) return;
 if (!msgs.length) { log.innerHTML = `<p class="chempty">${L('noMsg')}</p>`; return; }
 const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 80;
 log.innerHTML = msgs.map(m => {
  const n = (m.reporters || []).length, hid = n >= 3, mine = user && m.uid === user.uid;
  if (hid && !isAdmin) return `<div class="chm hid"><span>${L('hidden')}</span></div>`;
  const t = m.at && m.at.toDate ? m.at.toDate() : new Date();
  const tm = t.toLocaleTimeString(window.LANG==='he'?'he':(window.LANG||'en'), {hour:'2-digit', minute:'2-digit'});
  const acts = isAdmin ? `<button type="button" data-del="${m.id}">${L('del')}</button>${mine?'':`<button type="button" data-ban="${m.uid}" data-nick="${esc(m.nick)}">${L('ban')}</button>`}` : (!mine && !(m.reporters||[]).includes(user.uid) ? `<button type="button" data-rep="${m.id}">${L('report')}</button>` : '');
  return `<div class="chm${mine?' me':''}${hid?' flag':''}"><div class="chmh"><b dir="auto">${esc(m.nick)}</b><time>${tm}</time>${n&&isAdmin?`<em>⚑ ${n}</em>`:''}<span class="chma">${acts}</span></div><p dir="auto">${linkify(esc(m.text))}</p></div>`;
 }).join('');
 if (atBottom) log.scrollTop = log.scrollHeight;
}

async function onSend(e){
 e.preventDefault(); const inp = $('chIn'), err = $('chErr'); const text = inp.value.trim(); err.textContent = '';
 if (!text) return;
 if (isBad(text)) { err.textContent = L('personal'); return; }
 const { db, F } = fb;
 try { await F.addDoc(F.collection(db, 'rooms', room, 'messages'), { uid: user.uid, nick: profile.nick, text, at: F.serverTimestamp(), reporters: [] }); inp.value = ''; const log = $('chLog'); if (log) log.scrollTop = log.scrollHeight; }
 catch (x) { err.textContent = String(x.code||'').includes('permission') ? L('personal') : L('error'); }
}

function listenRoom(){
 const { db, F } = fb; if (unsubMsgs) unsubMsgs();
 msgs = [];
 const q = F.query(F.collection(db, 'rooms', room, 'messages'), F.orderBy('at', 'desc'), F.limit(120));
 unsubMsgs = F.onSnapshot(q, s => { msgs = s.docs.map(d => ({ id: d.id, ...d.data() })).reverse(); drawMsgs(); }, () => {});
}

async function heartbeat(){
 const { db, F } = fb; if (!user || !profile) return;
 await F.setDoc(F.doc(db, 'presence', user.uid), { nick: profile.nick, room, at: F.serverTimestamp() }).catch(()=>{});
}
function listenPresence(){
 const { db, F } = fb; if (unsubPres) unsubPres();
 unsubPres = F.onSnapshot(F.collection(db, 'presence'), s => {
  const now = Date.now(); onlineCount = s.docs.filter(d => { const a = d.data().at; return a && a.toMillis && now - a.toMillis() < 90000; }).length;
  const el = document.querySelector('.chon'); if (el) el.innerHTML = `<i></i>${onlineCount}<span class="chonw"> ${L('online')}</span>`;
 }, () => {});
}

function fixRoom(){ if (!ROOMS().includes(room)) room = ROOMS()[0]; }
async function enter(){
 const { db, F } = fb; fixRoom();
 /* capacity check: count active presence */
 const ps = await F.getDocs(F.collection(db, 'presence')).catch(() => null);
 if (ps) { const now = Date.now(); const act = ps.docs.filter(d => { const a = d.data().at; return d.id !== user.uid && a && a.toMillis && now - a.toMillis() < 90000; }).length; if (act >= MAX_ONLINE) { box().innerHTML = shell(`<div class="chauth"><p class="chinfo">${L('full')}</p></div>`); setTimeout(() => user && enter(), 60000); return; } }
 await heartbeat(); clearInterval(hb); hb = setInterval(heartbeat, 30000);
 listenPresence(); listenRoom(); renderRoom();
}

async function onUser(u){
 user = u; profile = null; isAdmin = false; clearInterval(hb); if (unsubMsgs) unsubMsgs(); if (unsubPres) unsubPres(); unsubMsgs = unsubPres = null;
 if (mode !== 'admin') renderAuth();
}

async function boot(){
 const el = box(); if (!el || el.dataset.boot) return; el.dataset.boot = 1;
 if (!FB_CONFIG) { el.innerHTML = shell(`<div class="chauth"><p class="chinfo">${L('soon')}</p></div>${rulesBox()}`); return; }
 el.innerHTML = shell(`<p class="chempty">${L('loading')}</p>`);
 const [{ initializeApp }, A, F] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-firestore.js')]);
 const app = initializeApp(FB_CONFIG); const auth = A.getAuth(app); const db = F.getFirestore(app);
 A.setPersistence(auth, A.browserLocalPersistence).catch(()=>{});
 fb = { app, auth, db, A, F };
 el.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-room],[data-rep],[data-del],[data-ban]'); if (!t) return;
  const act = t.dataset.act;
  if (act === 'm-entry' || act === 'm-admin') { mode = act.slice(2); return renderAuth(); }
  if (act === 'leave') { if (user) await F.deleteDoc(F.doc(db, 'presence', user.uid)).catch(()=>{}); clearInterval(hb); if (unsubMsgs) unsubMsgs(); if (unsubPres) unsubPres(); unsubMsgs = unsubPres = null; profile = null; isAdmin = false; return renderAuth(); }
  if (t.dataset.room) { if (!ROOMS().includes(t.dataset.room)) return; room = t.dataset.room; heartbeat(); listenRoom(); return renderRoom(); }
  if (t.dataset.rep) { await F.updateDoc(F.doc(db, 'rooms', room, 'messages', t.dataset.rep), { reporters: F.arrayUnion(user.uid) }).catch(()=>{}); window.toast && toast(L('reported')); return; }
  if (t.dataset.del && isAdmin) { await F.deleteDoc(F.doc(db, 'rooms', room, 'messages', t.dataset.del)).catch(()=>{}); return; }
  if (t.dataset.ban && isAdmin) { if (confirm(L('ban') + ': ' + t.dataset.nick + '?')) await F.setDoc(F.doc(db, 'bans', t.dataset.ban), { nick: t.dataset.nick, at: F.serverTimestamp() }).catch(()=>{}); return; }
 });
 addEventListener('beforeunload', () => { if (user && profile) F.deleteDoc(F.doc(db, 'presence', user.uid)).catch(()=>{}); });
 A.onAuthStateChanged(auth, onUser);
}
const setVH = () => { const d = document.documentElement, vv = window.visualViewport; d.style.setProperty('--vh', Math.round(vv ? vv.height : innerHeight) + 'px'); const h = document.querySelector('header'); if (h && h.offsetHeight) d.style.setProperty('--hh', h.offsetHeight + 'px'); if (document.body.classList.contains('chatfs') && innerWidth <= 760) window.scrollTo(0, 0); };
setVH(); addEventListener('resize', setVH); if (window.visualViewport) { visualViewport.addEventListener('resize', setVH); visualViewport.addEventListener('scroll', setVH); }
window.chatBoot = boot;
window.chatRedraw = () => { const el = box(); if (!el || !el.dataset.boot) return; if (!FB_CONFIG) { el.innerHTML = shell(`<div class="chauth"><p class="chinfo">${L('soon')}</p></div>${rulesBox()}`); return; } if (!fb) return; if (profile) { const was = room; fixRoom(); if (room !== was) { heartbeat(); listenRoom(); } return renderRoom(); } renderAuth(); };
})();
