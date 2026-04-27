 // --- DATA ---
        const RESOURCES = [
            { id: 1, name: "Khan Academy", cat: "STEM", desc: "Free world-class education for anyone, anywhere.", link: "https://khanacademy.org" },
            { id: 2, name: "CrashCourse", cat: "Humanities", desc: "Fast-paced educational videos on everything from history to psych.", link: "https://youtube.com/crashcourse" },
            { id: 3, name: "FreeCodeCamp", cat: "Coding", desc: "Learn to code for free with full-stack certifications.", link: "https://freecodecamp.org" },
            { id: 4, name: "MIT OpenCourseWare", cat: "STEM", desc: "Actual MIT materials for almost every course taught.", link: "https://ocw.mit.edu" }
        ];

        let studyTasks = JSON.parse(localStorage.getItem('studyTasks')) || {
            "Mon": ["Review Bio", "Algebra Quiz"],
            "Tue": ["History Essay"],
            "Wed": [], "Thu": [], "Fri": []
        };

        // --- NAVIGATION ---
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const target = document.getElementById(pageId) || document.getElementById('404');
            target.classList.add('active');
            window.scrollTo(0,0);
            
            // Update Active Link
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            const link = document.getElementById(`link-${pageId}`);
            if(link) link.classList.add('active');

            if(pageId === 'planner') renderPlanner();
            if(pageId === 'resources') filterResources('All');
        }

        // --- PLANNER LOGIC ---
        function renderPlanner() {
            const board = document.getElementById('planner-board');
            board.innerHTML = Object.keys(studyTasks).map(day => `
                <div class="day-column">
                    <div class="day-header">${day}</div>
                    <div class="tasks">
                        ${studyTasks[day].map((t, idx) => `
                            <div class="task-item">
                                ${t}
                                <button onclick="removeTask('${day}', ${idx})">×</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        function addTask() {
            const input = document.getElementById('task-input');
            const day = document.getElementById('day-select').value;
            if(!input.value.trim()) return;
            
            studyTasks[day].push(input.value);
            localStorage.setItem('studyTasks', JSON.stringify(studyTasks));
            input.value = "";
            renderPlanner();
        }

        function removeTask(day, idx) {
            studyTasks[day].splice(idx, 1);
            localStorage.setItem('studyTasks', JSON.stringify(studyTasks));
            renderPlanner();
        }

        // --- RESOURCES LOGIC ---
        function filterResources(cat) {
            const list = document.getElementById('resource-list');
            const filtered = cat === 'All' ? RESOURCES : RESOURCES.filter(r => r.cat === cat);
            list.innerHTML = filtered.map(r => `
                <div class="card">
                    <span style="font-size: 0.7rem; background: #dbeafe; padding: 4px 8px; border-radius: 4px; font-weight: 700; color: var(--primary);">${r.cat}</span>
                    <h3 style="margin: 10px 0;">${r.name}</h3>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 15px;">${r.desc}</p>
                    <a href="${r.link}" target="_blank" class="btn btn-outline" style="width: 100%;">Visit Resource</a>
                </div>
            `).join('');
        }

        // --- POMODORO TIMER ---
        let timerSeconds = 1500; // 25 min
        let timerActive = false;
        let timerInterval;

        function toggleTimer() {
            const btn = document.getElementById('timer-start');
            if(timerActive) {
                clearInterval(timerInterval);
                btn.innerText = "Start";
            } else {
                timerInterval = setInterval(() => {
                    timerSeconds--;
                    updateTimerDisplay();
                    if(timerSeconds <= 0) {
                        clearInterval(timerInterval);
                        alert("Focus session complete! Take a break.");
                        resetTimer();
                    }
                }, 1000);
                btn.innerText = "Pause";
            }
            timerActive = !timerActive;
        }

        function resetTimer() {
            clearInterval(timerInterval);
            timerSeconds = 1500;
            timerActive = false;
            document.getElementById('timer-start').innerText = "Start";
            updateTimerDisplay();
        }

        function updateTimerDisplay() {
            const m = Math.floor(timerSeconds / 60);
            const s = timerSeconds % 60;
            document.getElementById('timer-display').innerText = `${m}:${s < 10 ? '0'+s : s}`;
        }

        // --- FAQ TOGGLE ---
        function toggleFaq(el) {
            el.classList.toggle('active');
        }

        // --- INIT ---
        window.onload = () => {
            renderPlanner();
            filterResources('All');
        }