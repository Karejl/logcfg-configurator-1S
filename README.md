<p align="center">
  <img src="assets/xml.ico" alt="Логотип" width="96">
</p>

<h1 align="center">logcfg.xml Configurator</h1>

<p align="center">
  Визуальный конфигуратор файла <code>logcfg.xml</code> технологического журнала<br>
  <strong>1С:Предприятие 8.3</strong>
</p>

<p align="center">
  <a href="#возможности">Возможности</a> •
  <a href="#установка-и-запуск">Установка</a> •
  <a href="#команды">Команды</a> •
  <a href="#сборка">Сборка</a> •
  <a href="#расположение-logcfgxml">Расположение</a> •
  <a href="#автор">Автор</a>
</p>

---

## Интерфейс

<p align="center">
  <img src="pic1.png" alt="Главный экран" width="100%">
</p>

<p align="center">
  <img src="pic2.png" alt="Генерация XML" width="100%">
</p>

---

## Возможности

- Полная поддержка спецификации `logcfg.xml` для 1С:Предприятие 8.3
- **40+ типов событий** с группировкой по категориям
- Динамические **фильтры** по свойствам (`eq`, `ne`, `gt`, `ge`, `lt`, `le`, `like`)
- Настройка свойств для записи (`all`, `sql`, `plansqltext`, `context`, `duration`, `usr`)
- Конфигурация **дампов** аварийного завершения (тип, скриншот, внешний dumper)
- **Системные события** с выбором уровня и фильтрацией по компоненте/классу
- **Мониторинг памяти** и отслеживание утечек (`mem`, `leaks`)
- Планы запросов (`plansql`), блокировки СУБД, циклические ссылки, ввод по строке
- **7 готовых пресетов**: полный журнал, запросы, блокировки, исключения, память, транзакции, ошибки
- Генерация валидного XML с namespace `http://v8.1c.ru/v8/tech-log`
- **Автоматическая валидация**: проверка путей, предупреждения о производительности
- Сохранение/загрузка конфигурации в JSON
- Копирование в буфер обмена и скачивание файла
- Встроенная **справка** с описанием параметров и примерами

---

## Установка и запуск

### Требования

- [Node.js](https://nodejs.org/) 18+ и npm

### Клонирование и установка зависимостей

```bash
git clone <url-репозитория>
cd logcfg-configurator-electron
npm install
```

### Запуск в режиме разработки

```bash
npm start
```

---

## Команды

| Команда | Описание |
|---------|----------|
| `npm install` | Установка зависимостей |
| `npm start` | Запуск приложения в режиме разработки |
| `npm run build` | Сборка установщика и портативной версии |
| `npm run build:dir` | Сборка в папку (без упаковки) |

---

## Сборка

### Установщик Windows (NSIS)

```bash
npm run build
```

Результат будет в папке `release/`:
- `Logcfg Configurator Setup *.exe` — установщик
- `Logcfg Configurator *.exe` — портативная версия (portable)

### Портативная версия

Портативная версия создаётся автоматически при сборке. Не требует установки — просто запустите `.exe` файл.

### Сборка для Linux

```bash
npm run build -- --linux
```

### Сборка для macOS

```bash
npm run build -- --mac
```

---

## Расположение logcfg.xml

| ОС | Путь |
|----|------|
| **Windows** | `C:\Program Files\1cv8\conf\logcfg.xml` |
| **Windows** (конкретная версия) | `C:\Program Files\1cv8\8.3.XX.XXXX\bin\conf\logcfg.xml` |
| **Linux** | `/opt/1cv8/conf/logcfg.xml` |
| **Linux** (конкретная версия) | `/opt/1cv8/x86_64/8.3.XX.XXXX/conf/logcfg.xml` |

---

## Структура проекта

```
logcfg-configurator-electron/
├── assets/
│   └── xml.ico          # Иконка приложения
├── presets/             # JSON-файлы пресетов (опционально)
├── index.html           # Интерфейс приложения
├── main.js              # Основной процесс Electron
├── preload.js           # Безопасный мост между процессами
├── renderer.js          # Логика UI и генерации XML
├── styles.css           # Стили (тёмная тема)
├── package.json         # Метаданные и настройки сборки
├── .gitignore           # Игнорируемые файлы
└── README.md            # Документация
```

---

## Технический стек

| Компонент | Технология |
|-----------|------------|
| Рантайм | [Electron](https://www.electronjs.org/) 31+ |
| Фронтенд | HTML5, CSS3 (Flexbox, Grid), JavaScript (ES6+) |
| Сборщик | [electron-builder](https://www.electron.build/) |
| Тема | Тёмная (GitHub Dark) |
| Шрифт | Courier New, Consolas (моноширинный) |

---

## Справка

Приложение содержит встроенную справку с описанием:

- Элементов конфигурации `logcfg.xml`
- Типов событий и их описания
- Операторов фильтрации
- Типов дампов
- Мониторинга памяти и утечек
- Практических примеров настройки

Открыть справку можно кнопкой **?** в верхней панели.

---

## Иконка

Иконка приложения взята с ресурса [Flaticon](https://www.flaticon.com/free-icons/xml):

> <a href="https://www.flaticon.com/free-icons/xml" title="xml icons">Xml icons created by Freepik - Flaticon</a>

---

## Автор

**Новоженин Константин Павлович**

- Email: [dev1c.kpn@gmail.com](mailto:dev1c.kpn@gmail.com)
- Год: 2026
- Версия: 1.0.0

---

## Источники

1. [Официальная документация 1С — Технологический журнал](https://its.1c.ru/db/v8321doc#bookmark:adm:TI000000393)
2. [Infostart — Настройка технологического журнала 1С](https://infostart.ru/1c/articles/2020498/)

---

## Лицензия

MIT License
