const ungrouped = { id: '', name: 'Без группы', color: 'blue' };
const collapsedChatGroups = new Set();

function groupsFor(kind) {
  return kind === 'tasks' ? data.taskGroups : data.chatGroups;
}
function groupStyle(group) {
  const { value, ink } = groupColors[group.color];
  return '--group-color:' + value + ';--group-ink:' + ink;
}
function groupSelect(kind, selected) {
  const names = Object.fromEntries([ungrouped, ...groupsFor(kind)].map((group) => [group.id, group.name]));
  return '<select name="group">' + options(names, selected || '') + '</select>';
}

function taskToolbar(isList) {
  const link = (href, title, glyph, selected) => '<a href="#' + href + '" class="btn' + (selected ? ' active-view' : '') + '"' +
    (selected ? ' aria-current="page"' : '') + '>' + icon(glyph, 17) + title + '</a>';
  return '<div class="plan-toolbar"><nav class="view-switch" aria-label="Вид задач">' +
    link('tasks', 'Мой план', 'board', !isList) + link('tasks/list', 'Список', 'list', isList) + '</nav>' +
    (isList ? '' : '<div class="plan-tools"><select id="plan-filter" aria-label="Фильтр задач">' +
      options({ all: 'Все задачи', mine: 'Мои', ...statusLabels }, taskFilter) + '</select>' +
      '<a href="#chats/tasks" class="btn secondary">' + icon('chat', 17) + 'Чаты задач</a>' +
      actionButton('Группы', 'settings', 'manage-groups', 'secondary', 'tasks') + '</div>') + '</div>';
}
function renderTaskBoard(tasks) {
  return '<div class="task-board" tabindex="0" aria-label="Мой план">' + [...data.taskGroups, ungrouped].map((group) => {
    const entries = tasks.filter((task) => (task.group || '') === group.id);
    return '<section class="plan-column" data-drop-kind="tasks" data-drop-id="' + group.id + '" style="' + groupStyle(group) + '">' +
      '<div class="plan-column-head"><h2 title="' + escapeHtml(group.name) + '">' + escapeHtml(group.name) + '</h2><span>' + entries.length + '</span>' +
      (group.id ? iconButton('Настроить группу', 'settings', 'edit-task-group', group.id) : '') + '</div>' +
      '<button type="button" class="plan-add-task" data-action="add-task-to-group" data-id="' + group.id + '" title="Добавить задачу" aria-label="Добавить задачу в группу «' + escapeHtml(group.name) + '»">' +
      icon('plus', 17) + '</button><div class="plan-cards">' + (entries.length ? entries.map(taskPlanCard).join('') : '<p class="plan-empty">Нет задач</p>') + '</div></section>';
  }).join('') + '<button type="button" class="plan-add-group" data-action="edit-task-group">' + icon('plus', 18) + 'Добавить группу</button></div>';
}
function taskPlanCard(task) {
  let dueClass = 'neutral';
  if (task.status !== 'done' && task.due) {
    dueClass = task.due < relativeDate() ? 'late' : task.due === relativeDate() ? 'today' : '';
  }
  const count = data.chats.find((chat) => chat.taskId === task.id)?.messages.length || 0;
  return '<article class="plan-card" draggable="true" data-drag-kind="tasks" data-drag-id="' + task.id + '"><div class="plan-card-title">' +
    taskCheck(task) + '<button type="button" class="row-title ' + (task.status === 'done' ? 'done-title' : '') + '" data-action="edit-task" data-id="' + task.id +
    '"><strong>' + escapeHtml(task.title) + '</strong></button></div>' +
    (task.project ? '<small class="plan-project">' + escapeHtml(task.project) + '</small>' : '') +
    '<span class="plan-due ' + dueClass + '">' + icon('calendar', 13) + dateLabel(task.due) + '</span>' +
    '<div class="plan-card-foot">' + taskParticipantAvatars(task) + '<span class="plan-card-status">' +
    statusLabels[task.status] + '</span><button type="button" class="plan-chat" data-action="task-chat" data-id="' + task.id +
    '" title="Чат задачи" aria-label="Чат задачи">' + icon('chat', 16) + (count || '') + '</button></div></article>';
}

