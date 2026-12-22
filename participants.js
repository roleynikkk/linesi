const taskRoleHeadings = {
  assignees: 'Исполнители',
  creators: 'Постановщики',
  observers: 'Наблюдатели',
};

function participantChip(role, id) {
  const name = escapeHtml(people[id].name);
  return '<span class="participant-chip"><input type="hidden" name="' + role + '" value="' + escapeHtml(id) + '">' +
    '<span>' + name + '</span><button type="button" data-remove-participant aria-label="Убрать: ' + name + '" title="Убрать участника">' +
    icon('close', 13) + '</button></span>';
}

function taskRolePicker(task) {
  const participants = taskParticipants(task);
  const rows = Object.entries(taskRoleHeadings).map(([role, heading]) =>
    '<div class="participant-role"><div class="participant-role-head"><strong>' + heading + '</strong>' +
    '<button type="button" class="participant-add" data-pick-role="' + role + '" aria-expanded="false" aria-label="' +
    heading + ': добавить сотрудника"' + (role === 'assignees' ? ' aria-describedby="task-role-error"' : '') + '>' +
    icon('plus', 15) + '<span class="participant-add-label">Добавить</span><span class="participant-close-label">Готово</span></button></div><div class="participant-chips">' +
    participants[role].map((id) => participantChip(role, id)).join('') + '</div></div>'
  );
  return '<fieldset class="task-participants"><legend>Участники</legend>' + rows.join('') +
    '<p class="form-error" id="task-role-error" role="alert"></p>' +
    '<div class="participant-search-panel" hidden><div class="participant-search">' + icon('search', 17) +
    '<input type="search" placeholder="Имя или отдел" aria-label="Поиск сотрудника" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="participant-options" autocomplete="off"></div>' +
    '<div class="participant-options" id="participant-options" role="listbox" aria-label="Сотрудники"></div>' +
    '<p class="participant-empty" hidden>Нет подходящих сотрудников</p></div></fieldset>';
}

function bindTaskRolePicker(form) {
  const root = form.querySelector('.task-participants');
  const panel = root.querySelector('.participant-search-panel');
  const search = panel.querySelector('input');
  const optionsList = panel.querySelector('.participant-options');
  const emptyResults = panel.querySelector('.participant-empty');
  const normalize = (value) => value.toLocaleLowerCase('ru').replaceAll('ё', 'е');
  const directory = Object.entries(people).sort(([, first], [, second]) => first.name.localeCompare(second.name, 'ru'))
    .map(([id, person]) => ({ id, person, keywords: normalize(person.name + ' ' + person.dept) }));
  let anchor;
  let highlighted = -1;

  function chips() {
    return anchor.closest('.participant-role').querySelector('.participant-chips');
  }
  function highlight(index, scroll = false) {
    optionsList.children[highlighted]?.setAttribute('aria-selected', 'false');
    highlighted = index;
    const item = optionsList.children[highlighted];
    if (item) {
      item.setAttribute('aria-selected', 'true');
      search.setAttribute('aria-activedescendant', item.id);
      if (scroll) item.scrollIntoView({ block: 'nearest' });
    } else {
      search.removeAttribute('aria-activedescendant');
    }
  }
  function refreshResults() {
    const selected = new Set(Array.from(chips().querySelectorAll('input'), (input) => input.value));
    const terms = normalize(search.value).trim().split(/\s+/);
    const matches = directory.filter(({ id, keywords }) => !selected.has(id) && terms.every((term) => keywords.includes(term)));
    optionsList.innerHTML = matches.map(({ id, person }, index) =>
      '<button type="button" class="participant-option" id="participant-option-' + index + '" role="option" tabindex="-1" aria-selected="false" data-pick-person="' +
      escapeHtml(id) + '"><strong>' + escapeHtml(person.name) + '</strong><small>' + escapeHtml(person.dept) + '</small></button>'
    ).join('');
    optionsList.scrollTop = 0;
    optionsList.hidden = !matches.length;
    emptyResults.hidden = Boolean(matches.length);
    highlight(matches.length ? 0 : -1);
  }
  function closePicker(restoreFocus = false) {
    if (!anchor) return;
    const button = anchor;
    anchor = undefined;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', taskRoleHeadings[button.dataset.pickRole] + ': добавить сотрудника');
    search.setAttribute('aria-expanded', 'false');
    search.removeAttribute('aria-activedescendant');
    panel.hidden = true;
    if (restoreFocus) button.focus({ preventScroll: true });
  }
  function openPicker(button) {
    const wasOpen = button === anchor;
    closePicker(wasOpen);
    if (wasOpen) return;
    anchor = button;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', taskRoleHeadings[button.dataset.pickRole] + ': закрыть поиск');
    search.setAttribute('aria-expanded', 'true');
    button.closest('.participant-role').append(panel);
    search.value = '';
    panel.hidden = false;
    refreshResults();
    search.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'nearest' });
  }
  function addPerson(id) {
    const role = anchor.dataset.pickRole;
    chips().insertAdjacentHTML('beforeend', participantChip(role, id));
    if (role === 'assignees') root.querySelector('#task-role-error').textContent = '';
    search.value = '';
    refreshResults();
    search.focus({ preventScroll: true });
  }

  form.addEventListener('click', (event) => {
    const add = event.target.closest('[data-pick-role]');
    const remove = event.target.closest('[data-remove-participant]');
    const person = event.target.closest('[data-pick-person]');
    if (add) {
      openPicker(add);
    } else if (remove) {
      const row = remove.closest('.participant-role');
      remove.closest('.participant-chip').remove();
      row.querySelector('[data-pick-role]').focus({ preventScroll: true });
      if (anchor?.closest('.participant-role') === row) refreshResults();
      else closePicker();
    } else if (person && anchor) {
      addPerson(person.dataset.pickPerson);
    } else if (!panel.contains(event.target)) {
      closePicker();
    }
  });
  form.addEventListener('focusin', (event) => {
    if (anchor && event.target !== anchor && !panel.contains(event.target)) closePicker();
  });
  search.addEventListener('input', refreshResults);
  root.addEventListener('keydown', (event) => {
    if (!anchor) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closePicker(true);
      return;
    }
    if (event.target !== search || event.isComposing) return;
    const last = optionsList.children.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        highlight(Math.min(highlighted + 1, last), true);
        break;
      case 'ArrowUp':
        event.preventDefault();
        highlight(Math.max(0, highlighted - 1), true);
        break;
      case 'Enter':
        event.preventDefault();
        optionsList.children[highlighted]?.click();
        break;
    }
  });
}
