// ===== STATE =====
let currentUnit = 1;
let currentTab = 'study';
let fcIndex = 0;
let fcFlipped = false;
let quizIndex = 0;
let quizAnswers = [];
let quizQuestions = [];
let fullQuizQuestions = [];
let fqIndex = 0;
let fqAnswers = [];
let glossaryFilter = 'all';

// ===== NAVIGATION =====
function navigate(page, unitNum) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  if (page === 'home') {
    document.getElementById('page-home').classList.remove('hidden');
    document.getElementById('nav-home').classList.add('active');
    updateDashboard();
  } else if (page === 'unit') {
    currentUnit = unitNum;
    document.getElementById('page-unit').classList.remove('hidden');
    loadUnit(unitNum);
    showTab('study');
    markUnitStarted(unitNum);
  } else if (page === 'glossary') {
    document.getElementById('page-glossary').classList.remove('hidden');
    document.getElementById('nav-glossary').classList.add('active');
    buildGlossary();
  } else if (page === 'quiz-all') {
    document.getElementById('page-quiz-all').classList.remove('hidden');
    document.getElementById('nav-quiz-all').classList.add('active');
    startFullQuiz();
  }
  window.scrollTo(0, 0);
}

// ===== UNIT LOADER =====
function loadUnit(num) {
  const unit = UNITS[num];
  if (!unit) return;

  document.getElementById('unit-breadcrumb').textContent = `Unit ${num}: ${unit.title}`;
  document.getElementById('unit-page-num').textContent = `Unit ${num} — ${unit.section}`;
  document.getElementById('unit-page-title').textContent = unit.title;
  document.getElementById('unit-page-desc').textContent = unit.description;

  // Prev/Next buttons
  const prevBtn = document.getElementById('btn-prev-unit');
  const nextBtn = document.getElementById('btn-next-unit');
  prevBtn.style.visibility = num <= 1 ? 'hidden' : 'visible';
  nextBtn.style.visibility = num >= Object.keys(UNITS).length ? 'hidden' : 'visible';

  buildStudyContent(unit);
  buildFlashcards(unit);
  setupQuiz(unit);
}

// ===== STUDY CONTENT =====
function buildStudyContent(unit) {
  const container = document.getElementById('study-content');
  container.innerHTML = unit.concepts.map((c, i) => `
    <div class="concept-section">
      <button class="concept-toggle" onclick="toggleConcept(${i})" id="toggle-${i}">
        ${c.title}
        <span class="toggle-arrow">&#9660;</span>
      </button>
      <div class="concept-body hidden" id="concept-body-${i}">
        ${c.content}
      </div>
    </div>
  `).join('');
}

function toggleConcept(i) {
  const body = document.getElementById(`concept-body-${i}`);
  const toggle = document.getElementById(`toggle-${i}`);
  body.classList.toggle('hidden');
  toggle.classList.toggle('open');
}

// ===== FLASHCARDS =====
function buildFlashcards(unit) {
  fcIndex = 0;
  fcFlipped = false;
  updateCard(unit.flashcards);
}

function updateCard(cards) {
  if (!cards || cards.length === 0) return;
  document.getElementById('fc-current').textContent = fcIndex + 1;
  document.getElementById('fc-total').textContent = cards.length;
  document.getElementById('fc-front').textContent = cards[fcIndex].term;
  document.getElementById('fc-back').textContent = cards[fcIndex].def;
  document.getElementById('flashcard-inner').classList.remove('flipped');
  fcFlipped = false;
  incrementCardsReviewed();
}

function flipCard() {
  const inner = document.getElementById('flashcard-inner');
  inner.classList.toggle('flipped');
  fcFlipped = !fcFlipped;
}

function nextCard() {
  const cards = UNITS[currentUnit].flashcards;
  if (fcIndex < cards.length - 1) { fcIndex++; updateCard(cards); }
}

function prevCard() {
  const cards = UNITS[currentUnit].flashcards;
  if (fcIndex > 0) { fcIndex--; updateCard(cards); }
}

