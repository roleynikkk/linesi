const paths = {
  feed: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8M8 12h8m-8 4h5"/>',
  chat: '<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H4l1.7-4.2A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 11.5h7"/>',
  tasks: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 2.5 2.5L16 9"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12a20 20 0 0 0 18 0m-9 1v2"/>',
  users: '<path d="M16 21v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v2m16 0v-2a3 3 0 0 0-2-2.8"/><circle cx="10" cy="8" r="3.4"/><path d="M17 4.8a3.4 3.4 0 0 1 0 6.4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 0 1 5.2.9c0 1.9-2.6 2.1-2.6 3.7m0 2.8h.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.8"/><path d="m15 15 4.2 4.2"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8m-8 11a2 2 0 0 0 4 0"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  settings: '<path d="M4 7h16M4 12h16M4 17h16"/><path stroke-width="4" d="M9 7h.1m6 5h.1m-5 5h.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  pen: '<path d="m4 20 4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Zm10.5-13 3 3"/>',
  pin: '<path d="M14.8 8.7 19 4.5l1 1-4.2 4.2 1.2 5-2 2-4-4-5 5m4-6-4-4 2-2 5 1Z"/>',
  megaphone: '<path d="m3 10 17-5v14L3 14v-4Zm4 5 2 5h3l-1-4m9-6h1m-1 4h1"/>',
  file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Zm0 0v7h7M8 14h8m-8 3h5"/>',
  clip: '<path d="m8 12 7.2-7.2a3 3 0 0 1 4.2 4.2L9 19.4a4 4 0 0 1-5.6-5.6l9.8-9.8m3 3L7.8 15.4a1 1 0 0 0 1.4 1.4l7.2-7.2"/>',
  like: '<path d="M7 10v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3Zm0 0 4-7c2 0 2.5 2 2 4l-.5 2H19a2 2 0 0 1 2 2.4l-1.3 7A2 2 0 0 1 17.8 20H7"/>',
  bookmark: '<path d="M6 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-4-6 4V5Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  send: '<path d="m21 3-7.5 18-2.7-7.8L3 10.5 21 3ZM10.8 13.2 21 3"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5h2m3 0h2"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>',
  board: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-16v16"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
};

const get = (id) => document.getElementById(id);
const main = get('main');
const dialog = get('dialog');
const storageKey = 'liniya-esi-demo-v1';
let data = seedData();
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) data = JSON.parse(saved);
} catch {}
initializeGroups(data);
let feedFilter = 'all';
let taskFilter = 'all';
let dealView = 'board';
let popover = '';
let toastTimer;
let restoreFocus;
let dragCard;
const openComments = new Set();
const belarusianRubles = new Intl.NumberFormat('ru-BY', { style: 'currency', currency: 'BYN', maximumFractionDigits: 2 });
const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' });
const heroFormat = new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' });

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
    return true;
  } catch {
    notify('Браузер не сохранил изменения после закрытия страницы');
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[sign]);
}
function icon(name, size = 20) {
  return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
}
function avatar(id, size = 36) {
  const person = people[id];
  return '<img class="avatar" src="assets/' + id + '.jpg" alt="" width="' + size + '" height="' + size + '" style="background:' + person.color + '">';
}
function route() {
  const [page, id] = location.hash.slice(1).split('/');
  return { page: Object.hasOwn(pages, page) ? page : 'feed', id };
}
function go(page, id) {
  const hash = '#' + page + (id ? '/' + id : '');
  if (location.hash === hash) render();
  else location.hash = hash;
}
function chatName(chat) {
  if (chat.taskId) return data.tasks.find((task) => task.id === chat.taskId)?.title || 'Чат задачи';
  return chat.name || people[chat.person].name;
}
function chatAvatar(chat, size = 38) {
  return chat.kind ? '<span class="group-avatar" style="width:' + size + 'px;height:' + size + 'px">' + icon(chat.taskId ? 'tasks' : 'users', size < 36 ? 17 : 20) + '</span>' : avatar(chat.person, size);
}
function clockTime() { return new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }); }
function plural(n, forms) {
  return forms[n % 100 >= 11 && n % 100 <= 14 ? 2 : n % 10 === 1 ? 0 : n % 10 >= 2 && n % 10 <= 4 ? 1 : 2];
}
function empty(message) { return '<div class="empty">' + message + '</div>'; }
function actionButton(label, symbol, action, classes = '', id = '') {
  return '<button type="button" class="btn ' + classes + '" data-action="' + action + '" data-id="' + id + '">' + icon(symbol, 17) + '<span>' + label + '</span></button>';
}
function iconButton(label, symbol, action, id = '', classes = '') {
  return '<button type="button" class="icon-btn ' + classes + '" title="' + label + '" aria-label="' + label + '" data-action="' + action + '" data-id="' + id + '">' + icon(symbol, 19) + '</button>';
}
function pageHead(title, description, actions = '') {
  return '<div class="page-head"><div><h1>' + title + '</h1><p>' + description + '</p></div><div class="page-actions">' + actions + '</div></div>';
}
function tabs(items, active, action) {
  return '<div class="tabs">' + items.map(([id, title]) => '<button type="button" data-action="' + action + '" data-id="' + id + '" class="' + (active === id ? 'selected' : '') + '" aria-pressed="' + (active === id) + '">' + title + '</button>').join('') + '</div>';
}

