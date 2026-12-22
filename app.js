const courses = [
  {
    id: "html",
    title: "HTML",
    lessons: [
      {
        id: "html-intro",
        title: "Основы HTML и семантика",
        summary: "Изучаем структуру документа и базовые теги разметки.",
        sections: [
          {
            id: "structure",
            heading: "Структура страницы",
            text: "Каждый документ начинается с объявления <code class='inline'>&lt;!DOCTYPE html&gt;</code> и корневого тега <code class='inline'>&lt;html&gt;</code>.",
            code: `<!DOCTYPE html>\n<html lang="ru">\n  <head>\n    <title>Моя страница</title>\n  </head>\n  <body>\n    <h1>Привет, мир!</h1>\n  </body>\n</html>`
          },
          {
            id: "semantic",
            heading: "Семантические теги",
            text: "Используйте <code class='inline'>&lt;header&gt;</code>, <code class='inline'>&lt;main&gt;</code> и <code class='inline'>&lt;footer&gt;</code> для понятной структуры.",
            code: `<main>\n  <article>\n    <h2>Статья</h2>\n    <p>Текст статьи...</p>\n  </article>\n</main>`
          }
        ],
        quiz: {
          question: "Какой тег задаёт главный заголовок на странице?",
          options: ["<p>", "<h1>", "<head>", "<div>"],
          answer: 1
        }
      },
      {
        id: "html-links-images",
        title: "Ссылки и изображения",
        summary: "Создаём навигацию и размещаем изображения на странице.",
        sections: [
          {
            id: "links",
            heading: "Ссылки",
            text: "Тег <code class='inline'>&lt;a&gt;</code> создаёт ссылку. Атрибут <code class='inline'>href</code> задаёт адрес назначения.",
            code: `<a href="https://example.com">Перейти на сайт</a>\n<a href="#contacts">Раздел контакты</a>`
          },
          {
            id: "images",
            heading: "Изображения",
            text: "Тег <code class='inline'>&lt;img&gt;</code> вставляет изображение, а атрибут <code class='inline'>alt</code> описывает его.",
            code: `<img src="photo.jpg" alt="Фото автора" width="300">`
          }
        ],
        quiz: {
          question: "Какой атрибут задаёт адрес ссылки?",
          options: ["src", "alt", "href", "title"],
          answer: 2
        }
      },
      {
        id: "html-lists-tables",
        title: "Списки и таблицы",
        summary: "Представляем упорядоченные данные с помощью списков и таблиц.",
        sections: [
          {
            id: "lists",
            heading: "Списки",
            text: "Используйте <code class='inline'>&lt;ul&gt;</code> для маркированного и <code class='inline'>&lt;ol&gt;</code> для нумерованного списка.",
            code: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>`
          },
          {
            id: "tables",
            heading: "Таблицы",
            text: "Таблица состоит из строк <code class='inline'>&lt;tr&gt;</code>, ячеек заголовка <code class='inline'>&lt;th&gt;</code> и данных <code class='inline'>&lt;td&gt;</code>.",
            code: `<table>\n  <tr><th>Курс</th><th>Уроков</th></tr>\n  <tr><td>HTML</td><td>4</td></tr>\n</table>`
          }
        ],
        quiz: {
          question: "Какой тег создаёт нумерованный список?",
          options: ["<ul>", "<ol>", "<li>", "<dl>"],
          answer: 1
        }
      },
      {
        id: "html-forms",
        title: "Формы и поля ввода",
        summary: "Собираем данные пользователя с помощью HTML-форм.",
        sections: [
          {
            id: "form-fields",
            heading: "Поля формы",
            text: "Форма содержит поля ввода, а атрибут <code class='inline'>label</code> связывает подпись с конкретным элементом.",
            code: `<form>\n  <label for="email">Email</label>\n  <input id="email" type="email" required>\n  <button type="submit">Отправить</button>\n</form>`
          }
        ],
        quiz: {
          question: "Какой атрибут связывает input с label?",
          options: ["name", "type", "for/id", "value"],
          answer: 2
        }
      }
    ]
  },
  {
    id: "css",
    title: "CSS",
    lessons: [
      {
        id: "css-flex",
        title: "Flexbox и сетки",
        summary: "Как быстро выравнивать элементы с помощью CSS.",
        sections: [
          {
            id: "flexbox",
            heading: "Контейнер Flex",
            text: "Свойство <code class='inline'>display: flex</code> превращает блок в гибкий контейнер.",
            code: `.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}`
          }
        ],
        quiz: {
          question: "Какое свойство включает Flexbox?",
          options: ["display: block", "display: flex", "position: flex", "flex: auto"],
          answer: 1
        }
      },
      {
        id: "css-grid",
        title: "CSS Grid",
        summary: "Строим двумерные сетки строк и колонок.",
        sections: [
          {
            id: "grid-basics",
            heading: "Базовая сетка",
            text: "Свойство <code class='inline'>grid-template-columns</code> задаёт количество и ширину колонок.",
            code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}`
          }
        ],
        quiz: {
          question: "Какое свойство задаёт число колонок в Grid?",
          options: ["grid-rows", "grid-template-columns", "columns", "grid-gap"],
          answer: 1
        }
      },
      {
        id: "css-position",
        title: "Позиционирование",
        summary: "Управляем расположением элементов на странице.",
        sections: [
          {
            id: "positioning",
            heading: "Виды position",
            text: "Значения <code class='inline'>relative</code>, <code class='inline'>absolute</code>, <code class='inline'>fixed</code> и <code class='inline'>sticky</code> используют для точного позиционирования.",
            code: `.menu {\n  position: sticky;\n  top: 0;\n}\n\n.icon {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}`
          }
        ],
        quiz: {
          question: "Какое значение position закрепляет элемент относительно области просмотра?",
          options: ["relative", "absolute", "fixed", "static"],
          answer: 2
        }
      },
      {
        id: "css-responsive",
        title: "Адаптивная вёрстка",
        summary: "Подстраиваем интерфейс под разные размеры экрана.",
        sections: [
          {
            id: "media-queries",
            heading: "Медиазапросы",
            text: "Медиазапросы применяют стили, когда размер экрана соответствует заданному условию.",
            code: `.card {\n  width: 300px;\n}\n\n@media (max-width: 600px) {\n  .card {\n    width: 100%;\n  }\n}`
          }
        ],
        quiz: {
          question: "Для чего используются медиазапросы?",
          options: ["Для загрузки шрифтов", "Для адаптации стилей", "Для анимации SVG", "Для проверки JavaScript"],
          answer: 1
        }
      }
    ]
  },
  {
    id: "js",
    title: "JavaScript",
    lessons: [
      {
        id: "js-control",
        title: "Условия и циклы",
        summary: "Управление потоком выполнения программы в JavaScript.",
        sections: [
          {
            id: "if-else",
            heading: "Условие if...else",
            text: "Блок <code class='inline'>if</code> выполняется, если условие возвращает <code class='inline'>true</code>.",
            code: `let age = 18;\n\nif (age >= 18) {\n  console.log("Доступ разрешён");\n} else {\n  console.log("Доступ запрещён");\n}`
          }
        ],
        quiz: {
          question: "Какой оператор проверяет строгое равенство?",
          options: ["=", "==", "===", "!="],
          answer: 2
        }
      },
      {
        id: "js-functions",
        title: "Функции",
        summary: "Разбиваем код на именованные и переиспользуемые блоки.",
        sections: [
          {
            id: "function-basics",
            heading: "Объявление функции",
            text: "Функция принимает параметры и может возвращать результат с помощью <code class='inline'>return</code>.",
            code: `function sum(a, b) {\n  return a + b;\n}\n\nconst result = sum(4, 6);\nconsole.log(result);`
          }
        ],
        quiz: {
          question: "Какое ключевое слово возвращает значение из функции?",
          options: ["break", "return", "yield", "exit"],
          answer: 1
        }
      },
      {
        id: "js-arrays",
        title: "Массивы",
        summary: "Храним и обрабатываем наборы значений.",
        sections: [
          {
            id: "array-methods",
            heading: "Методы массивов",
            text: "Метод <code class='inline'>map</code> создаёт новый массив, применяя функцию к каждому элементу.",
            code: `const numbers = [1, 2, 3];\nconst doubled = numbers.map(number => number * 2);\nconsole.log(doubled); // [2, 4, 6]`
          }
        ],
        quiz: {
          question: "Что делает метод map?",
          options: ["Удаляет элементы", "Создаёт новый преобразованный массив", "Сортирует строки", "Останавливает цикл"],
          answer: 1
        }
      },
      {
        id: "js-dom",
        title: "Работа с DOM",
        summary: "Находим элементы страницы и изменяем их содержимое.",
        sections: [
          {
            id: "dom-basics",
            heading: "Выбор и изменение элементов",
            text: "Метод <code class='inline'>querySelector</code> находит первый подходящий элемент.",
            code: `const title = document.querySelector("#title");\ntitle.textContent = "Новый заголовок";\n\ntitle.addEventListener("click", () => {\n  title.classList.toggle("active");\n});`
          }
        ],
        quiz: {
          question: "Какой метод находит элемент по CSS-селектору?",
          options: ["document.find()", "document.querySelector()", "document.getText()", "window.select()"],
          answer: 1
        }
      }
    ]
  },
  {
    id: "ai",
    title: "AI",
    lessons: [
      {
        id: "ai-prompts",
        title: "Промпт-инжиниринг",
        summary: "Как правильно формулировать запросы к языковым моделям.",
        sections: [
          {
            id: "prompt-formula",
            heading: "Роль + Задача + Контекст",
            text: "Чёткое указание роли и формата ответа значительно повышает качество генерации.",
            code: `Роль: Ты — опытный frontend-разработчик.\nЗадача: Объясни замыкания в JS.\nФормат: 3 коротких примера.`
          }
        ],
        quiz: {
          question: "Что улучшает ответ ИИ-модели?",
          options: ["Один короткий символ", "Чёткий контекст и формат", "Случайный текст", "Отсутствие задачи"],
          answer: 1
        }
      },
      {
        id: "ai-context",
        title: "Контекст и ограничения",
        summary: "Управляем объёмом входных данных и формулируем ограничения.",
        sections: [
          {
            id: "context-window",
            heading: "Контекстное окно",
            text: "Передавайте модели только нужные данные и явно указывайте границы задачи.",
            code: `Контекст:\nПользователь изучает JavaScript.\n\nОграничения:\n- Ответ до 5 пунктов\n- Только примеры с const и let`
          }
        ],
        quiz: {
          question: "Зачем ограничивать контекст запроса?",
          options: ["Чтобы ускорить генерацию шуток", "Чтобы убрать лишние данные и сфокусировать ответ", "Чтобы отключить модель", "Чтобы изменить язык системы"],
          answer: 1
        }
      },
      {
        id: "ai-output-format",
        title: "Форматы ответа",
        summary: "Получаем структурированные ответы в нужном формате.",
        sections: [
          {
            id: "json-output",
            heading: "Структурированный вывод",
            text: "Для автоматической обработки укажите точную структуру ответа или формат данных.",
            code: `Верни ответ в JSON:\n{\n  "topic": "название темы",\n  "level": "beginner|intermediate|advanced",\n  "steps": ["шаг 1", "шаг 2"]\n}`
          }
        ],
        quiz: {
          question: "Какой формат удобен для автоматической обработки?",
          options: ["Свободный текст", "JSON", "Произвольный рисунок", "Односложный ответ"],
          answer: 1
        }
      },
      {
        id: "ai-verification",
        title: "Проверка ответов ИИ",
        summary: "Проверяем факты, код и ограничения сгенерированных результатов.",
        sections: [
          {
            id: "verification-steps",
            heading: "Как проверять",
            text: "Критически оценивайте ответ: сверяйте факты, запускайте код и проверяйте безопасность данных.",
            code: `План проверки:\n1. Сверить факты с надёжным источником.\n2. Запустить код в тестовой среде.\n3. Проверить крайние случаи.\n4. Удалить секретные данные.`
          }
        ],
        quiz: {
          question: "Что нужно делать перед использованием ответа ИИ?",
          options: ["Слепо скопировать ответ", "Проверить факты и протестировать код", "Удалить все источники", "Не читать ответ"],
          answer: 1
        }
      }
    ]
  }
];