function taskParticipantAvatars(task) {
  const rolesByPerson = new Map();
  Object.entries(taskParticipants(task)).forEach(([role, ids]) => ids.forEach((id) => {
    const roles = rolesByPerson.get(id) || [];
    roles.push(taskRoles[role].toLowerCase());
    rolesByPerson.set(id, roles);
  }));
  const entries = [...rolesByPerson];
  const describe = ([id, roles]) => escapeHtml(people[id].name + ' — ' + roles.join(', '));
  return '<div class="plan-participants">' + entries.slice(0, 3).map((entry) =>
    '<span title="' + describe(entry) + '" aria-label="' + describe(entry) + '" role="img">' + avatar(entry[0], 23) + '</span>').join('') +
    (entries.length > 3 ? '<span class="plan-participants-more" title="' + entries.slice(3).map(describe).join('; ') + '">+' + (entries.length - 3) + '</span>' : '') + '</div>';
}

function chatRow(chat, active) {
  return '<a href="#chats/' + chat.id + '" class="chat-row ' + (chat.id === active.id ? 'active-chat' : '') +
    '" draggable="true" data-drag-kind="chats" data-drag-id="' + chat.id + '"' + (chat.id === active.id ? ' aria-current="true"' : '') + '>' +
    chatAvatar(chat, 36) + '<span class="quick-chat-body"><strong>' + escapeHtml(chatName(chat)) + '</strong><small>' +
    escapeHtml(chat.messages.at(-1)?.text || (chat.taskId ? 'Чат задачи' : 'Новый диалог')) + '</small></span>' +
    '<span class="quick-detail"><small>' + (chat.messages.at(-1)?.time || '') + '</small>' + (chat.unread ? '<b class="chat-count">' + chat.unread + '</b>' : '') + '</span></a>';
}
function renderChatGroups(chats, active) {
  return [...data.chatGroups, ungrouped].map((group) => {
    const entries = chats.filter((chat) => (chat.group || '') === group.id);
    const expanded = !collapsedChatGroups.has(group.id);
    const unread = entries.reduce((total, chat) => total + chat.unread, 0);
    return '<section class="chat-group" data-drop-kind="chats" data-drop-id="' + group.id + '" style="' + groupStyle(group) + '"><div class="chat-group-heading">' +
      '<button type="button" class="chat-group-toggle" aria-expanded="' + expanded + '" data-action="toggle-chat-group" data-id="' + group.id + '">' +
      icon(expanded ? 'down' : 'chevron', 13) + '<i></i><strong>' + escapeHtml(group.name) + '</strong><small>' + entries.length + '</small>' +
      (unread ? '<span class="chat-count">' + unread + '</span>' : '') + '</button>' +
      (group.id ? iconButton('Настроить группу', 'settings', 'edit-chat-group', group.id) : '') + '</div>' +
      (expanded ? '<div class="chat-group-rows">' + (entries.length ? entries.map((chat) => chatRow(chat, active)).join('') : '<p>В группе нет чатов</p>') + '</div>' : '') + '</section>';
  }).join('');
}
function openTaskChat(id) {
  const chatId = 'task-' + id;
  if (!data.chats.some((chat) => chat.id === chatId)) {
    data.chats.unshift({ id: chatId, taskId: id, kind: 'task', unread: 0, messages: [] });
    save();
  }
  closeDialog();
  go('chats', chatId);
}