// ===== QUIZ =====
function setupQuiz(unit) {
  quizQuestions = shuffle([...unit.quiz]);
  quizIndex = 0;
  quizAnswers = new Array(quizQuestions.length).fill(null);
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-container').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const q = quizQuestions[quizIndex];
  const total = quizQuestions.length;
  document.getElementById('q-current').textContent = quizIndex + 1;
  document.getElementById('q-total').textContent = total;
  document.getElementById('quiz-progress-fill').style.width = `${((quizIndex + 1) / total) * 100}%`;
  document.getElementById('question-text').textContent = q.q;
  document.getElementById('question-explanation').classList.add('hidden');
  document.getElementById('btn-prev-q').classList.toggle('hidden', quizIndex === 0);
  document.getElementById('btn-next-q').textContent = quizIndex === total - 1 ? 'Finish Quiz' : 'Next Question';

  const opts = document.getElementById('options-list');
  opts.innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" onclick="selectAnswer(${i})" id="opt-${i}">${opt}</button>
  `).join('');

  // Restore previous answer
  if (quizAnswers[quizIndex] !== null) showAnswerFeedback(quizAnswers[quizIndex]);
}

function selectAnswer(i) {
  if (quizAnswers[quizIndex] !== null) return;
  quizAnswers[quizIndex] = i;
  showAnswerFeedback(i);
}

function showAnswerFeedback(selected) {
  const q = quizQuestions[quizIndex];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  btns[selected].classList.add(selected === q.answer ? 'correct' : 'incorrect');
  if (selected !== q.answer) btns[q.answer].classList.add('show-answer');
  const exp = document.getElementById('question-explanation');
  exp.textContent = q.explanation;
  exp.classList.remove('hidden');
}

function nextQuestion() {
  if (quizAnswers[quizIndex] === null) return; // must answer first
  if (quizIndex < quizQuestions.length - 1) {
    quizIndex++;
    renderQuestion();
  } else {
    showQuizResults();
  }
}

function prevQuestion() {
  if (quizIndex > 0) { quizIndex--; renderQuestion(); }
}

function showQuizResults() {
  const correct = quizAnswers.filter((a, i) => a === quizQuestions[i].answer).length;
  const total = quizQuestions.length;
  const pct = Math.round((correct / total) * 100);
  document.getElementById('quiz-container').classList.add('hidden');
  document.getElementById('quiz-results').classList.remove('hidden');
  document.getElementById('results-score').textContent = `${pct}%`;
  document.getElementById('results-label').textContent = pct >= 71 ? 'Passing Score!' : 'Keep Studying';
  document.getElementById('results-detail').textContent = `${correct} of ${total} correct`;
  saveBestScore(pct);
}

function retakeQuiz() {
  setupQuiz(UNITS[currentUnit]);
}

// ===== TABS =====
function showTab(tab) {
  currentTab = tab;
  ['study', 'flashcards', 'quiz'].forEach(t => {
    document.getElementById(`tab-content-${t}`).classList.toggle('hidden', t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle('active', t === tab);
  });
}

// ===== FULL EXAM QUIZ =====
function startFullQuiz() {
  // Pull questions from all units
  const all = [];
  Object.values(UNITS).forEach(u => all.push(...u.quiz));
  fullQuizQuestions = shuffle(all).slice(0, 60);
  fqIndex = 0;
  fqAnswers = new Array(fullQuizQuestions.length).fill(null);
  document.getElementById('full-quiz-results').classList.add('hidden');
  document.getElementById('full-quiz-container').classList.remove('hidden');
  document.getElementById('fq-total').textContent = fullQuizQuestions.length;
  fqRenderQuestion();
}

function fqRenderQuestion() {
  const q = fullQuizQuestions[fqIndex];
  const total = fullQuizQuestions.length;
  document.getElementById('fq-current').textContent = fqIndex + 1;
  document.getElementById('fq-progress-fill').style.width = `${((fqIndex + 1) / total) * 100}%`;
  document.getElementById('fq-question-text').textContent = q.q;
  document.getElementById('fq-question-explanation').classList.add('hidden');
  document.getElementById('fq-btn-prev').classList.toggle('hidden', fqIndex === 0);
  document.getElementById('fq-btn-next').textContent = fqIndex === total - 1 ? 'Finish Exam' : 'Next Question';

  const opts = document.getElementById('fq-options-list');
  opts.innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" onclick="fqSelectAnswer(${i})" id="fq-opt-${i}">${opt}</button>
  `).join('');

  if (fqAnswers[fqIndex] !== null) fqShowFeedback(fqAnswers[fqIndex]);
}

