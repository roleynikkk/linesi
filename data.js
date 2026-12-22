const people = {
  alex: { name: 'Алексей Волков', role: 'Руководитель работ', dept: 'Управление', color: '#5976af' },
  elena: { name: 'Елена Морозова', role: 'Начальник производственного отдела', dept: 'Управление', color: '#9c6d8a' },
  marina: { name: 'Марина Коваль', role: 'Инженер лаборатории', dept: 'Электротехническая лаборатория', color: '#af775b' },
  dmitry: { name: 'Дмитрий Левин', role: 'Мастер участка', dept: 'Монтажный участок', color: '#61847c' },
  anna: { name: 'Анна Смирнова', role: 'Менеджер по договорам', dept: 'Договорной отдел', color: '#9b6ba5' },
  ilja: { name: 'Илья Орлов', role: 'Инженер по эксплуатации', dept: 'Служба эксплуатации', color: '#6c7f9a' },
};

const pages = {
  feed: { name: 'Лента', icon: 'feed' },
  chats: { name: 'Чаты', icon: 'chat' },
  tasks: { name: 'Задачи', icon: 'tasks' },
  crm: { name: 'CRM', icon: 'briefcase' },
  team: { name: 'Сотрудники', icon: 'users' },
};

const statusLabels = { planned: 'К выполнению', active: 'В работе', done: 'Готово' };
const taskRoles = {
  assignees: 'Исполнитель',
  creators: 'Постановщик',
  observers: 'Наблюдатель',
};

function taskParticipants(task) {
  if (task?.participants) return task.participants;
  return {
    assignees: [task?.owner || 'alex'],
    creators: task ? [] : ['alex'],
    observers: [],
  };
}

const stages = {
  new: { name: 'Новые', color: 'blue' },
  discussing: { name: 'Переговоры', color: 'violet' },
  proposal: { name: 'Предложение', color: 'amber' },
  won: { name: 'Успешно', color: 'green' },
};

const groupColors = {
  teal: { label: 'Бирюзовый', value: '#aadfea', ink: '#144959' },
  green: { label: 'Зелёный', value: '#c5e6ad', ink: '#315528' },
  red: { label: 'Красный', value: '#ffc6c1', ink: '#752d28' },
  blue: { label: 'Синий', value: '#b4d7ff', ink: '#204f84' },
  amber: { label: 'Оранжевый', value: '#ffdb99', ink: '#624213' },
  violet: { label: 'Фиолетовый', value: '#ddcdf4', ink: '#563782' },
};
const defaultTaskGroups = [
  { id: 'efi', name: 'ЭФИ', color: 'teal' },
  { id: 'installation', name: 'Электромонтаж', color: 'red' },
  { id: 'service', name: 'Обслуживание', color: 'blue' },
  { id: 'contracts', name: 'Акты и договоры', color: 'violet' },
  { id: 'supplies', name: 'Закупки', color: 'amber' },
  { id: 'lab', name: 'Работа лаборатории', color: 'green' },
];
const defaultChatGroups = [
  { id: 'work', name: 'Рабочие', color: 'blue' },
  { id: 'personal', name: 'Личные', color: 'teal' },
];

function initializeGroups(data) {
  if (!data.taskGroups) {
    data.taskGroups = defaultTaskGroups.map((group) => ({ ...group }));
    const demoAssignments = { t1: 'efi', t2: 'installation', t3: 'service', t4: 'lab', t5: 'contracts', t6: 'service' };
    data.tasks.forEach((task) => { task.group = demoAssignments[task.id] || ''; });
  }
  if (!data.chatGroups) {
    data.chatGroups = defaultChatGroups.map((group) => ({ ...group }));
    data.chats.forEach((chat) => { chat.group = chat.kind === 'group' ? 'work' : 'personal'; });
  }
}