function sidebar(page) {
  const unread = data.chats.reduce((sum, chat) => sum + chat.unread, 0);
  const navLink = (key) => '<a href="#' + key + '" class="nav-link' + (page === key ? ' current' : '') + '"' + (page === key ? ' aria-current="page"' : '') + '>' + icon(pages[key].icon) + '<span>' + pages[key].name + '</span>' + (key === 'chats' && unread ? '<b class="nav-count">' + unread + '</b>' : '') + '</a>';
  get('sidebar').innerHTML = '<a class="brand" href="#feed"><span class="brand-icon">' + icon('layers', 23) + '</span><span>LINESI</span></a>' +
    '<div class="organization"><img src="assets/esi-logo.webp" alt="ЭЛЕКТРОСТРОЙИНВЕСТ" width="310" height="80"></div>' +
    '<nav class="nav"><div class="nav-heading">Рабочее пространство</div>' + ['feed', 'chats', 'tasks', 'crm'].map(navLink).join('') +
    '<div class="nav-divider"></div><div class="nav-heading">Компания</div>' + navLink('team') + '</nav>' +
    '<div class="sidebar-bottom"><button class="nav-link" data-action="about" type="button">' + icon('help') + '<span>О прототипе</span></button><div class="demo-status"><i></i> Демо-пространство</div></div>';
}

function topbar(page) {
  const unread = data.alerts.some((item) => !item.read);
  get('topbar').innerHTML = '<div class="top-inner"><div class="breadcrumbs">' + iconButton('Открыть меню', 'menu', 'open-nav', '', 'mobile-menu') +
    '<span>Рабочее пространство</span>' + icon('chevron', 13) + '<strong>' + pages[page].name + '</strong></div>' +
    '<div class="top-actions"><button type="button" class="search-trigger" data-action="search">' + icon('search', 18) + '<span>Поиск по порталу</span><kbd>Ctrl K</kbd></button>' +
    '<div class="popover-anchor"><button type="button" class="icon-btn notification" data-action="popover" data-id="alerts" aria-label="Уведомления" aria-expanded="' + (popover === 'alerts') + '">' + icon('bell', 21) + (unread ? '<i></i>' : '') + '</button>' + (popover === 'alerts' ? renderAlerts() : '') + '</div>' +
    '<span class="top-divider"></span><div class="popover-anchor"><button type="button" class="profile" data-action="popover" data-id="profile" aria-expanded="' + (popover === 'profile') + '">' + avatar('alex', 34) + '<span>Алексей Волков</span>' + icon('down', 14) + '</button>' +
    (popover === 'profile' ? '<div class="popover profile-menu"><strong>' + people.alex.name + '</strong><small>' + people.alex.role + '</small><a href="#team">' + icon('users', 17) + 'Сотрудники</a></div>' : '') + '</div></div></div>';
}
function renderAlerts() {
  return '<div class="popover alerts"><div class="popover-title"><strong>Уведомления</strong><button class="text-btn" data-action="read-all">Прочитать все</button></div>' +
    data.alerts.map((item) => '<button type="button" class="alert-row ' + (item.read ? '' : 'fresh') + '" data-action="read-alert" data-id="' + item.id + '">' + avatar(item.author, 32) + '<span>' + item.text + '<small>' + item.time + '</small></span></button>').join('') + '</div>';
}
function createMenu() {
  return '<div class="popover-anchor create-anchor"><button type="button" class="btn primary create-trigger" data-action="popover" data-id="create" aria-expanded="' + (popover === 'create') + '">' + icon('plus', 17) + 'Создать' + icon('down', 14) + '</button>' +
    (popover === 'create' ? '<div class="popover create-menu">' + actionButton('Запись в ленте', 'pen', 'new-post') + actionButton('Задачу', 'tasks', 'edit-task') + actionButton('Сделку', 'briefcase', 'edit-deal') + '</div>' : '') + '</div>';
}