function groupManager(kind) {
  const groups = groupsFor(kind);
  const edit = kind === 'tasks' ? 'edit-task-group' : 'edit-chat-group';
  openDialog(kind === 'tasks' ? 'Группы задач' : 'Группы чатов', '<div class="group-manager">' +
    groups.map((group, index) => '<div class="group-manager-row"><button type="button" class="group-edit" data-action="' + edit + '" data-id="' + group.id + '" style="' + groupStyle(group) + '">' +
      '<i></i><span>' + escapeHtml(group.name) + '</span></button>' +
      groupOrderButton('Выше', 'up', kind, group.id, index === 0) +
      groupOrderButton('Ниже', 'down', kind, group.id, index === groups.length - 1) + '</div>').join('') +
    actionButton('Добавить группу', 'plus', edit, 'primary') + '</div>');
}
function groupOrderButton(label, direction, kind, id, disabled) {
  return '<button type="button" class="icon-btn" data-action="group-order" data-kind="' + kind + '" data-id="' + id + '" data-direction="' + direction +
    '" title="' + label + '" aria-label="' + label + '"' + (disabled ? ' disabled' : '') + '>' + icon(direction, 16) + '</button>';
}
function moveGroup(kind, id, direction) {
  const groups = groupsFor(kind);
  const index = groups.findIndex((group) => group.id === id);
  const next = index + (direction === 'up' ? -1 : 1);
  if (index < 0 || next < 0 || next >= groups.length) return;
  [groups[index], groups[next]] = [groups[next], groups[index]];
  save();
  groupManager(kind);
  const row = dialog.querySelector('.group-edit[data-id="' + id + '"]').closest('.group-manager-row');
  (row.querySelector('[data-direction="' + direction + '"]:not(:disabled)') || row.querySelector('.group-edit')).focus();
}
function groupEditor(kind, id) {
  const group = groupsFor(kind).find((item) => item.id === id);
  const colors = Object.fromEntries(Object.entries(groupColors).map(([key, color]) => [key, color.label]));
  openDialog(group ? 'Настроить группу' : 'Новая группа', '<form class="editor" data-form="group" data-kind="' + kind + '" data-id="' + (group?.id || '') + '">' +
    field('Название', textInput('name', group?.name, 'required maxlength="55"')) +
    field('Цвет', '<select name="color">' + options(colors, group?.color || 'blue') + '</select>') +
    (group ? '<button type="button" class="text-btn danger" data-action="confirm-delete-group" data-kind="' + kind + '" data-id="' + group.id + '">Удалить группу</button>' : '') +
    formFooter(group ? 'Сохранить' : 'Создать группу') + '</form>');
}
function confirmGroupDeletion(kind, id) {
  const group = groupsFor(kind).find((item) => item.id === id);
  if (!group) return;
  openDialog('Удалить группу «' + escapeHtml(group.name) + '»?', '<form class="editor" data-form="delete-group" data-kind="' + kind + '" data-id="' + id + '">' +
    '<p>' + (kind === 'tasks' ? 'Задачи' : 'Чаты') + ' из этой группы будут перемещены в «Без группы».</p>' + formFooter('Удалить группу') + '</form>');
}
function moveChatEditor(id) {
  const chat = data.chats.find((item) => item.id === id);
  openDialog('Группа чата', '<form class="editor" data-form="move-chat" data-id="' + chat.id + '">' +
    field('Группа', groupSelect('chats', chat.group)) + formFooter('Переместить') + '</form>');
}
function assignGroup(kind, id, group) {
  const entry = data[kind].find((item) => item.id === id);
  if (!entry || (entry.group || '') === group) return;
  entry.group = group;
  if (kind === 'chats') collapsedChatGroups.delete(group);
  save();
  render();
}
function saveGroupForm(form, values) {
  const { form: action, kind, id } = form.dataset;
  const groups = groupsFor(kind);
  const index = groups.findIndex((group) => group.id === id);
  if (action === 'delete-group' && index >= 0) {
    groups.splice(index, 1);
    data[kind].forEach((item) => { if (item.group === id) item.group = ''; });
  } else if (action === 'group') {
    if (index >= 0) Object.assign(groups[index], values);
    else groups.push({ ...values, id: newId() });
  }
  closeDialog();
  save();
  render();
  if (action === 'group' && !id && kind === 'tasks') {
    main.querySelector('.plan-add-group')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}