function relativeDate(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function seedData() {
  return {
    posts: [
      {
        id: 'p1', author: 'elena', time: 'Сегодня, 10:24', type: 'news', title: 'План выездов на неделю',
        text: 'В среду лаборатория выезжает на складской комплекс для электроизмерений. В четверг монтажная бригада работает на объекте «Промпарк».\n\nОтветственные, подтвердите время и доступ на объекты в комментариях.',
        likes: 8, comments: [
          { author: 'marina', text: 'По складскому комплексу выезд подтверждён. Охрана ждёт нас к 09:00.' },
          { author: 'dmitry', text: 'По «Промпарку» уточняю время с заказчиком, обновлю задачу.' },
        ],
        file: { name: 'План выездов.txt', text: 'План выездов\nСреда, 09:00 — электроизмерения на складском комплексе.\nЧетверг — монтажные работы на объекте «Промпарк», время уточняется.' },
      },
      {
        id: 'p2', author: 'marina', time: 'Вчера, 16:18', type: 'post', title: 'Протоколы измерений по складскому комплексу',
        text: 'Подготовила шаблон протокола для лаборатории. Сразу после выезда внесём результаты и передадим комплект документов в договорной отдел.',
        likes: 5, comments: [{ author: 'ilja', text: 'Сверю перечень электроустановок с документацией объекта.' }],
      },
      {
        id: 'p3', author: 'dmitry', time: 'Вчера, 11:10', type: 'news', title: 'Пятничное совещание по объектам',
        text: 'В пятницу в 16:00 сверим графики обслуживания и планы выездов на следующую неделю. Мастера участков, подготовьте отчёт о закрытых работах.',
        likes: 3, comments: [],
      },
    ],
    tasks: [
      { id: 't1', title: 'Подтвердить доступ на объект', project: 'Складской комплекс', participants: { assignees: ['alex', 'marina'], creators: ['elena'], observers: ['dmitry'] }, status: 'active', due: relativeDate(), description: 'Согласовать с заказчиком время выезда лаборатории и список сотрудников для пропуска.' },
      { id: 't2', title: 'Проверить смету на электромонтаж', project: 'Объект «Промпарк»', owner: 'alex', status: 'planned', due: relativeDate(), description: 'Сверить объёмы работ и перечень материалов, передать смету в производственный отдел.' },
      { id: 't3', title: 'Передать график выездов бригаде', project: 'График обслуживания', owner: 'alex', status: 'done', due: relativeDate(), description: 'Выложить график в общий чат.' },
      { id: 't4', title: 'Подготовить протоколы измерений', project: 'Электротехническая лаборатория', owner: 'marina', status: 'active', due: relativeDate(2), description: 'Сверить результаты измерений и подготовить комплект протоколов.' },
      { id: 't5', title: 'Согласовать время работ с заказчиком', project: 'График обслуживания', owner: 'dmitry', status: 'planned', due: relativeDate(-1), description: 'Уточнить, в какое время бригада может начать работы.' },
      { id: 't6', title: 'Обновить журнал обслуживания', project: 'Складской комплекс', owner: 'ilja', status: 'planned', due: relativeDate(3), description: 'Внести выполненные работы и даты следующего осмотра.' },
    ],
    chats: [
      {
        id: 'general', name: 'Общий чат', kind: 'group', unread: 2,
        messages: [
          { author: 'elena', text: 'Коллеги, график выездов на неделю уже в ленте.', time: '10:24' },
          { author: 'dmitry', text: 'Алексей, сможешь сегодня проверить смету по «Промпарку»?', time: '10:39' },
          { author: 'marina', text: 'Склад подтвердил пропуск лаборатории к 09:00.', time: '10:42' },
        ],
      },
      {
        id: 'marina', person: 'marina', unread: 1,
        messages: [
          { author: 'alex', text: 'Марина, подскажи, лаборатория готова к выезду на склад?', time: '09:50' },
          { author: 'marina', text: 'Да, приборы и документы готовы.', time: '10:31' },
        ],
      },
      {
        id: 'dmitry', person: 'dmitry', unread: 0,
        messages: [{ author: 'dmitry', text: 'Хорошо, созвонимся после обеда.', time: '09:12' }],
      },
    ],
    deals: [
      { id: 'd1', title: 'Обслуживание электрохозяйства', company: 'БЦ «Орион»', value: 12600, owner: 'anna', stage: 'new' },
      { id: 'd2', title: 'Электрофизические измерения', company: 'Складской комплекс «Вектор»', value: 2850, owner: 'alex', stage: 'new' },
      { id: 'd3', title: 'Электромонтаж на новом участке', company: 'ООО «Промпарк»', value: 24500, owner: 'anna', stage: 'discussing' },
      { id: 'd4', title: 'Обслуживание теплового хозяйства', company: 'ТС «Маяк»', value: 6300, owner: 'dmitry', stage: 'proposal' },
      { id: 'd5', title: 'Проверка пожарной сигнализации', company: 'ООО «Сфера»', value: 1750, owner: 'alex', stage: 'won' },
    ],
    alerts: [
      { id: 'a1', author: 'marina', text: 'Марина написала вам в чате', page: 'chats', target: 'marina', time: '10:31', read: false },
      { id: 'a2', author: 'elena', text: 'Елена опубликовала план выездов', page: 'feed', target: 'p1', time: '10:24', read: false },
    ],
  };
}