const allLessons = courses.flatMap(c => c.lessons.map(l => ({ ...l, courseTitle: c.title, courseId: c.id })));

let state;
try {
  state = JSON.parse(localStorage.getItem("codedocs_state") || "{}");
  if (!state || typeof state !== "object" || Array.isArray(state)) {
    state = {};
  }
} catch (error) {
  state = {};
}

state.completed = Array.isArray(state.completed) ? state.completed : [];
state.passedQuizzes = Array.isArray(state.passedQuizzes) ? state.passedQuizzes : [];
state.theme = state.theme === "light" ? "light" : "dark";
state.profile = state.profile && typeof state.profile === "object" ? state.profile : {};
state.profile.name = typeof state.profile.name === "string" ? state.profile.name : "Студент";
state.profile.email = typeof state.profile.email === "string" ? state.profile.email : "";
state.profile.bio = typeof state.profile.bio === "string" ? state.profile.bio : "";

let activeTab = "courses";
let activeLessonId = allLessons[0].id;

function saveState() {
  try {
    localStorage.setItem("codedocs_state", JSON.stringify(state));
  } catch (error) {
    // The interface remains usable if browser storage is unavailable.
  }
  updateMiniProgress();
}

function updateMiniProgress() {
  const pct = allLessons.length
    ? Math.round((state.completed.length / allLessons.length) * 100)
    : 0;
  document.getElementById("miniProgress").textContent = `${pct}%`;
}