function dateLabel(due) {
  if (!due) return 'Без срока';
  if (due === relativeDate()) return 'Сегодня';
  if (due === relativeDate(1)) return 'Завтра';
  return dateFormat.format(new Date(due + 'T12:00'));
}
function taskCheck(task) {
  const done = task.status === 'done';
  return '<button type="button" class="task-check' + (done ? ' checked' : '') + '" data-action="toggle-task" data-id="' + task.id + '" aria-label="' + (done ? 'Вернуть задачу в работу' : 'Завершить задачу') + '" aria-pressed="' + done + '">' + (done ? icon('check', 13) : '') + '</button>';
}
function todayCard(tasks) {
  return '<section class="panel side-panel"><div class="side-heading"><h2>' + icon('tasks', 19) + 'Мои задачи</h2><a class="inline-link" href="#tasks/mine">Все ' + icon('chevron', 14) + '</a></div>' +
    '<div class="side-caption">На сегодня</div><div class="today-list">' + (tasks.length ? tasks.slice(0, 4).map((task) =>
      '<div class="today-row">' + taskCheck(task) + '<button type="button" class="today-title ' + (task.status === 'done' ? 'done-title' : '') + '" data-action="edit-task" data-id="' + task.id + '">' +
      '<strong>' + escapeHtml(task.title) + '</strong><small>' + escapeHtml(task.project || 'Без проекта') + '</small></button>' +
      (task.status === 'active' ? '<span class="task-mark" title="В работе"></span>' : '') + '</div>').join('') : empty('На сегодня задач нет')) + '</div></section>';
}
function chatsCard() {
  return '<section class="panel side-panel"><div class="side-heading"><h2>' + icon('chat', 19) + 'Сообщения</h2><a class="inline-link" href="#chats">Все ' + icon('chevron', 14) + '</a></div><div class="quick-chats">' +
    sortedChats().slice(0, 3).map((chat) => '<a href="#chats/' + chat.id + '" class="quick-chat">' + chatAvatar(chat, 36) + '<span class="quick-chat-body"><strong>' + escapeHtml(chatName(chat)) + '</strong><small>' + escapeHtml(chat.messages.at(-1)?.text || 'Новый диалог') + '</small></span>' +
    '<span class="quick-detail"><small>' + (chat.messages.at(-1)?.time || '') + '</small>' + (chat.unread ? '<b class="chat-count">' + chat.unread + '</b>' : '') + '</span></a>').join('') + '</div></section>';
}
function postCard(post) {
  const isOpen = openComments.has(post.id);
  const likeCount = post.likes + Number(Boolean(post.liked));
  return '<article class="panel post" id="post-' + post.id + '"><div class="post-meta">' + avatar(post.author, 41) +
    '<div class="post-who"><strong>' + people[post.author].name + '</strong><small>' + escapeHtml(post.time) + '</small></div>' +
    (post.type === 'news' ? '<span class="post-type">' + icon('megaphone', 15) + 'Объявление</span>' : '') +
    iconButton(post.saved ? 'Убрать из сохранённых' : 'Сохранить запись', 'bookmark', 'bookmark', post.id, 'bookmark ' + (post.saved ? 'marked' : '')) + '</div>' +
    '<div class="post-content">' + (post.title ? '<h2>' + escapeHtml(post.title) + '</h2>' : '') + '<p>' + escapeHtml(post.text) + '</p>' +
    (post.file ? '<button type="button" class="attachment" data-action="download" data-id="' + post.id + '"><span class="file-icon">' + icon('file', 20) + '</span><span><strong>' + escapeHtml(post.file.name) + '</strong><small>Вложение</small></span>' + icon('download', 16) + '</button>' : '') + '</div>' +
    '<div class="post-actions"><button type="button" class="reaction ' + (post.liked ? 'reacted' : '') + '" aria-label="Нравится" aria-pressed="' + Boolean(post.liked) + '" data-action="like" data-id="' + post.id + '">' + icon('like', 18) + likeCount + '</button>' +
    '<button type="button" class="reaction" data-action="comments" data-id="' + post.id + '" aria-expanded="' + isOpen + '">' + icon('chat', 18) + (post.comments.length ? post.comments.length + ' ' + plural(post.comments.length, ['комментарий', 'комментария', 'комментариев']) : 'Комментировать') + '</button></div>' +
    (isOpen ? '<div class="comments">' + post.comments.map((comment) => '<div class="comment">' + avatar(comment.author, 28) + '<div><strong>' + people[comment.author].name + '</strong><p>' + escapeHtml(comment.text) + '</p></div></div>').join('') +
      '<form class="comment-form" data-form="comment" data-id="' + post.id + '"><input name="text" required maxlength="1000" aria-label="Комментарий" placeholder="Написать комментарий…"><button type="submit" class="icon-btn" title="Отправить" aria-label="Отправить">' + icon('send', 18) + '</button></form></div>' : '') + '</article>';
}
function renderFeed() {
  const todaysTasks = data.tasks.filter((task) => task.due === relativeDate() && taskParticipants(task).assignees.includes('alex'));
  const open = todaysTasks.filter((task) => task.status !== 'done').length;
  const posts = data.posts.filter((post) => feedFilter === 'all' || (feedFilter === 'news' ? post.type === 'news' : post.saved));
  return pageHead('Лента новостей', 'Объявления, планы по объектам и обсуждения', createMenu()) +
    '<section class="hero"><div class="hero-copy"><div class="hero-date">' + icon('calendar', 16) + '<span>' + heroFormat.format(new Date()) + '</span></div><h2>Добрый день, Алексей!</h2>' +
    '<p>' + (open ? 'У вас ' + open + ' ' + plural(open, ['задача', 'задачи', 'задач']) + ' на сегодня' : 'На сегодня открытых задач нет') + '</p><a href="#tasks/mine">Мои задачи ' + icon('arrow', 16) + '</a></div></section>' +
    '<div class="feed-layout"><div class="feed-main">' + tabs([['all', 'Все записи'], ['news', 'Объявления'], ['saved', 'Сохранённое']], feedFilter, 'feed-filter') +
    '<section class="panel composer"><div class="compose-top">' + avatar('alex', 39) + '<button type="button" class="compose-field" data-action="new-post">Что нового в команде?</button></div><div class="compose-actions">' +
    actionButton('Запись', 'pen', 'new-post', 'compose-btn') + actionButton('Объявление', 'megaphone', 'new-post', 'compose-btn', 'news') + '</div></section>' +
    (posts.length ? posts.map(postCard).join('') : '<div class="panel">' + empty('Здесь появятся ваши сохранённые записи') + '</div>') + '</div>' +
    '<aside class="feed-side">' + todayCard(todaysTasks) + chatsCard() + '</aside></div>';
}

