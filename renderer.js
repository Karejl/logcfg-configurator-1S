(function () {
  'use strict';

  // ---------------------------------------------------------------------------
  // Data
  // ---------------------------------------------------------------------------
  const EVENTS = [
    { id: 'SDBL', label: 'SDBL', desc: 'Запросы к модели БД 1С', group: 'СУБД и запросы', heavy: true },
    { id: 'DBMSSQL', label: 'DBMSSQL', desc: 'SQL-запросы MS SQL Server', group: 'СУБД и запросы', heavy: true },
    { id: 'DBPOSTGRS', label: 'DBPOSTGRS', desc: 'SQL-запросы PostgreSQL', group: 'СУБД и запросы', heavy: true },
    { id: 'DBORACLE', label: 'DBORACLE', desc: 'SQL-запросы Oracle', group: 'СУБД и запросы', heavy: true },
    { id: 'DB2', label: 'DB2', desc: 'SQL-запросы IBM Db2', group: 'СУБД и запросы', heavy: true },
    { id: 'DBV8DBENG', label: 'DBV8DBENG', desc: 'SQL файловой СУБД', group: 'СУБД и запросы', heavy: true },
    { id: 'EXCP', label: 'EXCP', desc: 'Исключительные ситуации', group: 'Исключения и ошибки' },
    { id: 'EXCPCNTX', label: 'EXCPCNTX', desc: 'Контекст исключения', group: 'Исключения и ошибки' },
    { id: 'QERR', label: 'QERR', desc: 'Ошибки запросов', group: 'Исключения и ошибки' },
    { id: 'TLOCK', label: 'TLOCK', desc: 'Транзакционные блокировки', group: 'Блокировки' },
    { id: 'TTIMEOUT', label: 'TTIMEOUT', desc: 'Таймауты блокировок', group: 'Блокировки' },
    { id: 'TDEADLOCK', label: 'TDEADLOCK', desc: 'Взаимоблокировки', group: 'Блокировки' },
    { id: 'CONN', label: 'CONN', desc: 'Установка/разрыв соединения', group: 'Сеансы и соединения' },
    { id: 'SESN', label: 'SESN', desc: 'Сеансы работы', group: 'Сеансы и соединения' },
    { id: 'PROC', label: 'PROC', desc: 'Процессы (старт, завершение)', group: 'Сеансы и соединения' },
    { id: 'CALL', label: 'CALL', desc: 'Входящий удалённый вызов', group: 'Удалённые вызовы' },
    { id: 'SCALL', label: 'SCALL', desc: 'Исходящий удалённый вызов', group: 'Удалённые вызовы' },
    { id: 'SCOM', label: 'SCOM', desc: 'Серверный контекст', group: 'Удалённые вызовы' },
    { id: 'MEM', label: 'MEM', desc: 'Потребление памяти', group: 'Память' },
    { id: 'LEAKS', label: 'LEAKS', desc: 'Утечки памяти', group: 'Память' },
    { id: 'SYSTEM', label: 'SYSTEM', desc: 'Системные события', group: 'Прочее' },
    { id: 'ADDIN', label: 'ADDIN', desc: 'Внешние компоненты', group: 'Прочее' },
    { id: 'LIC', label: 'LIC', desc: 'Лицензии', group: 'Прочее' },
    { id: 'HASP', label: 'HASP', desc: 'Аппаратные ключи', group: 'Прочее' },
    { id: 'EVENTLOG', label: 'EVENTLOG', desc: 'Журнал регистрации', group: 'Прочее' },
    { id: 'SINTEG', label: 'SINTEG', desc: 'Сервис интеграции', group: 'Прочее' },
    { id: 'VRSREQUEST', label: 'VRSREQUEST', desc: 'Запрос к серверу ресурсов', group: 'Прочее' },
    { id: 'VRSRESPONSE', label: 'VRSRESPONSE', desc: 'Ответ сервера ресурсов', group: 'Прочее' },
    { id: 'FTEXTUPD', label: 'FTEXTUPD', desc: 'Обновление индекса ППИ', group: 'Прочее' },
    { id: 'INPUTBYSTRING', label: 'INPUTBYSTRING', desc: 'Ввод по строке', group: 'Прочее' },
    { id: 'SCRIPTCIRCREFS', label: 'SCRIPTCIRCREFS', desc: 'Циклические ссылки', group: 'Прочее' },
    { id: 'ADMIN', label: 'ADMIN', desc: 'Действия администратора', group: 'Прочее' },
    { id: 'ATTN', label: 'ATTN', desc: 'Мониторинг кластера', group: 'Прочее' },
    { id: 'CLSTR', label: 'CLSTR', desc: 'Операции кластера', group: 'Прочее' },
    { id: 'CONFLOADFROMFILES', label: 'CONFLOADFROMFILES', desc: 'Загрузка конфигурации из файлов', group: 'Прочее' },
    { id: 'DBCOPIES', label: 'DBCOPIES', desc: 'Копии БД', group: 'Прочее' },
    { id: 'DBMSSQLCONN', label: 'DBMSSQLCONN', desc: 'Первое соединение MS SQL', group: 'Прочее' },
    { id: 'DHIST', label: 'DHIST', desc: 'Обновление истории данных', group: 'Прочее' },
    { id: 'EDS', label: 'EDS', desc: 'Внешние источники данных', group: 'Прочее' },
    { id: 'FTEXTCHECK', label: 'FTEXTCHECK', desc: 'Проверка индекса ППИ', group: 'Прочее' },
    { id: 'MAILPARSEERR', label: 'MAILPARSEERR', desc: 'Ошибка разбора почты', group: 'Прочее' },
    { id: 'SDGC', label: 'SDGC', desc: 'Очистка сеансовых данных', group: 'Прочее' },
    { id: 'SRVC', label: 'SRVC', desc: 'Сервисы кластера', group: 'Прочее' },
    { id: 'VRSCACHE', label: 'VRSCACHE', desc: 'Кэш серверных вызовов', group: 'Прочее' },
    { id: 'WINCERT', label: 'WINCERT', desc: 'Ошибки сертификатов Windows', group: 'Прочее' }
  ];

  const PROPERTIES = [
    { id: 'all', label: 'all', desc: 'Все доступные свойства' },
    { id: 'sql', label: 'sql', desc: 'Текст SQL-запроса' },
    { id: 'plansqltext', label: 'plansqltext', desc: 'План выполнения запроса' },
    { id: 'context', label: 'context', desc: 'Контекст исполнения' },
    { id: 'duration', label: 'duration', desc: 'Длительность в сотнях мкс' },
    { id: 'usr', label: 'usr', desc: 'Имя пользователя ИБ' }
  ];

  const FILTER_PROPS = [
    { id: 'name', label: 'name', hint: 'имя события' },
    { id: 'duration', label: 'duration', hint: 'длительность, сотни мкс' },
    { id: 'durationus', label: 'durationus', hint: 'длительность, мкс' },
    { id: 'usr', label: 'usr', hint: 'пользователь ИБ' },
    { id: 'Func', label: 'Func', hint: 'функция / действие' },
    { id: 'Database', label: 'Database', hint: 'путь к базе данных' },
    { id: 'Dbms', label: 'Dbms', hint: 'тип СУБД' },
    { id: 'Trans', label: 'Trans', hint: 'транзакция, 0/1' },
    { id: 'Process', label: 'Process', hint: 'приложение / процесс' },
    { id: 'PID', label: 'PID', hint: 'ID процесса ОС' },
    { id: 'OSThread', label: 'OSThread', hint: 'поток ОС' },
    { id: 'Host', label: 'Host', hint: 'имя компьютера' },
    { id: 'Rows', label: 'Rows', hint: 'получено записей' },
    { id: 'RowsAffected', label: 'RowsAffected', hint: 'изменено записей' },
    { id: 'Exception', label: 'Exception', hint: 'имя исключения' },
    { id: 'Descr', label: 'Descr', hint: 'описание исключения' },
    { id: 'IB', label: 'IB', hint: 'информационная база' },
    { id: 'p:processName', label: 'p:processName', hint: 'имя серверного контекста' },
    { id: 'SessionID', label: 'SessionID', hint: 'номер сеанса' }
  ];

  const OPERATORS = [
    { id: 'eq', label: 'eq', hint: 'равно' },
    { id: 'ne', label: 'ne', hint: 'не равно' },
    { id: 'gt', label: 'gt', hint: 'больше' },
    { id: 'ge', label: 'ge', hint: 'больше или равно' },
    { id: 'lt', label: 'lt', hint: 'меньше' },
    { id: 'le', label: 'le', hint: 'меньше или равно' },
    { id: 'like', label: 'like', hint: 'по маске %' }
  ];

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------
  const DEFAULT_STATE = {
    logLocation: 'C:\\1C\\Logs',
    logHistory: 24,
    events: [],
    filters: [],
    properties: [],
    dumpEnabled: false,
    dumpLocation: 'C:\\1C\\Dumps',
    dumpType: '3',
    dumpPrntscrn: false,
    dumpExternal: true,
    systemEnabled: false,
    systemLevel: 'Error',
    systemComponent: '',
    systemClass: '',
    plansqlEnabled: false,
    memEnabled: false,
    leaksEnabled: false,
    leaksClient: false,
    leaksServer: false,
    leaksProc: '',
    optDbmslocks: false,
    optScriptcircrefs: false,
    optInputbystring: false,
    optQuery: false,
    optFtextupd: false,
    ftextupdLogfiles: '1',
    defaultlogOverride: false,
    defaultlogDisable: false,
    defaultlogLocation: 'C:\\1C\\DefaultLogs',
    defaultlogHistory: 24
  };

  let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

  // ---------------------------------------------------------------------------
  // DOM refs
  // ---------------------------------------------------------------------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const els = {
    eventsGrid: $('#events-grid'),
    filtersList: $('#filters-list'),
    validationPanel: $('#validation-panel'),
    xmlOutput: $('#xml-output'),
    statusText: $('#status-text'),
    presetSelect: $('#preset-select'),
    modal: $('#help-modal'),
    btnHelp: $('#btn-help'),
    btnLoad: $('#btn-load'),
    btnSave: $('#btn-save'),
    btnReset: $('#btn-reset'),
    btnGenerate: $('#btn-generate'),
    btnCopy: $('#btn-copy'),
    btnDownload: $('#btn-download'),
    btnAddFilter: $('#btn-add-filter')
  };

  // ---------------------------------------------------------------------------
  // init
  // ---------------------------------------------------------------------------
  function init() {
    renderEvents();
    renderFilters();
    renderHelp();
    bindEvents();
    loadFromStorage();
    syncUI();
    generateXML();
  }

  function renderEvents() {
    const groups = {};
    EVENTS.forEach((e) => {
      if (!groups[e.group]) groups[e.group] = [];
      groups[e.group].push(e);
    });

    els.eventsGrid.innerHTML = Object.keys(groups).map((group) => {
      const items = groups[group].map((e) => `
        <label class="event-chip ${e.heavy ? 'heavy' : ''}" title="${e.desc}">
          <input type="checkbox" data-event="${e.id}" ${state.events.includes(e.id) ? 'checked' : ''}>
          <span>${e.label}</span>
          <small>${e.desc}</small>
        </label>
      `).join('');
      return `
        <div class="events-group">
          <h3>${group} ${items.includes('heavy') ? '<span class="badge-heavy">тяжёлые</span>' : ''}</h3>
          <div class="events-chips">${items}</div>
        </div>
      `;
    }).join('');

    els.eventsGrid.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.addEventListener('change', () => {
        state.events = $$('[data-event]:checked').map((cb) => cb.dataset.event);
        generateXML();
      });
    });
  }

  function renderFilters() {
    if (!state.filters.length) {
      els.filtersList.innerHTML = '<div class="empty">Нет условий. Нажмите «+ условие».</div>';
      return;
    }

    els.filtersList.innerHTML = state.filters.map((f, index) => `
      <div class="filter-row" data-index="${index}">
        <select class="filter-prop" title="Свойство события">
          ${FILTER_PROPS.map((p) => `<option value="${p.id}" ${f.prop === p.id ? 'selected' : ''}>${p.label} (${p.hint})</option>`).join('')}
        </select>
        <select class="filter-op" title="Оператор сравнения">
          ${OPERATORS.map((op) => `<option value="${op.id}" ${f.op === op.id ? 'selected' : ''}>${op.label} (${op.hint})</option>`).join('')}
        </select>
        <input type="text" class="filter-value" value="${escapeHtml(f.value)}" placeholder="значение">
        <button class="btn btn-icon btn-remove-filter" title="Удалить">×</button>
      </div>
    `).join('');

    els.filtersList.querySelectorAll('.filter-row').forEach((row) => {
      const index = Number(row.dataset.index);
      const update = () => {
        state.filters[index] = {
          prop: row.querySelector('.filter-prop').value,
          op: row.querySelector('.filter-op').value,
          value: row.querySelector('.filter-value').value
        };
        generateXML();
      };
      row.querySelectorAll('input, select').forEach((el) => el.addEventListener('change', update));
      row.querySelectorAll('input').forEach((el) => el.addEventListener('input', update));
      row.querySelector('.btn-remove-filter').addEventListener('click', () => {
        state.filters.splice(index, 1);
        renderFilters();
        generateXML();
      });
    });
  }

  function renderHelp() {
    const groups = {};
    EVENTS.forEach((e) => {
      if (!groups[e.group]) groups[e.group] = [];
      groups[e.group].push(`<tr><td><code>${e.id}</code></td><td>${e.desc}</td></tr>`);
    });
    $('#help-events-list').innerHTML = Object.keys(groups).map((g) => `
      <h4>${g}</h4>
      <table><tbody>${groups[g].join('')}</tbody></table>
    `).join('');
  }

  function syncUI() {
    $('#log-location').value = state.logLocation;
    $('#log-history').value = state.logHistory;

    $$('.event-chip input').forEach((cb) => {
      cb.checked = state.events.includes(cb.dataset.event);
    });

    PROPERTIES.forEach((p) => {
      const el = $(`#prop-${p.id}`);
      if (el) el.checked = state.properties.includes(p.id);
    });

    $('#dump-enabled').checked = state.dumpEnabled;
    $('#dump-location').value = state.dumpLocation;
    $('#dump-type').value = state.dumpType;
    $('#dump-prntscrn').checked = state.dumpPrntscrn;
    $('#dump-external').checked = state.dumpExternal;
    toggleConditional('#dump-body', state.dumpEnabled);

    $('#system-enabled').checked = state.systemEnabled;
    $('#system-level').value = state.systemLevel;
    $('#system-component').value = state.systemComponent;
    $('#system-class').value = state.systemClass;
    toggleConditional('#system-body', state.systemEnabled);
    $('#system-warning').classList.toggle('hidden', !state.systemEnabled);

    $('#plansql-enabled').checked = state.plansqlEnabled;
    $('#plansql-warning').classList.toggle('hidden', !state.plansqlEnabled);

    $('#mem-enabled').checked = state.memEnabled;
    $('#leaks-enabled').checked = state.leaksEnabled;
    $('#leaks-client').checked = state.leaksClient;
    $('#leaks-server').checked = state.leaksServer;
    $('#leaks-proc').value = state.leaksProc;
    $('#mem-warning').classList.toggle('hidden', !(state.memEnabled || state.leaksEnabled));
    $('#ftextupd-logfiles').disabled = !state.optFtextupd;

    $('#opt-dbmslocks').checked = state.optDbmslocks;
    $('#opt-scriptcircrefs').checked = state.optScriptcircrefs;
    $('#opt-inputbystring').checked = state.optInputbystring;
    $('#opt-query').checked = state.optQuery;
    $('#opt-ftextupd').checked = state.optFtextupd;
    $('#ftextupd-logfiles').value = state.ftextupdLogfiles;

    $('#defaultlog-override').checked = state.defaultlogOverride;
    $('#defaultlog-disable').checked = state.defaultlogDisable;
    $('#defaultlog-location').value = state.defaultlogLocation;
    $('#defaultlog-history').value = state.defaultlogHistory;
    toggleConditional('#defaultlog-body', state.defaultlogOverride);
  }

  function toggleConditional(selector, show) {
    const el = $(selector);
    el.classList.toggle('collapsed', !show);
  }

  function bindEvents() {
    // inputs => state
    $('#log-location').addEventListener('input', (e) => { state.logLocation = e.target.value; generateXML(); });
    $('#log-history').addEventListener('input', (e) => { state.logHistory = Number(e.target.value); generateXML(); });

    PROPERTIES.forEach((p) => {
      $(`#prop-${p.id}`).addEventListener('change', () => {
        state.properties = PROPERTIES.filter((prop) => $(`#prop-${prop.id}`).checked).map((prop) => prop.id);
        generateXML();
      });
    });

    // Dump
    $('#dump-enabled').addEventListener('change', (e) => { state.dumpEnabled = e.target.checked; syncUI(); generateXML(); });
    $('#dump-location').addEventListener('input', (e) => { state.dumpLocation = e.target.value; generateXML(); });
    $('#dump-type').addEventListener('change', (e) => { state.dumpType = e.target.value; generateXML(); });
    $('#dump-prntscrn').addEventListener('change', (e) => { state.dumpPrntscrn = e.target.checked; generateXML(); });
    $('#dump-external').addEventListener('change', (e) => { state.dumpExternal = e.target.checked; generateXML(); });

    // System
    $('#system-enabled').addEventListener('change', (e) => { state.systemEnabled = e.target.checked; syncUI(); generateXML(); });
    $('#system-level').addEventListener('change', (e) => { state.systemLevel = e.target.value; generateXML(); });
    $('#system-component').addEventListener('input', (e) => { state.systemComponent = e.target.value; generateXML(); });
    $('#system-class').addEventListener('input', (e) => { state.systemClass = e.target.value; generateXML(); });

    // Plansql
    $('#plansql-enabled').addEventListener('change', (e) => { state.plansqlEnabled = e.target.checked; syncUI(); generateXML(); });

    // Memory
    $('#mem-enabled').addEventListener('change', (e) => { state.memEnabled = e.target.checked; syncUI(); generateXML(); });
    $('#leaks-enabled').addEventListener('change', (e) => { state.leaksEnabled = e.target.checked; syncUI(); generateXML(); });
    $('#leaks-client').addEventListener('change', (e) => { state.leaksClient = e.target.checked; generateXML(); });
    $('#leaks-server').addEventListener('change', (e) => { state.leaksServer = e.target.checked; generateXML(); });
    $('#leaks-proc').addEventListener('input', (e) => { state.leaksProc = e.target.value; generateXML(); });

    // Options
    $('#opt-dbmslocks').addEventListener('change', (e) => { state.optDbmslocks = e.target.checked; generateXML(); });
    $('#opt-scriptcircrefs').addEventListener('change', (e) => { state.optScriptcircrefs = e.target.checked; generateXML(); });
    $('#opt-inputbystring').addEventListener('change', (e) => { state.optInputbystring = e.target.checked; generateXML(); });
    $('#opt-query').addEventListener('change', (e) => { state.optQuery = e.target.checked; generateXML(); });
    $('#opt-ftextupd').addEventListener('change', (e) => { state.optFtextupd = e.target.checked; syncUI(); generateXML(); });
    $('#ftextupd-logfiles').addEventListener('change', (e) => { state.ftextupdLogfiles = e.target.value; generateXML(); });

    // Default log
    $('#defaultlog-override').addEventListener('change', (e) => { state.defaultlogOverride = e.target.checked; syncUI(); generateXML(); });
    $('#defaultlog-disable').addEventListener('change', (e) => { state.defaultlogDisable = e.target.checked; generateXML(); });
    $('#defaultlog-location').addEventListener('input', (e) => { state.defaultlogLocation = e.target.value; generateXML(); });
    $('#defaultlog-history').addEventListener('input', (e) => { state.defaultlogHistory = Number(e.target.value); generateXML(); });

    // Actions
    els.btnGenerate.addEventListener('click', (e) => { e.preventDefault(); generateXML(); });
    els.btnCopy.addEventListener('click', copyXML);
    els.btnDownload.addEventListener('click', downloadXML);
    els.btnReset.addEventListener('click', resetAll);
    els.btnLoad.addEventListener('click', loadConfig);
    els.btnSave.addEventListener('click', saveConfig);
    els.btnAddFilter.addEventListener('click', addFilter);
    els.presetSelect.addEventListener('change', applyPreset);

    // Help
    els.btnHelp.addEventListener('click', () => els.modal.classList.remove('hidden'));
    els.modal.querySelector('.close-modal').addEventListener('click', () => els.modal.classList.add('hidden'));
    els.modal.querySelector('.modal-overlay').addEventListener('click', () => els.modal.classList.add('hidden'));
    els.modal.querySelectorAll('.help-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        els.modal.querySelectorAll('.help-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        const target = tab.dataset.tab;
        els.modal.querySelectorAll('.help-panel').forEach((p) => p.classList.remove('active'));
        $('#help-' + target).classList.add('active');
      });
    });

    // Auto-generate on events change already bound in renderEvents
  }

  function addFilter() {
    state.filters.push({ prop: 'duration', op: 'gt', value: '100000' });
    renderFilters();
    generateXML();
  }

  // ---------------------------------------------------------------------------
  // Generation
  // ---------------------------------------------------------------------------
  function generateXML() {
    const root = document.createElementNS(null, 'placeholder');
    // We'll build string manually for formatting.
    let warnings = [];
    let lines = [];
    let indent = '    ';

    lines.push('<?xml version="1.0" encoding="UTF-8"?>');
    lines.push('<config xmlns="http://v8.1c.ru/v8/tech-log">');

    // Log
    if (state.events.length > 0) {
      const histAttr = state.logHistory >= 0 ? ` history="${state.logHistory}"` : '';
      lines.push(`${indent}<log location="${escapeAttr(state.logLocation)}"${histAttr}>`);

      state.events.forEach((eventName) => {
        lines.push(`${indent}${indent}<event>`);
        lines.push(`${indent}${indent}${indent}<eq property="name" value="${eventName}"/>`);
        state.filters.forEach((f) => {
          if (f.prop && f.op && f.value !== '') {
            lines.push(`${indent}${indent}${indent}<${f.op} property="${f.prop}" value="${escapeAttr(f.value)}"/>`);
          }
        });
        lines.push(`${indent}${indent}</event>`);
      });

      state.properties.forEach((prop) => {
        lines.push(`${indent}${indent}<property name="${prop}"/>`);
      });

      lines.push(`${indent}</log>`);
    }

    // Dump
    if (state.dumpEnabled) {
      let attrs = ` location="${escapeAttr(state.dumpLocation)}" create="1" type="${state.dumpType}"`;
      if (state.dumpPrntscrn) attrs += ' prntscrn="1"';
      if (state.dumpExternal) attrs += ' externaldump="1"';
      lines.push(`${indent}<dump${attrs}/>`);
    }

    // Leaks
    if (state.leaksEnabled) {
      lines.push(`${indent}<leaks collect="1">`);
      if (state.leaksClient) lines.push(`${indent}${indent}<point call="client"/>`);
      if (state.leaksServer) lines.push(`${indent}${indent}<point call="server"/>`);
      if (state.leaksProc.trim()) {
        lines.push(`${indent}${indent}<point proc="${escapeAttr(state.leaksProc)}"/>`);
      }
      lines.push(`${indent}</leaks>`);
    }

    // Mem
    if (state.memEnabled) {
      lines.push(`${indent}<mem/>`);
    }

    // Plansql
    if (state.plansqlEnabled) {
      lines.push(`${indent}<plansql/>`);
    }

    // Options
    if (state.optDbmslocks) lines.push(`${indent}<dbmslocks/>`);
    if (state.optScriptcircrefs) lines.push(`${indent}<scriptcircrefs/>`);
    if (state.optInputbystring) lines.push(`${indent}<inputbystring/>`);
    if (state.optQuery) lines.push(`${indent}<query checkActualNullable="1"/>`);
    if (state.optFtextupd) {
      const logfiles = state.ftextupdLogfiles ? ` logfiles="${state.ftextupdLogfiles}"` : '';
      lines.push(`${indent}<ftextupd${logfiles}/>`);
    }

    // System
    if (state.systemEnabled) {
      let attrs = ` level="${state.systemLevel.toLowerCase()}"`;
      if (state.systemComponent.trim()) attrs += ` component="${escapeAttr(state.systemComponent)}"`;
      if (state.systemClass.trim()) attrs += ` class="${escapeAttr(state.systemClass)}"`;
      lines.push(`${indent}<system${attrs}/>`);
    }

    // Default log
    if (state.defaultlogOverride) {
      if (state.defaultlogDisable) {
        lines.push(`${indent}<defaultlog history="0"/>`);
      } else {
        lines.push(`${indent}<defaultlog location="${escapeAttr(state.defaultlogLocation)}" history="${state.defaultlogHistory}"/>`);
      }
    }

    lines.push('</config>');

    const xml = lines.join('\n');
    els.xmlOutput.textContent = xml;

    // Validation
    const usedPaths = [];
    if (state.events.length > 0) usedPaths.push({ path: state.logLocation, label: 'каталог журнала' });
    if (state.dumpEnabled) usedPaths.push({ path: state.dumpLocation, label: 'каталог дампов' });
    if (state.defaultlogOverride && !state.defaultlogDisable) usedPaths.push({ path: state.defaultlogLocation, label: 'каталог журнала по умолчанию' });

    const duplicates = [];
    for (let i = 0; i < usedPaths.length; i++) {
      for (let j = i + 1; j < usedPaths.length; j++) {
        if (usedPaths[i].path.toLowerCase() === usedPaths[j].path.toLowerCase() && usedPaths[i].path.trim()) {
          duplicates.push(`${usedPaths[i].label} и ${usedPaths[j].label} совпадают`);
        }
      }
    }

    if (state.events.length === 0 && !state.dumpEnabled && !state.systemEnabled && !state.plansqlEnabled && !state.memEnabled && !state.leaksEnabled && !state.optDbmslocks && !state.optScriptcircrefs && !state.optInputbystring && !state.optQuery && !state.optFtextupd) {
      warnings.push('Не выбрано ни одного события или опции — сгенерированный конфиг фактически пуст.');
    }

    if (state.events.length > 20) warnings.push(`Выбрано ${state.events.length} событий/журналов. Рекомендуется не более 20 элементов <log>.`);

    if (state.events.some((e) => ['SDBL', 'DBMSSQL', 'DBPOSTGRS', 'DBORACLE', 'DB2', 'DBV8DBENG'].includes(e))) {
      warnings.push('Выбраны события СУБД — они могут быстро заполнить диск. Рекомендуется добавить фильтр по duration.');
    }

    if (state.plansqlEnabled) warnings.push('Сбор планов запросов (plansql) замедляет выполнение запросов.');
    if (state.memEnabled) warnings.push('Мониторинг памяти (mem) снижает производительность.');
    if (state.systemEnabled && state.systemLevel.toLowerCase() === 'trace') warnings.push('Уровень Trace для системных событий генерирует огромный объём данных.');

    warnings = warnings.concat(duplicates);

    if (warnings.length) {
      els.validationPanel.innerHTML = warnings.map((w) => `<div class="val-item val-warn">${escapeHtml(w)}</div>`).join('');
    } else {
      els.validationPanel.innerHTML = '<div class="val-item val-ok">Конфигурация выглядит корректно</div>';
    }

    saveToStorage();
  }

  // ---------------------------------------------------------------------------
  // Presets
  // ---------------------------------------------------------------------------
  function applyPreset() {
    const preset = els.presetSelect.value;
    if (!preset) return;

    state = JSON.parse(JSON.stringify(DEFAULT_STATE));

    switch (preset) {
      case 'full':
        state.events = ['SDBL', 'DBMSSQL', 'DBPOSTGRS', 'DBORACLE', 'DBV8DBENG', 'EXCP', 'EXCPCNTX', 'TLOCK', 'TTIMEOUT', 'TDEADLOCK', 'CONN', 'SESN', 'PROC', 'CALL', 'SCALL', 'MEM', 'LEAKS'];
        state.properties = ['all'];
        state.systemEnabled = true;
        state.systemLevel = 'Trace';
        break;
      case 'queries':
        state.events = ['SDBL', 'DBMSSQL'];
        state.filters = [{ prop: 'duration', op: 'gt', value: '100000' }];
        state.properties = ['sql', 'plansqltext', 'context'];
        state.plansqlEnabled = true;
        break;
      case 'locks':
        state.events = ['TLOCK', 'TTIMEOUT', 'TDEADLOCK', 'SDBL'];
        state.filters = [{ prop: 'Func', op: 'like', value: '%Transaction%' }];
        state.properties = ['all'];
        state.optDbmslocks = true;
        break;
      case 'exceptions':
        state.events = ['EXCP', 'EXCPCNTX'];
        state.properties = ['all'];
        state.dumpEnabled = true;
        state.dumpType = '3';
        state.dumpExternal = true;
        break;
      case 'memory':
        state.events = ['MEM', 'LEAKS', 'CALL', 'EXCP'];
        state.properties = ['all'];
        state.memEnabled = true;
        state.leaksEnabled = true;
        state.leaksServer = true;
        state.optScriptcircrefs = true;
        break;
      case 'transactions':
        state.events = ['SDBL'];
        state.filters = [{ prop: 'Func', op: 'like', value: '%Transaction%' }];
        state.properties = ['all'];
        break;
      case 'errors':
        state.events = ['EXCP'];
        state.properties = ['all'];
        state.systemEnabled = true;
        state.systemLevel = 'Error';
        break;
    }

    syncUI();
    renderEvents();
    renderFilters();
    generateXML();
    els.statusText.textContent = `Применён пресет «${els.presetSelect.options[els.presetSelect.selectedIndex].text}»`;
  }

  // ---------------------------------------------------------------------------
  // IO
  // ---------------------------------------------------------------------------
  function copyXML() {
    const text = els.xmlOutput.textContent;
    navigator.clipboard.writeText(text).then(() => {
      els.statusText.textContent = 'XML скопирован в буфер обмена';
    }, () => {
      els.statusText.textContent = 'Не удалось скопировать';
    });
  }

  async function downloadXML() {
    const content = els.xmlOutput.textContent;
    if (window.electronAPI) {
      const result = await window.electronAPI.saveFile({
        defaultPath: 'logcfg.xml',
        filters: [{ name: 'XML files', extensions: ['xml'] }, { name: 'All files', extensions: ['*'] }],
        content
      });
      if (result && !result.canceled && !result.error) {
        els.statusText.textContent = `Сохранено: ${result.filePath}`;
      } else if (result && result.error) {
        els.statusText.textContent = `Ошибка сохранения: ${result.error}`;
      }
    } else {
      // Fallback for browser
      const blob = new Blob([content], { type: 'application/xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'logcfg.xml';
      a.click();
      URL.revokeObjectURL(url);
      els.statusText.textContent = 'XML скачан';
    }
  }

  function saveConfig() {
    if (window.electronAPI) {
      window.electronAPI.saveFile({
        defaultPath: 'logcfg-config.json',
        filters: [{ name: 'JSON', extensions: ['json'] }],
        content: JSON.stringify(state, null, 2)
      }).then((result) => {
        if (!result.canceled && !result.error) els.statusText.textContent = 'Конфигурация сохранена';
      });
    } else {
      localStorage.setItem('logcfg_state', JSON.stringify(state));
      els.statusText.textContent = 'Конфигурация сохранена в localStorage';
    }
  }

  async function loadConfig() {
    if (window.electronAPI) {
      const result = await window.electronAPI.loadFile({
        filters: [{ name: 'JSON', extensions: ['json'] }]
      });
      if (result && !result.canceled && !result.error) {
        try {
          const loaded = JSON.parse(result.content);
          state = { ...DEFAULT_STATE, ...loaded };
          syncUI();
          renderEvents();
          renderFilters();
          generateXML();
          els.statusText.textContent = 'Конфигурация загружена';
        } catch (err) {
          els.statusText.textContent = 'Ошибка чтения файла конфигурации';
        }
      }
    } else {
      const raw = localStorage.getItem('logcfg_state');
      if (raw) {
        try {
          const loaded = JSON.parse(raw);
          state = { ...DEFAULT_STATE, ...loaded };
          syncUI();
          renderEvents();
          renderFilters();
          generateXML();
          els.statusText.textContent = 'Конфигурация восстановлена';
        } catch (e) {
          // ignore
        }
      }
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem('logcfg_state', JSON.stringify(state));
    } catch (e) {
      // ignore
    }
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem('logcfg_state');
      if (raw) {
        const loaded = JSON.parse(raw);
        state = { ...DEFAULT_STATE, ...loaded };
      }
    } catch (e) {
      // ignore
    }
  }

  function resetAll() {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    els.presetSelect.value = '';
    syncUI();
    renderEvents();
    renderFilters();
    generateXML();
    els.statusText.textContent = 'Конфигурация сброшена';
  }

  // ---------------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function escapeAttr(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  init();
})();