function fqSelectAnswer(i) {
  if (fqAnswers[fqIndex] !== null) return;
  fqAnswers[fqIndex] = i;
  fqShowFeedback(i);
}

function fqShowFeedback(selected) {
  const q = fullQuizQuestions[fqIndex];
  const btns = document.querySelectorAll('#fq-options-list .option-btn');
  btns.forEach(b => b.disabled = true);
  btns[selected].classList.add(selected === q.answer ? 'correct' : 'incorrect');
  if (selected !== q.answer) btns[q.answer].classList.add('show-answer');
  const exp = document.getElementById('fq-question-explanation');
  exp.textContent = q.explanation;
  exp.classList.remove('hidden');
}

function fqNextQuestion() {
  if (fqAnswers[fqIndex] === null) return;
  if (fqIndex < fullQuizQuestions.length - 1) {
    fqIndex++;
    fqRenderQuestion();
  } else {
    fqShowResults();
  }
}

function fqPrevQuestion() {
  if (fqIndex > 0) { fqIndex--; fqRenderQuestion(); }
}

function fqShowResults() {
  const correct = fqAnswers.filter((a, i) => a === fullQuizQuestions[i].answer).length;
  const total = fullQuizQuestions.length;
  const pct = Math.round((correct / total) * 100);
  document.getElementById('full-quiz-container').classList.add('hidden');
  document.getElementById('full-quiz-results').classList.remove('hidden');
  document.getElementById('fq-results-score').textContent = `${pct}%`;
  document.getElementById('fq-results-label').textContent = pct >= 71 ? 'Passing Score!' : 'Keep Studying';
  document.getElementById('fq-results-detail').textContent = `${correct} of ${total} correct — Need 71% (92/130) to pass`;
  saveBestScore(pct);
}

// ===== UNIT NAV =====
function prevUnit() { if (currentUnit > 1) navigate('unit', currentUnit - 1); }
function nextUnit() { if (currentUnit < Object.keys(UNITS).length) navigate('unit', currentUnit + 1); }

// ===== GLOSSARY =====
const SECTIONS = [
  { key: 'all',   label: 'All Terms',            units: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24] },
  { key: 's1',    label: 'Investment Vehicles',   units: [1,2,3,4,5] },
  { key: 's2',    label: 'Economic Factors',      units: [6,7] },
  { key: 's3',    label: 'Laws & Regulations',    units: [8,9,10,11,12,13,14] },
  { key: 's4',    label: 'Client Strategies',     units: [15,16,17,18,19,20,21,22,23,24] },
];

function getAllTerms() {
  const all = [];
  Object.entries(UNITS).forEach(([num, unit]) => {
    unit.flashcards.forEach(fc => all.push({
      term: fc.term,
      def: fc.def,
      unit: `Unit ${num}: ${unit.title}`,
      unitNum: parseInt(num)
    }));
  });
  return all;
}

function buildGlossary() {
  const filterDiv = document.getElementById('glossary-filters');

  // Section row
  const sectionBtns = SECTIONS.map(s => `
    <button class="filter-btn ${glossaryFilter === s.key ? 'active' : ''}" onclick="setGlossaryFilter('${s.key}')">${s.label}</button>
  `).join('');

  // Unit row — show units belonging to active section
  const activeSection = SECTIONS.find(s => s.key === glossaryFilter) || SECTIONS[0];
  const unitBtns = activeSection.units.map(n => `
    <button class="filter-btn unit-filter-btn ${glossaryFilter === String(n) ? 'active' : ''}" onclick="setGlossaryFilter('${n}')">Unit ${n}</button>
  `).join('');

  filterDiv.innerHTML = `
    <div class="filter-row">${sectionBtns}</div>
    <div class="filter-row filter-row-units">${unitBtns}</div>
  `;

  renderGlossaryList(getAllTerms());
}