function renderTasks(id) {
  const tasks = taskFilter === 'mine' ? data.tasks.filter((task) => Object.values(taskParticipants(task)).some((ids) => ids.includes('alex'))) :
    taskFilter === 'all' ? data.tasks : data.tasks.filter((task) => task.status === taskFilter);
  const isList = id === 'list' || id === 'mine';
  const head = pageHead('Задачи', 'Поручения, сроки и ответственные', actionButton('Новая задача', 'plus', 'edit-task', 'primary')) + taskToolbar(isList);
  if (!isList) return head + '<div id="task-board">' + renderTaskBoard(tasks) + '</div>';
  return head +
    tabs([['all', 'Все задачи'], ['mine', 'Мои'], ['planned', 'К выполнению'], ['active', 'В работе'], ['done', 'Готово']], taskFilter, 'task-filter') +
    '<section class="panel table-panel">' + (tasks.length ? '<table class="data-table task-table"><thead><tr><th scope="col">Задача</th><th scope="col">Участники</th><th scope="col">Срок</th><th scope="col">Статус</th></tr></thead><tbody>' +
      tasks.map((task) => '<tr><td><div class="task-cell">' + taskCheck(task) + '<button type="button" class="row-title ' + (task.status === 'done' ? 'done-title' : '') + '" data-action="edit-task" data-id="' + task.id + '"><strong>' + escapeHtml(task.title) + '</strong><small>' + escapeHtml(task.project || 'Без проекта') + '</small></button>' + iconButton('Чат задачи', 'chat', 'task-chat', task.id, 'table-chat') + '</div></td>' +
      '<td>' + taskParticipantSummary(task) + '</td><td><span class="' + (task.status !== 'done' && task.due && task.due < relativeDate() ? 'overdue' : '') + '">' + dateLabel(task.due) + '</span></td><td><span class="status ' + task.status + '">' + statusLabels[task.status] + '</span></td></tr>').join('') +
      '</tbody></table>' : empty('Нет задач в этой категории')) + '</section>';
}

function sortedChats() {
  return [...data.chats].sort((a, b) => {
    const priority = Number(Boolean(b.updated)) - Number(Boolean(a.updated));
    return priority || (b.updated || 0) - (a.updated || 0);
  });
}
function renderChats(id) {
  const taskChats = id === 'tasks' || id?.startsWith('task-');
  const chats = taskChats ? sortedChats().filter((chat) => chat.taskId) : sortedChats();
  const active = chats.find((chat) => chat.id === id) || chats[0];
  const title = taskChats ? 'Чаты задач' : 'Чаты';
  const controls = taskChats ? '<a class="btn secondary" href="#chats">' + icon('back', 16) + 'Все чаты</a>' :
    actionButton('Новый чат', 'plus', 'new-chat', 'primary');
  const head = pageHead(title, 'Общение внутри команды', controls);
  if (!active) return head + '<div class="panel">' + empty('Откройте чат из карточки задачи в «Моём плане»') +
    '<div class="task-chat-empty"><a class="btn primary" href="#tasks">Мой план</a></div></div>';
  return head +
    '<section class="panel messenger ' + (id && id !== 'tasks' ? 'chat-is-open' : '') + '"><div class="chat-list"><div class="chat-list-head"><span>Диалоги</span><div>' +
    iconButton('Настроить группы', 'settings', 'manage-groups', 'chats') + iconButton('Добавить группу', 'plus', 'edit-chat-group') + '</div></div>' +
    renderChatGroups(chats, active) + '</div>' +
    '<div class="conversation"><div class="conversation-head"><a href="' + (taskChats ? '#chats/tasks' : '#chats') + '" class="mobile-back icon-btn" aria-label="К списку чатов">' + icon('back') + '</a>' + chatAvatar(active, 38) +
    '<div class="conversation-info"><strong>' + escapeHtml(chatName(active)) + '</strong><small>' + (active.taskId ? 'Чат задачи' : active.kind === 'group' ? Object.keys(people).length + ' участников' : people[active.person].role) + '</small></div>' +
    (active.taskId ? iconButton('Открыть задачу', 'tasks', 'edit-task', active.taskId) : '') + iconButton('Переместить в группу', 'folder', 'move-chat', active.id) + '</div>' +
    '<div class="message-area">' + (active.messages.length ? '<div class="message-day">Сегодня</div>' + active.messages.map((message) =>
      '<div class="message ' + (message.author === 'alex' ? 'outgoing' : '') + '">' + (message.author === 'alex' ? '' : avatar(message.author, 30)) + '<div class="bubble">' +
      (active.kind && message.author !== 'alex' ? '<strong>' + people[message.author].name + '</strong>' : '') +
      '<p>' + escapeHtml(message.text) + '</p><small>' + message.time + '</small></div></div>').join('') : empty('Напишите первое сообщение')) + '</div>' +
    '<form class="chat-form" data-form="message" data-id="' + active.id + '"><input name="text" placeholder="Написать сообщение…" aria-label="Сообщение" required maxlength="2500"><button type="submit" class="btn primary send-btn" title="Отправить" aria-label="Отправить">' + icon('send', 19) + '</button></form></div></section>';
}