function renderSidebar(filter = "") {
  const tree = document.getElementById("courseTree");
  const q = filter.toLowerCase();
  tree.innerHTML = courses
    .map(course => {
      const items = course.lessons.filter(l => l.title.toLowerCase().includes(q) || course.title.toLowerCase().includes(q));
      if (!items.length) return "";
      return `
        <div class="course-group">
          <div class="course-title">${course.title}</div>
          ${items
            .map(l => {
              const done = state.completed.includes(l.id) ? "✓" : "";
              const cls = activeTab === "courses" && l.id === activeLessonId ? "active" : "";
              return `<button class="lesson-link ${cls}" onclick="openLesson('${l.id}')"><span>${l.title}</span><span>${done}</span></button>`;
            })
            .join("")}
        </div>
      `;
    })
    .join("");
}

function openLesson(id) {
  if (!allLessons.some(l => l.id === id)) return;
  activeTab = "courses";
  activeLessonId = id;
  updateNavActive();
  renderSidebar(document.getElementById("searchInput").value);
  renderLesson();
}

function renderLesson() {
  let lesson = allLessons.find(l => l.id === activeLessonId);
  if (!lesson) {
    activeLessonId = allLessons[0]?.id;
    if (!activeLessonId) {
      document.getElementById("mainContent").innerHTML = "<h1>Уроки не найдены</h1>";
      document.getElementById("tocList").innerHTML = "";
      return;
    }
    lesson = allLessons.find(l => l.id === activeLessonId);
  }
  const idx = allLessons.findIndex(l => l.id === activeLessonId);
  const done = state.completed.includes(lesson.id);

  document.getElementById("mainContent").innerHTML = `
    <div class="eyebrow">${lesson.courseTitle}</div>
    <h1>${lesson.title}</h1>
    <p>${lesson.summary}</p>
    ${lesson.sections
      .map(
        s => `
      <h2 id="${s.id}">${s.heading}</h2>
      <p>${s.text}</p>
      <div class="code-block">
        <button class="copy-btn" onclick="copyCode(this)">Копировать</button>
        <pre><code>${escapeHtml(s.code)}</code></pre>
      </div>
    `
      )
      .join("")}
    <div class="card">
      <h3>Быстрый тест</h3>
      <p>${lesson.quiz.question}</p>
      ${lesson.quiz.options
        .map((opt, i) => `<button class="quiz-option" onclick="checkQuiz('${lesson.id}',${i}, ${lesson.quiz.answer}, this)">${escapeHtml(opt)}</button>`)
        .join("")}
    </div>
    <div class="lesson-actions">
      <button class="btn ${done ? "btn-outline" : ""}" onclick="toggleComplete('${lesson.id}')">
        ${done ? "✓ Урок пройден" : "Отметить пройденным"}
      </button>
      ${idx < allLessons.length - 1 ? `<button class="btn" onclick="openLesson('${allLessons[idx + 1].id}')">Следующий урок →</button>` : ""}
    </div>
  `;

  document.getElementById("tocList").innerHTML = lesson.sections
    .map(s => `<li><a href="#${s.id}">${s.heading}</a></li>`)
    .join("");
}

