/**
 * MechHQ • Hadiya — Application Engine
 * Pure Vanilla JavaScript • Safe LocalStorage • PWA & Offline Support
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. STORAGE SAFE ENGINE (Zero-Crash Guardrails)
     ========================================================================== */
  const storage = {
    get: function (key, fallback) {
      try {
        const item = localStorage.getItem('mechhq_' + key);
        if (item === null || item === undefined) return fallback;
        return JSON.parse(item);
      } catch (e) {
        console.warn('Storage read fallback for ' + key, e);
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem('mechhq_' + key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.warn('Storage write error for ' + key, e);
        return false;
      }
    }
  };

  // Image Downscaler: Compress images on offscreen canvas to < 25KB
  function downscaleImage(file, maxWidth, quality, callback) {
    if (!file || !file.type.startsWith('image/')) {
      callback(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', quality || 0.6);
          callback(dataUrl);
        } catch (err) {
          console.warn('Canvas export error:', err);
          callback(null);
        }
      };
      img.onerror = function () {
        callback(null);
      };
      img.src = e.target.result;
    };
    reader.onerror = function () {
      callback(null);
    };
    reader.readAsDataURL(file);
  }

  /* ==========================================================================
     2. APP STATE MANAGER
     ========================================================================== */
  const AppState = {
    firstYearGroup: storage.get('firstYearGroup', 'physics'), // 'physics' or 'chemistry'
    unlockedSemesters: storage.get('unlockedSemesters', [1]), // Array of semester numbers [1, 2, ...]
    semesterResults: storage.get('semesterResults', {}), // { 1: { sgpa: 8.5, note: '...', date: '...' } }
    unitChecklist: storage.get('unitChecklist', {}), // { unitId: true/false }
    customLinks: storage.get('customLinks', []), // [ { id, title, url, category, subjectId, date } ]
    attendance: storage.get('attendance', null), // Will initialize from default subjects
    attendanceHistory: [], // For undo
    activeTab: 'tabRoadmap',
    tasks: storage.get('tasks', [
      { id: 't1', title: 'Engg Physics Lab Record - Exp 3', subject: 'Physics', dueDate: '', completed: false },
      { id: 't2', title: 'Maths-I Matrix Tutorial Sheet 2', subject: 'Maths-I', dueDate: '', completed: false }
    ]),
    notes: storage.get('notes', [
      { id: 'n1', title: 'AKTU 1st Year Syllabus Official PDF', url: 'https://aktu.ac.in/', meta: 'Syllabus' },
      { id: 'n2', title: 'Engineering Physics Quantum Notes Drive', url: 'https://aktu.ac.in/', meta: 'Handwritten' }
    ]),
    pomo: {
      mode: 'focus', // 'focus', 'short', 'long'
      duration: 25 * 60,
      remaining: 25 * 60,
      timerId: null,
      isRunning: false,
      sessionsDate: new Date().toISOString().slice(0, 10),
      sessionsCount: storage.get('pomo_sessions_' + new Date().toISOString().slice(0, 10), 0)
    },
    moodHistory: storage.get('moodHistory', [])
  };

  /* ==========================================================================
     3. TOAST NOTIFICATIONS & CONFETTI
     ========================================================================== */
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 2800);
  }

  // Pure Vanilla Canvas Confetti (Champagne Gold & Surgical Teal)
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#F3CFA0', '#FFE8C2', '#2DD4BF', '#5EEAD4', '#D4A76A', '#F8FAFC'];
    const particles = [];
    const count = 70;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width * 0.5 + (Math.random() * 200 - 100),
        y: canvas.height * 0.4,
        vx: (Math.random() - 0.5) * 12,
        vy: Math.random() * -10 - 4,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.35,
        alpha: 1
      });
    }

    let frame = 0;
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (let p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rSpeed;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }

      frame++;
      if (alive && frame < 120) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(render);
  }

  /* ==========================================================================
     4. GENTLE AUDIO SYNTHESIS (Zero Dependency Web Audio Chime)
     ========================================================================== */
  let audioCtx = null;
  function playGentleChime() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      // Warm chord: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz)
      const freqs = [523.25, 659.25, 783.99];
      const now = audioCtx.currentTime;

      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 1.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.3);
      });
    } catch (e) {
      console.log('Audio chime safe catch:', e);
    }
  }

  /* ==========================================================================
     5. NAVIGATION & TAB SWITCHING
     ========================================================================== */
  function initNavigation() {
    const navButtons = document.querySelectorAll('.bottom-nav .nav-item');
    const tabPanels = document.querySelectorAll('.tab-panel');

    navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetTabId = btn.getAttribute('data-tab');
        if (!targetTabId) return;

        navButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        tabPanels.forEach((panel) => {
          if (panel.id === targetTabId) {
            panel.classList.add('active');
          } else {
            panel.classList.remove('active');
          }
        });

        AppState.activeTab = targetTabId;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ==========================================================================
     6. TAB 1: ROADMAP (4-Year Level-Up Hub)
     ========================================================================== */
  function updateHeaderProgress() {
    const unlockedCount = AppState.unlockedSemesters.length;
    const maxSem = Math.max(...AppState.unlockedSemesters);
    const percent = Math.min(100, Math.round((unlockedCount / 8) * 100));

    const progressFill = document.getElementById('overallProgressBar');
    const progressText = document.getElementById('overallProgressText');
    const semBadgeText = document.getElementById('headerSemText');
    const cgpaText = document.getElementById('overallCgpaText');

    if (progressFill) progressFill.style.width = percent + '%';
    if (progressText) progressText.textContent = `${unlockedCount} of 8 Semesters Unlocked (${percent}%)`;
    if (semBadgeText) semBadgeText.textContent = `Sem ${maxSem} • Active`;

    // Calculate overall CGPA from completed semesters
    const results = AppState.semesterResults;
    const semsWithGrades = Object.keys(results);
    if (semsWithGrades.length > 0) {
      let totalSgpa = 0;
      semsWithGrades.forEach((s) => {
        totalSgpa += parseFloat(results[s].sgpa || 0);
      });
      const avgCgpa = (totalSgpa / semsWithGrades.length).toFixed(2);
      if (cgpaText) cgpaText.textContent = `CGPA: ${avgCgpa}`;
    } else {
      if (cgpaText) cgpaText.textContent = `CGPA: --`;
    }
  }

  function initGroupSwitcher() {
    const btnPhys = document.getElementById('btnGroupPhysics');
    const btnChem = document.getElementById('btnGroupChemistry');
    const desc = document.getElementById('groupDesc');

    function setGroup(group) {
      AppState.firstYearGroup = group;
      storage.set('firstYearGroup', group);

      if (group === 'physics') {
        btnPhys.classList.add('active');
        btnChem.classList.remove('active');
        if (desc) {
          desc.textContent =
            'Physics Group active: Studying Engg Physics, Engg Mathematics-I, Basic Electrical, PPS, and Fundamentals of Mechanical Engg.';
        }
      } else {
        btnChem.classList.add('active');
        btnPhys.classList.remove('active');
        if (desc) {
          desc.textContent =
            'Chemistry Group active: Studying Engg Chemistry, Engg Mathematics-I, Basic Electronics, FME, and Soft Skills.';
        }
      }

      renderRoadmap();
      syncAttendanceSubjects();
      renderAttendanceTracker();
      renderSgpaCalculator();
    }

    if (btnPhys && btnChem) {
      btnPhys.addEventListener('click', () => setGroup('physics'));
      btnChem.addEventListener('click', () => setGroup('chemistry'));
    }

    // Set initial
    setGroup(AppState.firstYearGroup);
  }

  function renderRoadmap() {
    const container = document.getElementById('semesterList');
    if (!container || !window.MECH_DATA) return;

    container.innerHTML = '';
    const syllabus = window.MECH_DATA.syllabus;
    const maxUnlocked = Math.max(...AppState.unlockedSemesters);

    for (let semNum = 1; semNum <= 8; semNum++) {
      const semKey = 'sem' + semNum;
      const semData = syllabus[semKey];
      if (!semData) continue;

      const isUnlocked = AppState.unlockedSemesters.includes(semNum);
      const isCurrentActive = semNum === maxUnlocked;

      const card = document.createElement('div');
      card.className = `glass-card sem-card ${isCurrentActive ? 'active-sem' : ''} ${isUnlocked ? '' : 'locked-sem'}`;

      // Card Header
      const headerTop = document.createElement('div');
      headerTop.className = 'sem-header-top';

      const titleRow = document.createElement('div');
      titleRow.className = 'sem-title-row';
      titleRow.innerHTML = `
        <span class="sem-number">${semData.title}</span>
        <span class="sem-year">(${semData.year})</span>
        <span class="badge-tag ${isUnlocked ? 'teal' : 'gold'}">${isUnlocked ? 'Unlocked' : '🔒 Locked'}</span>
      `;
      headerTop.appendChild(titleRow);

      // "Mera Result Aa Gaya!" or Result Badge
      if (isCurrentActive && semNum < 8) {
        const unlockBtn = document.createElement('button');
        unlockBtn.type = 'button';
        unlockBtn.className = 'sem-unlock-btn';
        unlockBtn.innerHTML = `Mera Result Aa Gaya! 🎓`;
        unlockBtn.addEventListener('click', () => openUnlockModal(semNum));
        headerTop.appendChild(unlockBtn);
      } else if (isUnlocked && AppState.semesterResults[semNum]) {
        const resPill = document.createElement('div');
        resPill.className = 'badge-tag gold';
        resPill.textContent = `SGPA: ${AppState.semesterResults[semNum].sgpa} 🌟`;
        headerTop.appendChild(resPill);
      } else if (isCurrentActive && semNum === 8 && AppState.semesterResults[8]) {
        const gradBtn = document.createElement('button');
        gradBtn.type = 'button';
        gradBtn.className = 'sem-unlock-btn';
        gradBtn.innerHTML = `Graduation Letter 📜`;
        gradBtn.addEventListener('click', () => openGraduationModal());
        headerTop.appendChild(gradBtn);
      }

      card.appendChild(headerTop);

      // Card Subtitle / Caption
      const subtitle = document.createElement('p');
      subtitle.className = 'card-caption';
      subtitle.textContent = semData.subtitle || semData.previewText || '';
      card.appendChild(subtitle);

      // Content for Unlocked vs Locked
      if (isUnlocked) {
        // Resolve subjects for Sem 1 based on group
        let subjects = [];
        if (semNum === 1) {
          subjects =
            AppState.firstYearGroup === 'chemistry'
              ? semData.chemistryGroup
              : semData.physicsGroup;
        } else {
          subjects = semData.subjects || [];
        }

        const subjectsContainer = document.createElement('div');
        subjectsContainer.className = 'unlocked-subjects-list';

        subjects.forEach((sub) => {
          const subItem = document.createElement('div');
          subItem.className = 'subject-item';

          const subHeader = document.createElement('div');
          subHeader.className = 'subject-header-row';
          subHeader.innerHTML = `
            <span class="subject-name">${sub.name}</span>
            <span class="subject-code-credits">${sub.code} • ${sub.credits} Credits</span>
          `;
          subItem.appendChild(subHeader);

          // Units Checklist (if available)
          if (sub.units && sub.units.length > 0) {
            const unitList = document.createElement('div');
            unitList.className = 'unit-checklist';

            sub.units.forEach((unit) => {
              const isChecked = !!AppState.unitChecklist[unit.id];
              const label = document.createElement('label');
              label.className = `unit-label ${isChecked ? 'checked' : ''}`;

              const chk = document.createElement('input');
              chk.type = 'checkbox';
              chk.checked = isChecked;
              chk.addEventListener('change', () => {
                AppState.unitChecklist[unit.id] = chk.checked;
                storage.set('unitChecklist', AppState.unitChecklist);
                if (chk.checked) {
                  label.classList.add('checked');
                } else {
                  label.classList.remove('checked');
                }
              });

              label.appendChild(chk);
              const textSpan = document.createElement('span');
              textSpan.textContent = unit.name;
              label.appendChild(textSpan);
              unitList.appendChild(label);
            });
            subItem.appendChild(unitList);
          }

          // Quick Links Section with "+ Apna PDF / Drive Link Add Karo"
          const linksSec = document.createElement('div');
          linksSec.className = 'links-section';

          const linksHeader = document.createElement('div');
          linksHeader.className = 'links-header-row';
          linksHeader.innerHTML = `
            <span class="links-title">Notes & PYQs</span>
          `;

          const addLinkBtn = document.createElement('button');
          addLinkBtn.type = 'button';
          addLinkBtn.className = 'btn-action-small';
          addLinkBtn.textContent = '+ Apna Link Add Karo';
          addLinkBtn.addEventListener('click', () => openAddLinkModal(sub.id));
          linksHeader.appendChild(addLinkBtn);
          linksSec.appendChild(linksHeader);

          const linksTagsWrap = document.createElement('div');
          linksTagsWrap.className = 'links-tags-wrap';

          // Default links
          if (sub.defaultLinks) {
            sub.defaultLinks.forEach((dl) => {
              const a = document.createElement('a');
              a.className = 'link-pill';
              a.href = dl.url;
              a.target = '_blank';
              a.rel = 'noopener noreferrer';
              a.innerHTML = `📎 ${dl.title}`;
              linksTagsWrap.appendChild(a);
            });
          }

          // Custom links saved for this subject
          const customSubLinks = AppState.customLinks.filter((cl) => cl.subjectId === sub.id);
          customSubLinks.forEach((cl) => {
            const a = document.createElement('a');
            a.className = 'link-pill';
            a.href = cl.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.innerHTML = `⭐ ${cl.title}`;
            linksTagsWrap.appendChild(a);
          });

          linksSec.appendChild(linksTagsWrap);
          subItem.appendChild(linksSec);
          subjectsContainer.appendChild(subItem);
        });

        card.appendChild(subjectsContainer);
      } else {
        // Locked Preview Card
        const previewWrap = document.createElement('div');
        previewWrap.className = 'locked-preview-wrap';
        previewWrap.innerHTML = `
          <div class="locked-preview-text">
            Upcoming subjects in this semester:
          </div>
        `;

        const grid = document.createElement('div');
        grid.className = 'locked-subjects-grid';

        if (semData.subjects) {
          semData.subjects.forEach((s) => {
            const box = document.createElement('div');
            box.className = 'locked-sub-box';
            box.innerHTML = `
              <div class="locked-sub-title">⚙️ ${s.name}</div>
              <div class="locked-sub-desc">${s.preview || ''}</div>
            `;
            grid.appendChild(box);
          });
        }

        previewWrap.appendChild(grid);
        card.appendChild(previewWrap);
      }

      container.appendChild(card);
    }

    updateHeaderProgress();
  }

  /* ==========================================================================
     7. SEMESTER RESULT UNLOCK FLOW
     ========================================================================== */
  let unlockingSemesterNum = 1;
  let compressedImageData = null;

  function openUnlockModal(semNum) {
    unlockingSemesterNum = semNum;
    const modal = document.getElementById('unlockModal');
    const badge = document.getElementById('unlockModalSemBadge');
    const inputSgpa = document.getElementById('inputSgpa');
    const inputNote = document.getElementById('inputSemNote');
    const imgPreview = document.getElementById('imagePreviewWrap');

    if (badge) badge.textContent = `Semester ${semNum} Result`;
    if (inputSgpa) inputSgpa.value = '';
    if (inputNote) inputNote.value = '';
    if (imgPreview) imgPreview.style.display = 'none';
    compressedImageData = null;

    if (modal) modal.classList.add('open');
  }

  function closeUnlockModal() {
    const modal = document.getElementById('unlockModal');
    if (modal) modal.classList.remove('open');
  }

  function initUnlockModal() {
    const btnClose = document.getElementById('btnCloseUnlockModal');
    const btnCancel = document.getElementById('btnCancelUnlock');
    const form = document.getElementById('formUnlockSem');
    const fileInput = document.getElementById('inputMarksheetImage');
    const imgPreviewWrap = document.getElementById('imagePreviewWrap');
    const imgPreviewEl = document.getElementById('imagePreviewEl');

    if (btnClose) btnClose.addEventListener('click', closeUnlockModal);
    if (btnCancel) btnCancel.addEventListener('click', closeUnlockModal);

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          downscaleImage(file, 320, 0.6, (dataUrl) => {
            if (dataUrl) {
              compressedImageData = dataUrl;
              if (imgPreviewEl) imgPreviewEl.src = dataUrl;
              if (imgPreviewWrap) imgPreviewWrap.style.display = 'block';
            } else {
              compressedImageData = null;
              if (imgPreviewWrap) imgPreviewWrap.style.display = 'none';
            }
          });
        }
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const sgpaInput = document.getElementById('inputSgpa');
        const noteInput = document.getElementById('inputSemNote');

        const sgpaVal = parseFloat(sgpaInput.value);
        if (isNaN(sgpaVal) || sgpaVal < 0 || sgpaVal > 10) {
          alert('Please enter a valid SGPA between 0.00 and 10.00');
          return;
        }

        // Save semester result
        AppState.semesterResults[unlockingSemesterNum] = {
          sgpa: sgpaVal.toFixed(2),
          note: noteInput.value.trim(),
          image: compressedImageData, // < 25KB or null
          date: new Date().toLocaleDateString()
        };
        storage.set('semesterResults', AppState.semesterResults);

        // Unlock next semester if applicable
        const nextSem = unlockingSemesterNum + 1;
        if (nextSem <= 8 && !AppState.unlockedSemesters.includes(nextSem)) {
          AppState.unlockedSemesters.push(nextSem);
          storage.set('unlockedSemesters', AppState.unlockedSemesters);
        }

        closeUnlockModal();
        launchConfetti();
        playGentleChime();
        showToast(`Ek aur semester phod diya! Proud of you, future Mechanical Engineer ✨`);

        renderRoadmap();
        renderCgpaBars();

        // If unlocked Sem 8 and finished
        if (unlockingSemesterNum === 8) {
          setTimeout(() => {
            openGraduationModal();
          }, 1200);
        }
      });
    }
  }

  /* Custom Link Modal */
  let activeLinkSubjectId = null;
  function openAddLinkModal(subjectId) {
    activeLinkSubjectId = subjectId;
    const modal = document.getElementById('addLinkModal');
    const inputTitle = document.getElementById('linkTitleInput');
    const inputUrl = document.getElementById('linkUrlInput');
    if (inputTitle) inputTitle.value = '';
    if (inputUrl) inputUrl.value = '';
    if (modal) modal.classList.add('open');
  }

  function closeAddLinkModal() {
    const modal = document.getElementById('addLinkModal');
    if (modal) modal.classList.remove('open');
  }

  function initAddLinkModal() {
    const btnClose = document.getElementById('btnCloseAddLinkModal');
    const btnCancel = document.getElementById('btnCancelAddLink');
    const form = document.getElementById('formAddCustomLink');

    if (btnClose) btnClose.addEventListener('click', closeAddLinkModal);
    if (btnCancel) btnCancel.addEventListener('click', closeAddLinkModal);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const titleInput = document.getElementById('linkTitleInput');
        const urlInput = document.getElementById('linkUrlInput');
        const catSelect = document.getElementById('linkCategorySelect');

        const newLink = {
          id: 'link_' + Date.now(),
          title: titleInput.value.trim(),
          url: urlInput.value.trim(),
          category: catSelect ? catSelect.value : 'notes',
          subjectId: activeLinkSubjectId,
          date: new Date().toLocaleDateString()
        };

        AppState.customLinks.push(newLink);
        storage.set('customLinks', AppState.customLinks);

        closeAddLinkModal();
        showToast('Resource link saved successfully! 📎');
        renderRoadmap();
      });
    }
  }

  /* Graduation Letter Modal */
  function openGraduationModal() {
    const modal = document.getElementById('graduationModal');
    if (modal) modal.classList.add('open');
  }
  function closeGraduationModal() {
    const modal = document.getElementById('graduationModal');
    if (modal) modal.classList.remove('open');
  }
  function initGraduationModal() {
    const btnClose = document.getElementById('btnCloseGradModal');
    const btnDismiss = document.getElementById('btnDismissGradModal');
    if (btnClose) btnClose.addEventListener('click', closeGraduationModal);
    if (btnDismiss) btnDismiss.addEventListener('click', closeGraduationModal);
  }

  /* ==========================================================================
     8. TAB 2: TRACKER (75% Attendance Guardian + SGPA/CGPA Hub)
     ========================================================================== */
  function syncAttendanceSubjects() {
    // If attendance not initialized or group changed, ensure subjects match active group
    if (!AppState.attendance) {
      AppState.attendance = [];
    }

    const syllabus = window.MECH_DATA.syllabus;
    const activeSubjects =
      AppState.firstYearGroup === 'chemistry'
        ? syllabus.sem1.chemistryGroup
        : syllabus.sem1.physicsGroup;

    // Check if defaults exist, if not pre-load
    activeSubjects.forEach((sub) => {
      const exists = AppState.attendance.find((a) => a.id === sub.id || a.name === sub.name);
      if (!exists) {
        AppState.attendance.push({
          id: sub.id,
          name: sub.name,
          present: 0,
          total: 0,
          isCustom: false
        });
      }
    });

    storage.set('attendance', AppState.attendance);
  }

  function calculateAttendanceStatus(present, total) {
    if (total === 0) {
      return {
        percent: 0,
        statusClass: 'safe',
        statusLabel: 'No Classes Yet',
        advice: 'Nayi shuruat — pehli class attend karo!'
      };
    }
    const percent = (present / total) * 100;
    const rounded = Math.round(percent * 10) / 10;

    if (percent >= 75) {
      // Safe zone: how many classes can be missed?
      const safeBunk = Math.floor((present - 0.75 * total) / 0.75);
      return {
        percent: rounded,
        statusClass: 'safe',
        statusLabel: 'Safe Zone (≥75%)',
        advice:
          safeBunk > 0
            ? `Safe zone! Tum ${safeBunk} class(es) aur miss kar sakti ho.`
            : `Edge pe ho! Abhi aur miss mat karna.`
      };
    } else if (percent >= 70) {
      // Warning zone: how many consecutive classes to reach 75%?
      const needed = Math.ceil((0.75 * total - present) / 0.25);
      return {
        percent: rounded,
        statusClass: 'warning',
        statusLabel: 'Borderline (70–74%)',
        advice: `75% ke liye lagatar ${needed} class(es) attend karni hongi!`
      };
    } else {
      // Danger zone
      const needed = Math.ceil((0.75 * total - present) / 0.25);
      return {
        percent: rounded,
        statusClass: 'danger',
        statusLabel: 'Low Attendance (<70%)',
        advice: `75% ke liye lagatar ${needed} class(es) attend karni hongi!`
      };
    }
  }

  function renderAttendanceTracker() {
    const listContainer = document.getElementById('attendanceList');
    if (!listContainer || !AppState.attendance) return;

    listContainer.innerHTML = '';

    let grandPresent = 0;
    let grandTotal = 0;

    AppState.attendance.forEach((item, index) => {
      grandPresent += item.present;
      grandTotal += item.total;

      const stat = calculateAttendanceStatus(item.present, item.total);

      const card = document.createElement('div');
      card.className = 'att-card';

      // Card Top: Name & % Pill
      const cardTop = document.createElement('div');
      cardTop.className = 'att-card-top';
      cardTop.innerHTML = `
        <span class="att-subject-name">${item.name}</span>
        <span class="att-percentage-pill ${stat.statusClass}">${stat.percent}%</span>
      `;
      card.appendChild(cardTop);

      // Progress Bar
      const progBar = document.createElement('div');
      progBar.className = 'att-progress-bar';
      progBar.innerHTML = `
        <div class="att-progress-fill ${stat.statusClass}" style="width: ${Math.min(100, stat.percent)}%"></div>
      `;
      card.appendChild(progBar);

      // Advice text
      const adviceEl = document.createElement('div');
      adviceEl.className = `att-advice-text ${stat.statusClass}`;
      adviceEl.textContent = stat.advice;
      card.appendChild(adviceEl);

      // Controls: Counts & Action Buttons
      const controlsRow = document.createElement('div');
      controlsRow.className = 'att-card-controls';

      const countsText = document.createElement('span');
      countsText.className = 'att-counts-text';
      countsText.textContent = `${item.present} / ${item.total} Attended`;
      controlsRow.appendChild(countsText);

      const btnGroup = document.createElement('div');
      btnGroup.className = 'att-btn-group';

      // + Present Button
      const btnPresent = document.createElement('button');
      btnPresent.type = 'button';
      btnPresent.className = 'btn-att present';
      btnPresent.textContent = '+ Present';
      btnPresent.addEventListener('click', () => {
        AppState.attendanceHistory.push({ index, oldPresent: item.present, oldTotal: item.total });
        item.present += 1;
        item.total += 1;
        storage.set('attendance', AppState.attendance);
        renderAttendanceTracker();
      });
      btnGroup.appendChild(btnPresent);

      // + Absent Button
      const btnAbsent = document.createElement('button');
      btnAbsent.type = 'button';
      btnAbsent.className = 'btn-att absent';
      btnAbsent.textContent = '+ Absent';
      btnAbsent.addEventListener('click', () => {
        AppState.attendanceHistory.push({ index, oldPresent: item.present, oldTotal: item.total });
        item.total += 1;
        storage.set('attendance', AppState.attendance);
        renderAttendanceTracker();
      });
      btnGroup.appendChild(btnAbsent);

      // Undo Button
      const btnUndo = document.createElement('button');
      btnUndo.type = 'button';
      btnUndo.className = 'btn-att-icon';
      btnUndo.title = 'Undo Last Change';
      btnUndo.textContent = '↺';
      btnUndo.addEventListener('click', () => {
        const last = AppState.attendanceHistory.find((h) => h.index === index);
        if (last) {
          item.present = last.oldPresent;
          item.total = last.oldTotal;
          AppState.attendanceHistory = AppState.attendanceHistory.filter((h) => h !== last);
          storage.set('attendance', AppState.attendance);
          renderAttendanceTracker();
        } else if (item.total > 0) {
          // Fallback step back
          if (item.present > 0) item.present -= 1;
          item.total -= 1;
          storage.set('attendance', AppState.attendance);
          renderAttendanceTracker();
        }
      });
      btnGroup.appendChild(btnUndo);

      // Delete if custom
      if (item.isCustom) {
        const btnDel = document.createElement('button');
        btnDel.type = 'button';
        btnDel.className = 'btn-att-icon';
        btnDel.title = 'Delete Subject';
        btnDel.textContent = '🗑️';
        btnDel.addEventListener('click', () => {
          if (confirm(`Delete ${item.name}?`)) {
            AppState.attendance.splice(index, 1);
            storage.set('attendance', AppState.attendance);
            renderAttendanceTracker();
          }
        });
        btnGroup.appendChild(btnDel);
      }

      controlsRow.appendChild(btnGroup);
      card.appendChild(controlsRow);
      listContainer.appendChild(card);
    });

    // Update Overall Stats
    const totalAvgEl = document.getElementById('overallAttPercent');
    const totalClassesEl = document.getElementById('totalAttClasses');
    const totalStatusEl = document.getElementById('overallAttStatus');

    if (grandTotal === 0) {
      if (totalAvgEl) totalAvgEl.textContent = '0%';
      if (totalClassesEl) totalClassesEl.textContent = '0 / 0';
      if (totalStatusEl) {
        totalStatusEl.textContent = 'No Data';
        totalStatusEl.className = 'stat-pill-live';
      }
    } else {
      const grandPercent = Math.round((grandPresent / grandTotal) * 1000) / 10;
      if (totalAvgEl) totalAvgEl.textContent = grandPercent + '%';
      if (totalClassesEl) totalClassesEl.textContent = `${grandPresent} / ${grandTotal}`;
      if (totalStatusEl) {
        if (grandPercent >= 75) {
          totalStatusEl.textContent = 'Safe Zone';
          totalStatusEl.className = 'stat-pill-live';
          totalStatusEl.style.color = '#2DD4BF';
        } else if (grandPercent >= 70) {
          totalStatusEl.textContent = 'Borderline';
          totalStatusEl.className = 'stat-pill-live';
          totalStatusEl.style.color = '#F3CFA0';
        } else {
          totalStatusEl.textContent = 'Critical Alert';
          totalStatusEl.className = 'stat-pill-live';
          totalStatusEl.style.color = '#F43F5E';
        }
      }
    }
  }

  function initAddSubjectModal() {
    const modal = document.getElementById('addSubjectModal');
    const btnOpen = document.getElementById('btnAddSubject');
    const btnClose = document.getElementById('btnCloseAddSubjectModal');
    const btnCancel = document.getElementById('btnCancelAddSubject');
    const form = document.getElementById('formAddSubject');

    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        document.getElementById('newSubjectName').value = '';
        document.getElementById('newSubjectPresent').value = '0';
        document.getElementById('newSubjectTotal').value = '0';
        if (modal) modal.classList.add('open');
      });
    }

    if (btnClose) btnClose.addEventListener('click', () => modal.classList.remove('open'));
    if (btnCancel) btnCancel.addEventListener('click', () => modal.classList.remove('open'));

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('newSubjectName').value.trim();
        const present = parseInt(document.getElementById('newSubjectPresent').value, 10) || 0;
        const total = parseInt(document.getElementById('newSubjectTotal').value, 10) || 0;

        if (!name) return;

        AppState.attendance.push({
          id: 'custom_' + Date.now(),
          name,
          present: Math.min(present, total),
          total,
          isCustom: true
        });

        storage.set('attendance', AppState.attendance);
        modal.classList.remove('open');
        showToast(`Subject "${name}" added! 📊`);
        renderAttendanceTracker();
      });
    }
  }

  /* AKTU SGPA Calculator & CGPA Progression */
  const GRADE_POINTS = {
    'O': 10,
    'A+': 10,
    'A': 9,
    'B+': 8,
    'B': 7,
    'C': 6,
    'D': 5,
    'F': 0
  };

  function renderSgpaCalculator() {
    const table = document.getElementById('sgpaSubjectsTable');
    if (!table || !window.MECH_DATA) return;

    table.innerHTML = '';
    const syllabus = window.MECH_DATA.syllabus;
    const activeSubjects =
      AppState.firstYearGroup === 'chemistry'
        ? syllabus.sem1.chemistryGroup
        : syllabus.sem1.physicsGroup;

    activeSubjects.forEach((sub, idx) => {
      const row = document.createElement('div');
      row.className = 'sgpa-row';

      const label = document.createElement('span');
      label.className = 'sgpa-sub-label';
      label.textContent = sub.name;
      row.appendChild(label);

      const credits = document.createElement('span');
      credits.className = 'sgpa-sub-credits';
      credits.textContent = `${sub.credits} Credits`;
      row.appendChild(credits);

      const select = document.createElement('select');
      select.className = 'dark-select sgpa-grade-select';
      select.setAttribute('data-credits', sub.credits);

      ['A+', 'A', 'B+', 'B', 'C', 'D', 'F'].forEach((g) => {
        const opt = document.createElement('option');
        opt.value = g;
        opt.textContent = `${g} (${GRADE_POINTS[g]} pts)`;
        if (g === 'A') opt.selected = true; // default reasonable grade
        select.appendChild(opt);
      });

      select.addEventListener('change', calculateLiveSgpa);
      row.appendChild(select);
      table.appendChild(row);
    });

    calculateLiveSgpa();
    renderCgpaBars();
  }

  function calculateLiveSgpa() {
    const selects = document.querySelectorAll('.sgpa-grade-select');
    let totalCredits = 0;
    let earnedPoints = 0;

    selects.forEach((sel) => {
      const credits = parseFloat(sel.getAttribute('data-credits') || 0);
      const grade = sel.value;
      const pts = GRADE_POINTS[grade] !== undefined ? GRADE_POINTS[grade] : 0;
      totalCredits += credits;
      earnedPoints += credits * pts;
    });

    const liveScore = totalCredits > 0 ? (earnedPoints / totalCredits).toFixed(2) : '0.00';
    const scoreEl = document.getElementById('liveSgpaScore');
    if (scoreEl) scoreEl.textContent = liveScore;
  }

  function renderCgpaBars() {
    const container = document.getElementById('cgpaBarsContainer');
    if (!container) return;

    container.innerHTML = '';
    const results = AppState.semesterResults;

    for (let sem = 1; sem <= 8; sem++) {
      const col = document.createElement('div');
      col.className = 'cgpa-bar-col';

      const res = results[sem];
      const isUnlocked = AppState.unlockedSemesters.includes(sem);

      const scoreText = document.createElement('div');
      scoreText.className = 'cgpa-bar-score';

      const fill = document.createElement('div');
      fill.className = `cgpa-bar-fill ${isUnlocked && res ? '' : 'locked'}`;

      if (res && res.sgpa) {
        const val = parseFloat(res.sgpa);
        scoreText.textContent = val.toFixed(1);
        fill.style.height = `${Math.min(100, Math.max(8, (val / 10) * 100))}%`;
      } else {
        scoreText.textContent = isUnlocked ? 'Curr' : '🔒';
        fill.style.height = isUnlocked ? '14%' : '6%';
      }

      const name = document.createElement('div');
      name.className = 'cgpa-bar-sem-name';
      name.textContent = `S${sem}`;

      col.appendChild(scoreText);
      col.appendChild(fill);
      col.appendChild(name);
      container.appendChild(col);
    }
  }

  /* ==========================================================================
     9. TAB 3: TOOLKIT (Unit Converter, Formulas, Notes Vault)
     ========================================================================== */
  let activeConverterCategory = 'pressure';

  function initUnitConverter() {
    const catChips = document.querySelectorAll('#converterCategoryChips .chip');
    const inputVal = document.getElementById('convInputVal');
    const fromSelect = document.getElementById('convFromUnit');
    const toSelect = document.getElementById('convToUnit');
    const btnSwap = document.getElementById('btnSwapUnits');

    catChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        catChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        activeConverterCategory = chip.getAttribute('data-cat');
        populateConverterUnits();
        runConversion();
      });
    });

    if (inputVal) inputVal.addEventListener('input', runConversion);
    if (fromSelect) fromSelect.addEventListener('change', runConversion);
    if (toSelect) toSelect.addEventListener('change', runConversion);

    if (btnSwap) {
      btnSwap.addEventListener('click', () => {
        const fromVal = fromSelect.value;
        const toVal = toSelect.value;
        fromSelect.value = toVal;
        toSelect.value = fromVal;
        runConversion();
      });
    }

    populateConverterUnits();
    runConversion();
  }

  function populateConverterUnits() {
    const convData = window.MECH_DATA.conversions[activeConverterCategory];
    const fromSelect = document.getElementById('convFromUnit');
    const toSelect = document.getElementById('convToUnit');
    if (!convData || !fromSelect || !toSelect) return;

    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';

    let unitList = [];
    if (convData.isTemperature) {
      unitList = convData.units; // ['°C', 'K', '°F']
    } else {
      unitList = Object.keys(convData.units);
    }

    unitList.forEach((u, i) => {
      const optFrom = document.createElement('option');
      optFrom.value = u;
      optFrom.textContent = u;
      if (i === 0) optFrom.selected = true;
      fromSelect.appendChild(optFrom);

      const optTo = document.createElement('option');
      optTo.value = u;
      optTo.textContent = u;
      if (i === 1 || (unitList.length === 1 && i === 0)) optTo.selected = true;
      toSelect.appendChild(optTo);
    });
  }

  function runConversion() {
    const inputValEl = document.getElementById('convInputVal');
    const fromSelect = document.getElementById('convFromUnit');
    const toSelect = document.getElementById('convToUnit');
    const outputValEl = document.getElementById('convOutputVal');
    const formulaHintEl = document.getElementById('convFormulaHint');

    if (!inputValEl || !fromSelect || !toSelect || !outputValEl) return;

    const val = parseFloat(inputValEl.value);
    if (isNaN(val)) {
      outputValEl.value = '0';
      if (formulaHintEl) formulaHintEl.textContent = '';
      return;
    }

    const from = fromSelect.value;
    const to = toSelect.value;
    const cat = window.MECH_DATA.conversions[activeConverterCategory];
    let result = 0;

    if (cat.isTemperature) {
      // Temperature conversion
      // 1. Convert to Kelvin
      let k = 0;
      if (from === '°C') k = val + 273.15;
      else if (from === 'K') k = val;
      else if (from === '°F') k = ((val - 32) * 5) / 9 + 273.15;

      // 2. Convert from Kelvin to target
      if (to === '°C') result = k - 273.15;
      else if (to === 'K') result = k;
      else if (to === '°F') result = ((k - 273.15) * 9) / 5 + 32;

      outputValEl.value = Number(result.toFixed(4)).toString();
      if (formulaHintEl) {
        formulaHintEl.textContent = `Converted ${val} ${from} = ${outputValEl.value} ${to}`;
      }
    } else {
      // Linear conversion using base unit
      const factorFrom = cat.units[from] || 1;
      const factorTo = cat.units[to] || 1;

      // val * factorFrom gives value in base units
      const inBase = val * factorFrom;
      result = inBase / factorTo;

      // Format clean precision
      const cleanResult =
        Math.abs(result) < 0.0001 || Math.abs(result) > 1000000
          ? result.toExponential(4)
          : Number(result.toPrecision(6)).toString();

      outputValEl.value = cleanResult;
      if (formulaHintEl) {
        formulaHintEl.textContent = `1 ${from} = ${(factorFrom / factorTo).toPrecision(5)} ${to}`;
      }
    }
  }

  /* Searchable Formula Quick-Sheet */
  let activeFormulaFilter = 'all';

  function initFormulaSheet() {
    const searchInput = document.getElementById('formulaSearchInput');
    const filterChips = document.querySelectorAll('#formulaCategoryChips .chip');

    filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        filterChips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        activeFormulaFilter = chip.getAttribute('data-filter');
        renderFormulas();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', renderFormulas);
    }

    renderFormulas();
  }

  function renderFormulas() {
    const grid = document.getElementById('formulaGrid');
    const searchInput = document.getElementById('formulaSearchInput');
    if (!grid || !window.MECH_DATA) return;

    grid.innerHTML = '';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const formulas = window.MECH_DATA.formulas;

    const filtered = formulas.filter((f) => {
      const matchCat = activeFormulaFilter === 'all' || f.category === activeFormulaFilter;
      const matchSearch =
        !query ||
        f.name.toLowerCase().includes(query) ||
        f.formula.toLowerCase().includes(query) ||
        f.description.toLowerCase().includes(query) ||
        f.categoryLabel.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card-caption" style="text-align:center; padding:20px;">No formulas found matching your search.</div>`;
      return;
    }

    filtered.forEach((f) => {
      const item = document.createElement('div');
      item.className = 'formula-card-item';
      item.innerHTML = `
        <div class="formula-item-top">
          <span class="formula-name">${f.name}</span>
          <span class="formula-category-tag">${f.categoryLabel}</span>
        </div>
        <div class="formula-equation-box">${f.formula}</div>
        <div class="formula-desc">${f.description}</div>
        <div class="formula-variables"><strong>Parameters:</strong> ${f.variables} • <em>SI: ${f.siUnits}</em></div>
      `;
      grid.appendChild(item);
    });
  }

  /* Quick Study Notes & PYQ Vault */
  function initNotesVault() {
    const btnAdd = document.getElementById('btnAddNote');
    if (btnAdd) {
      btnAdd.addEventListener('click', () => {
        const title = prompt('Enter note/PYQ title:');
        if (!title) return;
        const url = prompt('Enter URL or Google Drive link (leave empty if text note):', 'https://');
        const meta = prompt('Enter tag (e.g. PYQ, Notes, Formula):', 'Notes');

        AppState.notes.push({
          id: 'note_' + Date.now(),
          title: title.trim(),
          url: url && url.startsWith('http') ? url.trim() : '#',
          meta: meta ? meta.trim() : 'Resource'
        });

        storage.set('notes', AppState.notes);
        showToast('Study note added to vault! 📚');
        renderNotesVault();
      });
    }

    renderNotesVault();
  }

  function renderNotesVault() {
    const list = document.getElementById('notesVaultList');
    if (!list) return;

    list.innerHTML = '';
    AppState.notes.forEach((n, idx) => {
      const item = document.createElement('div');
      item.className = 'note-item';

      const left = document.createElement('div');
      left.className = 'note-title-wrap';

      const link = document.createElement('a');
      link.className = 'note-title';
      link.href = n.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `📎 ${n.title}`;
      left.appendChild(link);

      const meta = document.createElement('span');
      meta.className = 'note-meta';
      meta.textContent = `Tag: ${n.meta || 'Study'}`;
      left.appendChild(meta);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'note-del-btn';
      delBtn.title = 'Delete Note';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', () => {
        AppState.notes.splice(idx, 1);
        storage.set('notes', AppState.notes);
        renderNotesVault();
      });

      item.appendChild(left);
      item.appendChild(delBtn);
      list.appendChild(item);
    });
  }

  /* ==========================================================================
     10. TAB 4: FOCUS (Pomodoro Timer, Tasks, Mood Booster)
     ========================================================================== */
  function initPomodoro() {
    const modeBtns = document.querySelectorAll('.pomo-mode-btn');
    const btnStart = document.getElementById('btnTimerStart');
    const btnReset = document.getElementById('btnTimerReset');
    const timeDisplay = document.getElementById('timerTime');
    const statusLabel = document.getElementById('timerStatusLabel');
    const circle = document.getElementById('timerRingCircle');
    const sessionCountEl = document.getElementById('pomoSessionsCount');

    if (sessionCountEl) {
      sessionCountEl.textContent = AppState.pomo.sessionsCount;
    }

    const totalCircumference = 2 * Math.PI * 96; // 603.18
    if (circle) {
      circle.style.strokeDasharray = totalCircumference;
      circle.style.strokeDashoffset = 0;
    }

    function updateRing() {
      if (!circle) return;
      const progress = AppState.pomo.remaining / AppState.pomo.duration;
      const offset = totalCircumference * (1 - progress);
      circle.style.strokeDashoffset = offset;
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    }

    function renderTime() {
      if (timeDisplay) timeDisplay.textContent = formatTime(AppState.pomo.remaining);
      updateRing();
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        clearInterval(AppState.pomo.timerId);
        AppState.pomo.isRunning = false;
        if (btnStart) btnStart.textContent = 'Start Session';

        modeBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const mins = parseInt(btn.getAttribute('data-minutes'), 10);
        const mode = btn.getAttribute('data-mode');

        AppState.pomo.mode = mode;
        AppState.pomo.duration = mins * 60;
        AppState.pomo.remaining = mins * 60;

        if (statusLabel) {
          statusLabel.textContent =
            mode === 'focus' ? 'Study Focus' : mode === 'short' ? 'Short Break' : 'Long Break';
        }

        renderTime();
      });
    });

    if (btnStart) {
      btnStart.addEventListener('click', () => {
        if (!AppState.pomo.isRunning) {
          // Start
          AppState.pomo.isRunning = true;
          btnStart.textContent = 'Pause';
          AppState.pomo.timerId = setInterval(() => {
            if (AppState.pomo.remaining > 0) {
              AppState.pomo.remaining--;
              renderTime();
            } else {
              // Timer completed
              clearInterval(AppState.pomo.timerId);
              AppState.pomo.isRunning = false;
              btnStart.textContent = 'Start Session';
              playGentleChime();

              if (AppState.pomo.mode === 'focus') {
                AppState.pomo.sessionsCount++;
                const key = 'pomo_sessions_' + AppState.pomo.sessionsDate;
                storage.set(key, AppState.pomo.sessionsCount);
                if (sessionCountEl) sessionCountEl.textContent = AppState.pomo.sessionsCount;
                showToast('Focus session complete! Proud of you ✨');
              } else {
                showToast('Break finished! Ready to rock again? 🚀');
              }
            }
          }, 1000);
        } else {
          // Pause
          AppState.pomo.isRunning = false;
          clearInterval(AppState.pomo.timerId);
          btnStart.textContent = 'Resume';
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        clearInterval(AppState.pomo.timerId);
        AppState.pomo.isRunning = false;
        AppState.pomo.remaining = AppState.pomo.duration;
        if (btnStart) btnStart.textContent = 'Start Session';
        renderTime();
      });
    }

    renderTime();
  }

  /* Assignments & Practical Checklist */
  function initTaskChecklist() {
    const form = document.getElementById('formAddTask');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const titleInput = document.getElementById('taskTitleInput');
        const subjectInput = document.getElementById('taskSubjectInput');
        const dueInput = document.getElementById('taskDueDateInput');

        if (!titleInput.value.trim()) return;

        const newTask = {
          id: 't_' + Date.now(),
          title: titleInput.value.trim(),
          subject: subjectInput.value.trim(),
          dueDate: dueInput.value,
          completed: false
        };

        AppState.tasks.unshift(newTask);
        storage.set('tasks', AppState.tasks);

        titleInput.value = '';
        subjectInput.value = '';
        dueInput.value = '';

        showToast('Task added to checklist! ✅');
        renderTasks();
      });
    }

    renderTasks();
  }

  function renderTasks() {
    const list = document.getElementById('tasksList');
    if (!list) return;

    list.innerHTML = '';
    AppState.tasks.forEach((task, idx) => {
      const item = document.createElement('div');
      item.className = `task-item ${task.completed ? 'completed' : ''}`;

      const left = document.createElement('div');
      left.className = 'task-item-left';

      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.className = 'task-checkbox';
      chk.checked = task.completed;
      chk.addEventListener('change', () => {
        task.completed = chk.checked;
        storage.set('tasks', AppState.tasks);
        if (chk.checked) item.classList.add('completed');
        else item.classList.remove('completed');
      });

      const textWrap = document.createElement('div');
      textWrap.className = 'task-text-wrap';

      const title = document.createElement('span');
      title.className = 'task-title';
      title.textContent = task.title;
      textWrap.appendChild(title);

      if (task.subject || task.dueDate) {
        const subRow = document.createElement('div');
        subRow.className = 'task-tags-sub';
        if (task.subject) subRow.innerHTML += `<span>📚 ${task.subject}</span>`;
        if (task.dueDate) subRow.innerHTML += `<span>📅 Due: ${task.dueDate}</span>`;
        textWrap.appendChild(subRow);
      }

      left.appendChild(chk);
      left.appendChild(textWrap);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'task-del-btn';
      delBtn.title = 'Delete Task';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', () => {
        AppState.tasks.splice(idx, 1);
        storage.set('tasks', AppState.tasks);
        renderTasks();
      });

      item.appendChild(left);
      item.appendChild(delBtn);
      list.appendChild(item);
    });
  }

  /* Mood Booster Component */
  function initMoodBooster() {
    const btn = document.getElementById('btnMoodBoost');
    const quoteEl = document.getElementById('moodQuoteText');
    if (!btn || !quoteEl || !window.MECH_DATA) return;

    const quotes = window.MECH_DATA.moodBoosters;

    btn.addEventListener('click', () => {
      // Pick a non-repeating index
      let availableIndices = [];
      for (let i = 0; i < quotes.length; i++) {
        if (!AppState.moodHistory.includes(i)) {
          availableIndices.push(i);
        }
      }
      if (availableIndices.length === 0) {
        AppState.moodHistory = [];
        availableIndices = quotes.map((_, i) => i);
      }

      const pickedIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
      AppState.moodHistory.push(pickedIdx);
      if (AppState.moodHistory.length > 5) AppState.moodHistory.shift();
      storage.set('moodHistory', AppState.moodHistory);

      quoteEl.style.opacity = '0';
      setTimeout(() => {
        quoteEl.textContent = `"${quotes[pickedIdx]}"`;
        quoteEl.style.opacity = '1';
      }, 150);
    });
  }

  /* ==========================================================================
     11. SERVICE WORKER REGISTRATION
     ========================================================================== */
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker
          .register('./sw.js')
          .then((reg) => {
            console.log('MechHQ Service Worker active:', reg.scope);
          })
          .catch((err) => {
            console.log('SW registration note:', err);
          });
      });
    }
  }

  /* ==========================================================================
     12. APP BOOTSTRAPPER
     ========================================================================== */
  function initApp() {
    initNavigation();
    initGroupSwitcher();
    initUnlockModal();
    initAddLinkModal();
    initAddSubjectModal();
    initGraduationModal();

    syncAttendanceSubjects();
    renderAttendanceTracker();
    renderSgpaCalculator();

    initUnitConverter();
    initFormulaSheet();
    initNotesVault();

    initPomodoro();
    initTaskChecklist();
    initMoodBooster();

    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