function dealCard(deal) {
  return '<button type="button" class="deal-card" draggable="true" data-drag-kind="crm" data-drag-id="' + deal.id + '" data-action="edit-deal" data-id="' + deal.id + '"><strong>' + escapeHtml(deal.title) + '</strong><small>' + escapeHtml(deal.company) + '</small>' +
    '<span class="deal-bottom"><b>' + belarusianRubles.format(deal.value) + '</b>' + avatar(deal.owner, 26) + '</span></button>';
}
function renderCrm() {
  const inProgress = data.deals.filter((deal) => deal.stage !== 'won');
  return pageHead('CRM', 'Сделки и работа с клиентами', actionButton('Новая сделка', 'plus', 'edit-deal', 'primary')) +
    '<div class="crm-toolbar"><div><strong>Воронка продаж</strong><small>' + inProgress.length + ' ' + plural(inProgress.length, ['сделка', 'сделки', 'сделок']) + ' в работе · ' + belarusianRubles.format(inProgress.reduce((sum, deal) => sum + deal.value, 0)) + '</small></div>' +
    '<div class="view-switch">' + actionButton('Доска', 'board', 'deal-view', dealView === 'board' ? 'active-view' : '', 'board') + actionButton('Список', 'list', 'deal-view', dealView === 'list' ? 'active-view' : '', 'list') + '</div></div>' +
    (dealView === 'board' ? '<div class="kanban">' + Object.entries(stages).map(([key, stage]) => {
      const deals = data.deals.filter((deal) => deal.stage === key);
      return '<section class="stage" data-drop-kind="crm" data-drop-id="' + key + '" aria-label="' + stage.name + '"><div class="stage-header ' + stage.color + '"><i></i><h2>' + stage.name + '</h2><small>' + deals.length + '</small>' + iconButton('Добавить сделку', 'plus', 'new-deal-stage', key) + '</div><div class="stage-total">' +
       belarusianRubles.format(deals.reduce((sum, deal) => sum + deal.value, 0)) + '</div><div class="stage-cards">' + (deals.length ? deals.map(dealCard).join('') : '<p class="stage-empty">Сделок пока нет</p>') + '</div></section>';
    }).join('') + '</div>' : '<div class="panel table-panel"><table class="data-table"><thead><tr><th scope="col">Сделка</th><th scope="col">Сумма</th><th scope="col">Ответственный</th><th scope="col">Этап</th></tr></thead><tbody>' +
      data.deals.map((deal) => '<tr><td><button type="button" class="row-title" data-action="edit-deal" data-id="' + deal.id + '"><strong>' + escapeHtml(deal.title) + '</strong><small>' + escapeHtml(deal.company) + '</small></button></td><td>' + belarusianRubles.format(deal.value) + '</td><td><span class="table-person">' + avatar(deal.owner, 28) + people[deal.owner].name + '</span></td><td><span class="status ' + stages[deal.stage].color + '">' + stages[deal.stage].name + '</span></td></tr>').join('') + '</tbody></table></div>');
}

function renderTeam() {
  return pageHead('Сотрудники', 'Команда ОДО «ЭЛЕКТРОСТРОЙИНВЕСТ»') + '<div class="team-grid">' +
    Object.entries(people).map(([id, person]) => '<article class="panel team-card">' + avatar(id, 54) + '<div><h2>' + person.name + '</h2><p>' + person.role + '</p><small>' + person.dept + '</small></div>' +
    (id !== 'alex' ? iconButton('Написать сотруднику', 'chat', 'open-person-chat', id) : '<span class="team-you">Вы</span>') + '</article>').join('') + '</div>';
}

function render() {
  const { page, id } = route();
  document.title = pages[page].name + ' · LINESI';
  sidebar(page);
  topbar(page);
  const views = { feed: renderFeed, tasks: renderTasks, chats: renderChats, crm: renderCrm, team: renderTeam };
  const boardScroll = main.querySelector('.task-board')?.scrollLeft;
  const chatScroll = main.querySelector('.chat-list')?.scrollTop;
  main.innerHTML = views[page](id);
  if (boardScroll) main.querySelector('.task-board')?.scrollTo(boardScroll, 0);
  if (chatScroll) main.querySelector('.chat-list')?.scrollTo(0, chatScroll);
  const messages = main.querySelector('.message-area');
  if (messages) messages.scrollTop = messages.scrollHeight;
}
function onRoute() {
  document.body.classList.remove('nav-open');
  popover = '';
  if (dialog.open) dialog.close();
  const { page, id } = route();
  if (page === 'tasks') taskFilter = id === 'mine' ? 'mine' : 'all';
  if (page === 'chats') {
    const chat = data.chats.find((entry) => entry.id === id);
    if (chat) collapsedChatGroups.delete(chat.group || '');
    if (chat?.unread) {
      chat.unread = 0;
      save();
    }
  }
  if (page === 'feed') feedFilter = 'all';
  render();
  window.scrollTo(0, 0);
  if (page === 'feed' && id) get('post-' + id)?.scrollIntoView({ block: 'center' });
}