function setGlossaryFilter(key) {
  glossaryFilter = key;
  document.getElementById('glossary-input').value = '';
  buildGlossary();
}

function filterGlossary() {
  const q = document.getElementById('glossary-input').value.toLowerCase();
  const filtered = getAllTerms()
    .filter(item => applyFilter(item))
    .filter(item => item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q))
    .sort((a, b) => a.term.localeCompare(b.term));
  renderGlossaryList(filtered, true);
}

function applyFilter(item) {
  if (glossaryFilter === 'all') return true;
  // numeric = unit filter
  if (!isNaN(glossaryFilter)) return item.unitNum === parseInt(glossaryFilter);
  // section key
  const section = SECTIONS.find(s => s.key === glossaryFilter);
  return section ? section.units.includes(item.unitNum) : true;
}

function renderGlossaryList(items, fromSearch) {
  const filtered = fromSearch ? items : items.filter(i => applyFilter(i)).sort((a,b) => a.term.localeCompare(b.term));
  const groups = {};
  filtered.forEach(item => {
    const letter = item.term[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(item);
  });

  document.getElementById('glossary-list').innerHTML = Object.keys(groups).sort().map(letter => `
    <div class="glossary-group">
      <div class="glossary-letter">${letter}</div>
      ${groups[letter].map(item => `
        <div class="glossary-item">
          <div class="glossary-term">${item.term}</div>
          <div class="glossary-def">${item.def}</div>
          <div class="glossary-unit-tag">${item.unit}</div>
        </div>
      `).join('')}
    </div>
  `).join('') || '<p style="color:var(--text-muted);padding:20px 0;">No terms found.</p>';
}

// ===== PROGRESS / STORAGE =====
function markUnitStarted(num) {
  const data = getProgress();
  if (!data.started.includes(num)) data.started.push(num);
  saveProgress(data);
  updateDashboard();
  updateUnitBadge(num);
}

function incrementCardsReviewed() {
  const data = getProgress();
  data.cardsReviewed = (data.cardsReviewed || 0) + 1;
  saveProgress(data);
  updateDashboard();
}

function saveBestScore(pct) {
  const data = getProgress();
  data.bestScore = Math.max(data.bestScore || 0, pct);
  saveProgress(data);
  updateDashboard();
}

function getProgress() {
  try { return JSON.parse(localStorage.getItem('s65_progress')) || { started: [], cardsReviewed: 0, bestScore: 0 }; }
  catch { return { started: [], cardsReviewed: 0, bestScore: 0 }; }
}

function saveProgress(data) {
  localStorage.setItem('s65_progress', JSON.stringify(data));
}

function updateDashboard() {
  const data = getProgress();
  document.getElementById('stat-units-done').textContent = data.started.length;
  document.getElementById('stat-cards-seen').textContent = data.cardsReviewed || 0;
  document.getElementById('stat-quiz-score').textContent = data.bestScore ? `${data.bestScore}%` : '—';
  Object.keys(UNITS).forEach(n => updateUnitBadge(parseInt(n)));
}

function updateUnitBadge(num) {
  const el = document.getElementById(`prog-${num}`);
  if (!el) return;
  const data = getProgress();
  if (data.started.includes(num)) {
    el.textContent = 'In Progress';
    el.classList.add('started');
  }
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

// ===== THEME =====
function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  const label = isDark ? 'Light Mode' : 'Dark Mode';
  document.getElementById('theme-toggle').textContent = label;
  const mob = document.getElementById('theme-toggle-mobile');
  if (mob) mob.textContent = label;
  localStorage.setItem('s65_theme', isDark ? 'dark' : 'light');
}

// ===== HELPERS =====
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  const theme = localStorage.getItem('s65_theme');
  if (theme === 'dark') {
    document.body.classList.add('dark');
    document.getElementById('theme-toggle').textContent = 'Light Mode';
    const mob = document.getElementById('theme-toggle-mobile');
    if (mob) mob.textContent = 'Light Mode';
  }
  navigate('home');
});
