document.addEventListener('DOMContentLoaded', () => {
  // KaTeX auto-render
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('konspekt-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeBtn.textContent = savedTheme === 'light' ? '🌙 Tungi rejim' : '☀️ Kunduzgi rejim';

  themeBtn.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    const next = curr === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('konspekt-theme', next);
    themeBtn.textContent = next === 'light' ? '🌙 Tungi rejim' : '☀️ Kunduzgi rejim';
  });

  // Mobile sidebar
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuToggle');
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (
      window.innerWidth <= 900 &&
      sidebar.classList.contains('open') &&
      !sidebar.contains(e.target) &&
      e.target !== menuBtn
    ) {
      sidebar.classList.remove('open');
    }
  });

  document.querySelectorAll('.nav-item a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) sidebar.classList.remove('open');
    });
  });

  // Search filter
  const searchInput = document.getElementById('searchInput');
  const sections = document.querySelectorAll('.topic-section');
  const navLinks = document.querySelectorAll('.nav-item a');
  const noResults = document.getElementById('noSearchResults');

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    let visibleCount = 0;
    sections.forEach(sec => {
      const match = !q || sec.innerText.toLowerCase().includes(q);
      sec.style.display = match ? 'block' : 'none';
      if (match) visibleCount++;
    });
    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    navLinks.forEach(link => {
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        link.parentElement.style.display = target.style.display === 'none' ? 'none' : 'block';
      }
    });
  });

  // Progress tracker
  const doneSet = new Set(JSON.parse(localStorage.getItem('konspekt-done') || '[]'));
  const totalTopics = 11;

  function updateProgress() {
    const count = doneSet.size;
    const pct = Math.round((count / totalTopics) * 100);
    document.getElementById('progressText').textContent = `${count} / ${totalTopics} mavzu (${pct}%)`;
    document.getElementById('progressFill').style.width = `${pct}%`;

    document.querySelectorAll('.done-toggle').forEach(btn => {
      const id = btn.dataset.topic;
      const isDone = doneSet.has(id);
      btn.classList.toggle('active', isDone);
      btn.textContent = isDone ? '✓ O\'zlashtirildi' : 'Belgilash';
      const navLink = document.querySelector(`.nav-item a[href="#${id}"]`);
      if (navLink) navLink.classList.toggle('done', isDone);
    });
  }

  document.querySelectorAll('.done-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.topic;
      if (doneSet.has(id)) doneSet.delete(id);
      else doneSet.add(id);
      localStorage.setItem('konspekt-done', JSON.stringify([...doneSet]));
      updateProgress();
    });
  });
  updateProgress();

  // Copy code buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.nextElementSibling.innerText;
      navigator.clipboard.writeText(code).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Nusxalandi ✓';
        setTimeout(() => (btn.textContent = orig), 1500);
      });
    });
  });

  // Active nav on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-item a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(sec => observer.observe(sec));

  // Combinatorics Calculator (BigInt)
  function fact(num) {
    let res = 1n;
    for (let i = 2n; i <= BigInt(num); i++) res *= i;
    return res;
  }
  function comb(n, k) {
    if (k < 0 || k > n) return 0n;
    return fact(n) / (fact(k) * fact(n - k));
  }
  function perm(n, k) {
    if (k < 0 || k > n) return 0n;
    return fact(n) / fact(n - k);
  }

  const calcBtn = document.getElementById('calcComboBtn');
  if (calcBtn) {
    const runCalc = () => {
      const rawN = document.getElementById('calcN').value.trim();
      const rawK = document.getElementById('calcK').value.trim();
      const n = Number(rawN);
      const k = Number(rawK);
      const out = document.getElementById('calcComboOut');
      if (
        rawN === '' || rawK === '' ||
        !Number.isInteger(n) || !Number.isInteger(k) ||
        n < 0 || k < 0 || n > 100 || k > 100
      ) {
        out.innerHTML = 'Iltimos, 0 dan 100 gacha bo\'lgan butun son kiriting.';
        return;
      }
      const pn = n <= 25 ? fact(n).toLocaleString() : 'Juda katta (n>25)';
      const ank = k <= n ? perm(n, k).toLocaleString() : '0 (k > n)';
      const cnk = k <= n ? comb(n, k).toLocaleString() : '0 (k > n)';
      const repA = (BigInt(n) ** BigInt(k)).toLocaleString();
      let repC = '0';
      if (k === 0) repC = '1';
      else if (n > 0) repC = comb(n + k - 1, k).toLocaleString();
      out.innerHTML = `
        <div><strong>P<sub>${n}</sub></strong> = ${pn}</div>
        <div><strong>A<sub>${n}</sub><sup>${k}</sup></strong> = ${ank}</div>
        <div><strong>C<sub>${n}</sub><sup>${k}</sup></strong> = ${cnk}</div>
        <div><strong>Takroriy <span style="text-decoration:overline">A</span><sub>${n}</sub><sup>${k}</sup></strong> = ${repA}</div>
        <div><strong>Takroriy <span style="text-decoration:overline">C</span><sub>${n}</sub><sup>${k}</sup></strong> = ${repC}</div>
      `;
    };
    calcBtn.addEventListener('click', runCalc);
    runCalc();
  }

  // Pascal & Fibonacci Generator
  const pascalBtn = document.getElementById('genPascalBtn');
  if (pascalBtn) {
    const runPascal = () => {
      const rawRows = document.getElementById('pascalRows').value.trim();
      const rows = Number(rawRows);
      const out = document.getElementById('pascalOut');
      if (rawRows === '' || !Number.isInteger(rows) || rows < 1 || rows > 10) {
        out.innerHTML = 'Iltimos, 1 dan 10 gacha bo\'lgan butun son kiriting.';
        return;
      }
      let triangle = [];
      let html = '<div style="text-align:center;font-family:monospace;line-height:1.7;white-space:nowrap;">';
      for (let r = 0; r < rows; r++) {
        triangle[r] = [];
        let line = [];
        for (let c = 0; c <= r; c++) {
          triangle[r][c] = (c === 0 || c === r) ? 1 : triangle[r - 1][c - 1] + triangle[r - 1][c];
          line.push(triangle[r][c]);
        }
        html += `<div><strong>n=${r}:</strong> ${line.join(' &nbsp; ')}</div>`;
      }
      html += '</div>';
      out.innerHTML = html;
    };
    pascalBtn.addEventListener('click', runPascal);
    runPascal();
  }

  // Quiz interactions
  let quizScore = 0;
  let quizAnswered = 0;
  const totalQuiz = document.querySelectorAll('.quiz-item').length;
  const scoreEl = document.getElementById('quizScore');
  const resetQuizBtn = document.getElementById('resetQuizBtn');

  function updateQuizScore() {
    if (scoreEl) {
      scoreEl.textContent = `Natija: ${quizScore} / ${totalQuiz} (javob berildi: ${quizAnswered})`;
    }
  }
  updateQuizScore();

  document.querySelectorAll('.quiz-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const parent = opt.closest('.quiz-options');
      if (parent.dataset.answered) return;
      parent.dataset.answered = 'true';
      quizAnswered++;
      const isCorrect = opt.dataset.correct === 'true';
      if (isCorrect) quizScore++;
      opt.classList.add(isCorrect ? 'correct' : 'wrong');
      if (!isCorrect) {
        const rightOpt = parent.querySelector('[data-correct="true"]');
        if (rightOpt) rightOpt.classList.add('correct');
      }
      parent.querySelectorAll('.quiz-opt').forEach(b => (b.disabled = true));
      updateQuizScore();
    });
  });

  if (resetQuizBtn) {
    resetQuizBtn.addEventListener('click', () => {
      quizScore = 0;
      quizAnswered = 0;
      document.querySelectorAll('.quiz-options').forEach(p => {
        delete p.dataset.answered;
        p.querySelectorAll('.quiz-opt').forEach(b => {
          b.disabled = false;
          b.classList.remove('correct', 'wrong');
        });
      });
      updateQuizScore();
    });
  }
});