function openDialog(title, content) {
  popover = '';
  if (!dialog.open) {
    const origin = document.activeElement;
    const { action, id = '' } = origin.dataset;
    restoreFocus = action ? '[data-action="' + CSS.escape(action) + '"]' + (id ? '[data-id="' + CSS.escape(id) + '"]' : '') : '';
  }
  dialog.innerHTML = '<div class="dialog-head"><h2>' + title + '</h2>' + iconButton('Закрыть', 'close', 'close-dialog') + '</div>' + content;
  render();
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('input:not([type=hidden]), textarea, select')?.focus();
}
function closeDialog() { if (dialog.open) dialog.close(); }
function options(entries, selected) {
  return Object.entries(entries).map(([key, label]) => '<option value="' + key + '"' + (key === selected ? ' selected' : '') + '>' + escapeHtml(label) + '</option>').join('');
}
const ownerOptions = Object.fromEntries(Object.entries(people).map(([id, person]) => [id, person.name]));
function formFooter(label) {
  return '<div class="dialog-foot"><button type="button" class="btn secondary" data-action="close-dialog">Отмена</button><button type="submit" class="btn primary">' + label + '</button></div>';
}
function field(label, html) { return '<label class="field"><span>' + label + '</span>' + html + '</label>'; }
function textInput(name, value = '', more = '') {
  return '<input name="' + name + '" type="text" value="' + escapeHtml(value) + '" ' + more + '>';
}
function postEditor(kind) {
  openDialog(kind === 'news' ? 'Новое объявление' : 'Новая запись',
    '<form class="editor" data-form="post"><input type="hidden" name="type" value="' + (kind === 'news' ? 'news' : 'post') + '">' +
    field('Заголовок', textInput('title', '', 'maxlength="120" placeholder="Необязательно"')) +
    field('Текст', '<textarea name="text" required maxlength="4000" rows="5" placeholder="Расскажите команде…"></textarea>') +
    field('Вложение до 1 МБ', '<input type="file" name="file">') + '<div class="form-error" role="alert"></div>' + formFooter('Опубликовать') + '</form>');
}
function taskEditor(id, group = '') {
  const task = data.tasks.find((item) => item.id === id);
  openDialog(task ? 'Редактировать задачу' : 'Новая задача', '<form class="editor" data-form="task" data-id="' + (task?.id || '') + '">' +
    field('Название', textInput('title', task?.title, 'required maxlength="120"')) +
    field('Проект', textInput('project', task?.project, 'maxlength="80" placeholder="Необязательно"')) +
    field('Описание', '<textarea name="description" maxlength="2000" rows="3">' + escapeHtml(task?.description) + '</textarea>') +
    '<div class="field-row">' + field('Срок', '<input type="date" name="due" value="' + (task ? task.due : relativeDate()) + '">') +
    field('Статус', '<select name="status">' + options(statusLabels, task?.status || 'planned') + '</select>') + '</div>' +
    field('Группа в «Моём плане»', groupSelect('tasks', task?.group ?? group)) +
    taskRolePicker(task) +
    (task ? actionButton('Чат задачи', 'chat', 'task-chat', 'secondary', task.id) : '') + formFooter(task ? 'Сохранить' : 'Создать задачу') + '</form>');
  bindTaskRolePicker(dialog.querySelector('form'));
}
function taskParticipantSummary(task) {
  const participants = taskParticipants(task);
  return '<div class="task-participant-summary">' + Object.entries(participants).filter(([, ids]) => ids.length).map(([role, ids]) =>
    '<div><strong>' + taskRoleHeadings[role] + '</strong><span>' + ids.map((id) => escapeHtml(people[id].name)).join(', ') + '</span></div>'
  ).join('') + '</div>';
}
function dealEditor(id, stage) {
  const deal = data.deals.find((item) => item.id === id);
  openDialog(deal ? 'Редактировать сделку' : 'Новая сделка', '<form class="editor" data-form="deal" data-id="' + (deal?.id || '') + '">' +
    field('Название сделки', textInput('title', deal?.title, 'required maxlength="120"')) +
    field('Компания', textInput('company', deal?.company, 'required maxlength="100"')) +
    field('Сумма, BYN', '<input type="number" name="value" min="0" max="999999999999" step="0.01" required value="' + (deal?.value ?? '') + '">') +
    '<div class="field-row">' + field('Ответственный', '<select name="owner">' + options(ownerOptions, deal?.owner || 'alex') + '</select>') +
    field('Этап', '<select name="stage">' + options(Object.fromEntries(Object.entries(stages).map(([key, value]) => [key, value.name])), deal?.stage || stage || 'new') + '</select>') +
    '</div>' + formFooter(deal ? 'Сохранить' : 'Создать сделку') + '</form>');
}
function newChat() {
  openDialog('Новый чат', '<div class="directory">' + Object.entries(people).filter(([id]) => id !== 'alex').map(([id, person]) =>
    '<button type="button" class="directory-row" data-action="open-person-chat" data-id="' + id + '">' + avatar(id, 36) + '<span><strong>' + person.name + '</strong><small>' + person.role + '</small></span>' + icon('chevron', 15) + '</button>').join('') + '</div>');
}
function openPersonChat(id) {
  if (!data.chats.some((entry) => entry.id === id)) {
    data.chats.unshift({ id, person: id, unread: 0, messages: [] });
    save();
  }
  closeDialog();
  go('chats', id);
}
function search() {
  openDialog('Поиск по порталу', '<div class="search-dialog"><label class="search-input">' + icon('search', 19) + '<input id="search-input" placeholder="Название, сотрудник или ключевое слово" aria-label="Поисковый запрос" autocomplete="off"></label><div id="results"></div></div>');
  searchResults('');
}
function searchResults(value) {
  const query = value.trim().toLocaleLowerCase('ru');
  const links = Object.entries(pages).map(([key, page]) => ({ title: page.name, category: 'Раздел', href: '#' + key }));
  const records = query ? [
    ...links,
    ...data.posts.map((post) => ({ title: post.title || post.text.slice(0, 60), text: post.text, category: 'Лента', href: '#feed/' + post.id })),
    ...data.tasks.map((task) => ({ title: task.title, text: task.project, category: 'Задача', action: 'edit-task', id: task.id })),
    ...data.deals.map((deal) => ({ title: deal.title, text: deal.company, category: 'Сделка', action: 'edit-deal', id: deal.id })),
    ...data.chats.map((chat) => ({ title: chatName(chat), text: chat.messages.map((message) => message.text).join(' '), category: 'Чат', href: '#chats/' + chat.id })),
    ...Object.entries(people).filter(([id]) => id !== 'alex').map(([id, person]) => ({ title: person.name, text: person.role, category: 'Сотрудник', action: 'open-person-chat', id })),
  ].filter((item) => (item.title + ' ' + (item.text || '')).toLocaleLowerCase('ru').includes(query)) : links;
  get('results').innerHTML = records.slice(0, 12).map((item) => {
    const body = '<span>' + escapeHtml(item.title) + '</span><small>' + item.category + '</small>';
    return item.href ? '<a class="result" data-action="search-link" href="' + item.href + '">' + body + '</a>' :
      '<button type="button" class="result" data-action="' + item.action + '" data-id="' + item.id + '">' + body + '</button>';
  }).join('') || empty('Ничего не найдено');
}
function notify(message) {
  const toast = get('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
}
function toggleTask(id) {
  const task = data.tasks.find((item) => item.id === id);
  if (task.status === 'done') task.status = task.previousStatus || 'active';
  else {
    task.previousStatus = task.status;
    task.status = 'done';
  }
  save();
  render();
  main.querySelector('[data-action="toggle-task"][data-id="' + id + '"]')?.focus({ preventScroll: true });
}
function download(id) {
  const file = data.posts.find((post) => post.id === id)?.file;
  if (!file) return;
  const source = file.url || URL.createObjectURL(new Blob([file.text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = source;
  link.download = file.name;
  link.click();
  if (!file.url) setTimeout(() => URL.revokeObjectURL(source), 1000);
}
function markAlert(id) {
  const alert = data.alerts.find((item) => item.id === id);
  alert.read = true;
  popover = '';
  save();
  go(alert.page, alert.target);
}
function postInteraction(action, id) {
  const post = data.posts.find((item) => item.id === id);
  if (action === 'comments') {
    if (openComments.has(id)) openComments.delete(id);
    else openComments.add(id);
  } else {
    const key = action === 'bookmark' ? 'saved' : 'liked';
    post[key] = !post[key];
    save();
  }
  render();
  main.querySelector('[data-action="' + action + '"][data-id="' + id + '"]')?.focus({ preventScroll: true });
}

document.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeDialog();
  }
  const control = event.target.closest('[data-action]');
  if (control) {
    const { action, id } = control.dataset;
    switch (action) {
      case 'open-nav': document.body.classList.add('nav-open'); break;
      case 'close-nav': document.body.classList.remove('nav-open'); break;
      case 'popover': popover = popover === id ? '' : id; render(); break;
      case 'read-all': data.alerts.forEach((item) => { item.read = true; }); save(); render(); break;
      case 'read-alert': markAlert(id); break;
      case 'feed-filter': feedFilter = id; render(); break;
      case 'task-filter': taskFilter = id; render(); break;
      case 'deal-view': dealView = id; render(); break;
      case 'new-post': postEditor(id); break;
      case 'edit-task': taskEditor(id); break;
      case 'add-task-to-group': taskEditor('', id); break;
      case 'task-chat': openTaskChat(id); break;
      case 'manage-groups': groupManager(id); break;
      case 'edit-task-group': groupEditor('tasks', id); break;
      case 'edit-chat-group': groupEditor('chats', id); break;
      case 'move-chat': moveChatEditor(id); break;
      case 'confirm-delete-group': confirmGroupDeletion(control.dataset.kind, id); break;
      case 'group-order': moveGroup(control.dataset.kind, id, control.dataset.direction); break;
      case 'toggle-chat-group':
        if (collapsedChatGroups.has(id)) collapsedChatGroups.delete(id);
        else collapsedChatGroups.add(id);
        render();
        main.querySelector('[data-action="toggle-chat-group"][data-id="' + id + '"]')?.focus({ preventScroll: true });
        break;
      case 'toggle-task': toggleTask(id); break;
      case 'edit-deal': dealEditor(id); break;
      case 'new-deal-stage': dealEditor('', id); break;
      case 'new-chat': newChat(); break;
      case 'open-person-chat': openPersonChat(id); break;
      case 'search': search(); break;
      case 'search-link': closeDialog(); break;
      case 'close-dialog': closeDialog(); break;
      case 'download': download(id); break;
      case 'bookmark':
      case 'like':
      case 'comments': postInteraction(action, id); break;
      case 'about': openDialog('О прототипе', '<div class="about"><p>LINESI — рабочий портал ОДО «ЭЛЕКТРОСТРОЙИНВЕСТ» для общения, задач по объектам и работы с заявками клиентов.</p><p>Сотрудники, объекты и заявки в демо вымышлены. Изменения сохраняются в этом браузере.</p></div>'); break;
    }
    return;
  }
  if (popover && !event.target.closest('.popover')) {
    popover = '';
    render();
  }
});
document.addEventListener('input', (event) => {
  if (event.target.id === 'search-input') searchResults(event.target.value);
  if (event.target.validity?.customError) event.target.setCustomValidity('');
});
main.addEventListener('change', (event) => {
  if (event.target.id !== 'plan-filter') return;
  taskFilter = event.target.value;
  render();
  get('plan-filter').focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    search();
  }
  if (event.key === 'Escape' && popover) {
    popover = '';
    render();
  }
});
dialog.addEventListener('close', () => {
  if (restoreFocus) document.querySelector(restoreFocus)?.focus({ preventScroll: true });
});

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, url: reader.result });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
function newId() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }

document.addEventListener('submit', async (event) => {
  const form = event.target;
  const { form: kind, id } = form.dataset;
  if (!kind) return;
  event.preventDefault();
  const formData = new FormData(form);
  const values = Object.fromEntries(formData);
  if (kind === 'task') {
    values.participants = Object.fromEntries(Object.keys(taskRoles).map((role) => {
      delete values[role];
      return [role, formData.getAll(role)];
    }));
    if (!values.participants.assignees.length) {
      get('task-role-error').textContent = 'Выберите хотя бы одного исполнителя.';
      form.querySelector('[data-pick-role="assignees"]').focus();
      return;
    }
  }
  for (const [key, value] of Object.entries(values)) {
    if (typeof value !== 'string') continue;
    values[key] = value.trim();
    if (!values[key] && form.elements[key]?.required) {
      form.elements[key].setCustomValidity('Заполните это поле');
      form.elements[key].reportValidity();
      return;
    }
  }
  if (kind === 'post') {
    const attachment = values.file;
    let file;
    if (attachment?.size) {
      const error = form.querySelector('.form-error');
      if (attachment.size > 1024 * 1024) {
        error.textContent = 'Выберите файл размером до 1 МБ';
        return;
      }
      const submit = form.querySelector('[type="submit"]');
      submit.disabled = true;
      try {
        file = await readFile(attachment);
      } catch {
        error.textContent = 'Не удалось прочитать файл. Выберите его снова.';
        submit.disabled = false;
        return;
      }
      if (!dialog.open || !form.isConnected) return;
    }
    data.posts.unshift({ ...values, file, id: newId(), author: 'alex', time: new Date().toLocaleString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), likes: 0, comments: [] });
    const persisted = save();
    if (file && !persisted) {
      data.posts.shift();
      form.querySelector('.form-error').textContent = 'Не удалось сохранить вложение. Попробуйте файл меньшего размера.';
      form.querySelector('[type="submit"]').disabled = false;
      return;
    }
    feedFilter = 'all';
    closeDialog();
    go('feed');
    if (persisted) notify('Запись опубликована');
    return;
  }
  if (kind === 'group' || kind === 'delete-group') {
    saveGroupForm(form, values);
    return;
  }
  if (kind === 'move-chat') {
    closeDialog();
    assignGroup('chats', id, values.group);
    return;
  }
  if (kind === 'task' || kind === 'deal') {
    const items = kind === 'task' ? data.tasks : data.deals;
    if (kind === 'deal') values.value = Number(values.value);
    const existing = items.find((item) => item.id === id);
    if (existing) {
      Object.assign(existing, values);
      if (kind === 'task') delete existing.owner;
    } else {
      items.unshift({ ...values, id: newId() });
    }
    closeDialog();
    const persisted = save();
    const page = route().page;
    if (kind === 'task' && (page === 'tasks' || (existing && page === 'chats'))) {
      if (!existing) taskFilter = 'all';
      render();
    } else {
      go(kind === 'task' ? 'tasks' : 'crm');
    }
    if (persisted) notify(existing ? 'Изменения сохранены' : kind === 'task' ? 'Задача создана' : 'Сделка создана');
    return;
  }
  if (kind === 'comment') {
    data.posts.find((post) => post.id === id).comments.push({ author: 'alex', text: values.text });
    save();
    render();
    main.querySelector('form[data-id="' + id + '"] input')?.focus({ preventScroll: true });
  }
  if (kind === 'message') {
    const chat = data.chats.find((item) => item.id === id);
    chat.messages.push({ author: 'alex', text: values.text, time: clockTime() });
    chat.unread = 0;
    chat.updated = Date.now();
    save();
    if (route().id !== id) go('chats', id);
    else render();
    requestAnimationFrame(() => main.querySelector('.chat-form input')?.focus({ preventScroll: true }));
  }
});