function renderQuizzes() {
  document.getElementById("tocList").innerHTML = "";
  document.getElementById("mainContent").innerHTML = `
    <div class="eyebrow">Проверка знаний</div>
    <h1>Тесты</h1>
    <p>Пройдите мини-тесты по всем направлениям, чтобы закрепить материал.</p>
    ${allLessons
      .map(
        l => `
      <div class="card">
        <div class="eyebrow">${l.courseTitle}</div>
        <h3>${l.title}</h3>
        <p>${l.quiz.question}</p>${l.quiz.options
          .map((opt, i) => `<button class="quiz-option" onclick="checkQuiz('${l.id}', ${i}, ${l.quiz.answer}, this)">${escapeHtml(opt)}</button>`)
          .join("")}
      </div>
    `
      )
      .join("")}
  `;
}

function renderProgress() {
  document.getElementById("tocList").innerHTML = "";
  const pct = Math.round((state.completed.length / allLessons.length) * 100);
  document.getElementById("mainContent").innerHTML = `
    <div class="eyebrow">Статистика</div>
    <h1>Ваш прогресс</h1>
    <div class="card">
      <h3>Общий прогресс: ${pct}%</h3>
      <p>Пройдено уроков: ${state.completed.length} из ${allLessons.length}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="grid-2">
      ${courses
        .map(c => {
          const done = c.lessons.filter(l => state.completed.includes(l.id)).length;
          const cpct = Math.round((done / c.lessons.length) * 100);
          return `
            <div class="card">
              <h3>${c.title}</h3>
              <p>${done} /${c.lessons.length} уроков</p>
              <div class="progress-bar"><div class="progress-fill" style="width:${cpct}%"></div></div>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderAchievements() {
  document.getElementById("tocList").innerHTML = "";
  const badges = [
    { title: "Первый шаг", desc: "Завершить 1 урок", unlocked: state.completed.length >= 1 },
    { title: "Отличник", desc: "Правильно ответить на 1 тест", unlocked: state.passedQuizzes.length >= 1 },
    { title: "Мастер CodeDocs", desc: "Завершить все уроки", unlocked: state.completed.length === allLessons.length }
  ];
  document.getElementById("mainContent").innerHTML = `
    <div class="eyebrow">Награды</div>
    <h1>Достижения</h1>
    <div class="grid-2">
      ${badges
        .map(
          b => `
        <div class="card" style="opacity:${b.unlocked ? 1 : 0.45}">
          <h3>${b.unlocked ? "🏆 " : "🔒 "}${b.title}</h3>
          <p>${b.desc}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function getProfileInitial(name) {
  const firstCharacter = name.trim().charAt(0);
  return firstCharacter ? firstCharacter : "С";
}

function renderProfile() {
  document.getElementById("tocList").innerHTML = "";
  const name = state.profile.name || "Студент";
  const email = state.profile.email || "";
  const bio = state.profile.bio || "";
  const pct = allLessons.length
    ? Math.round((state.completed.length / allLessons.length) * 100)
    : 0;

  document.getElementById("mainContent").innerHTML = `
    <div class="eyebrow">Личный кабинет</div>
    <h1>Профиль пользователя</h1>
    <div class="card">
      <div class="profile-header">
        <div class="profile-avatar">${escapeHtml(getProfileInitial(name))}</div>
        <div class="profile-info">
          <h2>${escapeHtml(name)}</h2>
          <p>${email ? escapeHtml(email) : "Email не указан"}</p>
        </div>
      </div>
      <p>Прогресс обучения: ${pct}%</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="card">
      <h3>Редактировать профиль</h3>
      <form class="profile-form" id="profileForm">
        <label class="profile-field">
          Имя
          <input type="text" name="name" maxlength="50" value="${escapeHtml(name)}" required>
        </label>
        <label class="profile-field">
          Email
          <input type="email" name="email" maxlength="100" value="${escapeHtml(email)}">
        </label>
        <label class="profile-field">
          О себе
          <textarea name="bio" rows="4" maxlength="300">${escapeHtml(bio)}</textarea>
        </label>
        <button class="btn" type="submit">Сохранить профиль</button>
      </form>
    </div>
  `;

  document.getElementById("profileForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.profile.name = String(form.get("name")).trim() || "Студент";
    state.profile.email = String(form.get("email")).trim();
    state.profile.bio = String(form.get("bio")).trim();
    saveState();
    renderProfile();
  });
}

function toggleComplete(id) {
  if (state.completed.includes(id)) {
    state.completed = state.completed.filter(x => x !== id);
  } else {
    state.completed.push(id);
  }
  saveState();
  renderSidebar(document.getElementById("searchInput").value);
  renderLesson();
}

function checkQuiz(lessonId, chosen, correct, btn) {
  const parent = btn.parentElement;
  parent.querySelectorAll(".quiz-option").forEach(el => (el.disabled = true));
  if (chosen === correct) {
    btn.classList.add("correct");
    if (!state.passedQuizzes.includes(lessonId)) {
      state.passedQuizzes.push(lessonId);
      saveState();
    }
  } else {
    btn.classList.add("wrong");
    parent.querySelectorAll(".quiz-option")[correct].classList.add("correct");
  }
}

function copyCode(btn) {
  const text = btn.nextElementSibling.innerText;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => copyTextFallback(text));
  } else {
    copyTextFallback(text);
  }
  btn.textContent = "Скопировано!";
  setTimeout(() => (btn.textContent = "Копировать"), 1500);
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function updateNavActive() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activeTab = btn.dataset.tab;
    updateNavActive();
    renderSidebar(document.getElementById("searchInput").value);

    if (activeTab === "courses") {
      openLesson(activeLessonId);
    } else if (activeTab === "quizzes") {
      renderQuizzes();
    } else if (activeTab === "progress") {
      renderProgress();
    } else if (activeTab === "achievements") {
      renderAchievements();
    } else if (activeTab === "profile") {
      renderProfile();
    }
  });
});

document.getElementById("searchInput").addEventListener("input", event => {
  renderSidebar(event.target.value);
});

document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("searchInput").focus();
  }
});

function applyTheme() {
  document.body.classList.toggle("light", state.theme === "light");
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
  themeToggle.title = state.theme === "light" ? "Включить тёмную тему" : "Включить светлую тему";
}

document.getElementById("themeToggle").addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  applyTheme();
  saveState();
});

applyTheme();
updateMiniProgress();
renderSidebar();
updateNavActive();
renderLesson();