main.addEventListener('dragstart', (event) => {
  const card = event.target.closest('[data-drag-kind]');
  if (!card) return;
  dragCard = { kind: card.dataset.dragKind, id: card.dataset.dragId };
  event.dataTransfer.setData('text/plain', dragCard.id);
  event.dataTransfer.effectAllowed = 'move';
});
main.addEventListener('dragover', (event) => {
  const target = event.target.closest('[data-drop-kind]');
  if (target && target.dataset.dropKind === dragCard?.kind) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    target.classList.add('drag-over');
  }
});
main.addEventListener('dragleave', (event) => {
  const target = event.target.closest('[data-drop-kind]');
  if (target && !target.contains(event.relatedTarget)) target.classList.remove('drag-over');
});
function clearDrag() {
  dragCard = undefined;
  main.querySelectorAll('.drag-over').forEach((target) => target.classList.remove('drag-over'));
}
main.addEventListener('dragend', clearDrag);
main.addEventListener('drop', (event) => {
  const target = event.target.closest('[data-drop-kind]');
  if (!target || target.dataset.dropKind !== dragCard?.kind) return;
  event.preventDefault();
  const { kind, id } = dragCard;
  clearDrag();
  if (kind !== 'crm') {
    assignGroup(kind, id, target.dataset.dropId);
    return;
  }
  const deal = data.deals.find((item) => item.id === id);
  if (deal && deal.stage !== target.dataset.dropId) {
    deal.stage = target.dataset.dropId;
    const persisted = save();
    render();
    if (persisted) notify('Этап сделки обновлён');
  }
});

window.addEventListener('hashchange', onRoute);
onRoute();
