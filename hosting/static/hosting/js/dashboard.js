// Mobile Sidebar Drawer
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");
sidebarToggle?.addEventListener("click", () => {
    sidebar?.classList.toggle("is-open");
});

// Toast Helper & Auto-Dismiss Django Server Toasts
function showToast(message) {
    const stack = document.getElementById("toast-stack");
    if (!stack) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    stack.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
}

document.querySelectorAll("#toast-stack .toast").forEach((toast) => {
    setTimeout(() => toast.remove(), 3500);
});

// Copy to Clipboard (Direct text OR target element text)
document.querySelectorAll("[data-copy], [data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
        try {
            let text = btn.dataset.copy;
            if (!text && btn.dataset.copyTarget) {
                text = document.querySelector(btn.dataset.copyTarget)?.innerText || "";
            }
            await navigator.clipboard.writeText(text.trim());
            showToast("Copied to clipboard");
        } catch {
            showToast("Unable to copy");
        }
    });
});

// Generic Toast Triggers
document.querySelectorAll("[data-toast]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.dataset.toast));
});

// Dashboard Project Search & Type Filter
const projectSearch = document.getElementById("project-search");
const projectCards = document.querySelectorAll(".project-card");
const filterPills = document.querySelectorAll(".filter-pill");
const emptyState = document.getElementById("projects-empty");
let activeType = "all";

function filterProjects() {
    if (!projectCards.length) return;
    const query = (projectSearch?.value || "").trim().toLowerCase();
    let visible = 0;

    projectCards.forEach((card) => {
        const name = (card.dataset.name || "").toLowerCase();
        const type = card.dataset.type || "";
        const match = name.includes(query) && (activeType === "all" || type === activeType);
        card.style.display = match ? "" : "none";
        if (match) visible++;
    });

    if (emptyState) emptyState.style.display = visible === 0 ? "block" : "none";
}

projectSearch?.addEventListener("input", filterProjects);
filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
        filterPills.forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        activeType = pill.dataset.filter || "all";
        filterProjects();
    });
});

// Project Detail Tabs
const tabBtns = document.querySelectorAll(".tab-btn");
const tabSections = document.querySelectorAll(".tab-section");

tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        tabSections.forEach((sec) => sec.classList.toggle("is-active", sec.dataset.section === target));
    });
});

// Combined Log Search & Level Filter
const logSearch = document.getElementById("log-search");
const logLevel = document.getElementById("log-level-filter");

function filterLogs() {
    const q = (logSearch?.value || "").trim().toLowerCase();
    const lvl = logLevel?.value || "all";
    document.querySelectorAll(".log-row").forEach((row) => {
        const matchesText = !q || row.textContent.toLowerCase().includes(q);
        const matchesLevel = lvl === "all" || row.dataset.level === lvl;
        row.classList.toggle("is-hidden", !(matchesText && matchesLevel));
    });
}

logSearch?.addEventListener("input", filterLogs);
logLevel?.addEventListener("change", filterLogs);

// Dynamic Environment Variable Editor
const envContainer = document.getElementById("env-rows");
const addEnvBtn = document.getElementById("add-env-btn");

addEnvBtn?.addEventListener("click", () => {
    if (!envContainer) return;
    const row = document.createElement("div");
    row.className = "env-editor-row";
    row.innerHTML = `
        <input class="input mono" name="env_key[]" placeholder="KEY_NAME">
        <input class="input mono" name="env_val[]" placeholder="value">
        <button class="btn btn-secondary btn-sm remove-env" type="button">Remove</button>
    `;
    envContainer.appendChild(row);
});

envContainer?.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-env")) {
        e.target.closest(".env-editor-row")?.remove();
    }
});

// New Project Repo Picker -> Auto-fill URL, Full Name, Branch & Service Name
document.querySelectorAll("[data-select-repo]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const fullName = btn.dataset.selectRepo;
        const repoInput = document.getElementById("repo-url");
        const fullNameInput = document.getElementById("repo-full-name");
        const nameInput = document.getElementById("project-name");
        const branchInput = document.getElementById("branch");

        if (repoInput) repoInput.value = `https://github.com/${fullName}`;
        if (fullNameInput) fullNameInput.value = fullName;
        if (branchInput && btn.dataset.defaultBranch) {
            branchInput.value = btn.dataset.defaultBranch;
        }
        if (nameInput && !nameInput.value) {
            nameInput.value = fullName.split("/")[1] || "";
        }
        showToast(`Selected ${fullName}`);
    });
});

// Confirmation Modal (Submits target POST form on confirm)
const modal = document.getElementById("confirm-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");
let pendingFormId = null;

document.querySelectorAll("[data-confirm-title]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
        if (!modal) return;
        pendingFormId = trigger.dataset.confirmForm || null;
        modalTitle.textContent = trigger.dataset.confirmTitle;
        modalDesc.textContent = trigger.dataset.confirmDesc || "This action cannot be undone.";
        modal.classList.add("is-open");
    });
});

modalCancel?.addEventListener("click", () => {
    pendingFormId = null;
    modal?.classList.remove("is-open");
});

modalConfirm?.addEventListener("click", () => {
    modal?.classList.remove("is-open");
    if (pendingFormId) {
        document.getElementById(pendingFormId)?.submit();
    }
});

// Command Palette (Ctrl+K / Cmd+K)
const cmdPalette = document.getElementById("cmd-palette");
const cmdInput = document.getElementById("cmd-input");
const cmdTrigger = document.getElementById("cmd-trigger");
const cmdItems = document.querySelectorAll(".cmd-item");

function openCmd() {
    if (!cmdPalette) return;
    cmdPalette.classList.add("is-open");
    cmdInput.value = "";
    cmdItems.forEach((i) => (i.style.display = ""));
    setTimeout(() => cmdInput.focus(), 20);
}

cmdTrigger?.addEventListener("click", openCmd);
document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        cmdPalette?.classList.contains("is-open")
            ? cmdPalette.classList.remove("is-open")
            : openCmd();
    } else if (e.key === "Escape") {
        cmdPalette?.classList.remove("is-open");
        modal?.classList.remove("is-open");
    }
});

cmdPalette?.addEventListener("click", (e) => {
    if (e.target === cmdPalette) cmdPalette.classList.remove("is-open");
});

cmdInput?.addEventListener("input", () => {
    const q = cmdInput.value.trim().toLowerCase();
    cmdItems.forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(q) ? "" : "none";
    });
});

document.querySelector('[data-cmd="theme"]')?.addEventListener("click", () => {
    document.querySelector(".theme-toggle")?.click();
    cmdPalette?.classList.remove("is-open");
});

// Interactive Web Shell
const shellForm = document.getElementById("shell-form");
const shellInput = document.getElementById("shell-input");
const shellOutput = document.getElementById("shell-output");
const shellClear = document.getElementById("shell-clear-btn");
const shellBox = document.getElementById("web-shell");

if (shellForm && shellInput && shellOutput) {
    const project = shellBox?.dataset.project || "service";
    const history = [];
    let histIdx = 0;

    const commands = {
        help: "Available commands: help, status, ls, logs, env, python manage.py check, uptime, clear",
        status: `Service ${project}: LIVE (2 gunicorn workers · iad-1 · 200 OK)`,
        ls: "manage.py  requirements.txt  config/  core/  static/  Dockerfile",
        logs: "[14:03:01] GET /healthz 200 4ms\n[14:03:45] GET /api/v1/projects 200 18ms",
        env: "DJANGO_DEBUG=False\nDATABASE_URL=postgres://••••••••\nPORT=8000",
        uptime: "up 14 days, 6:12, load average: 0.14, 0.18, 0.16",
        "python manage.py check": "System check identified no issues (0 silenced)."
    };

    const printLine = (text, cls = "") => {
        text.split("\n").forEach((line) => {
            const div = document.createElement("div");
            if (cls) div.className = cls;
            div.textContent = line;
            shellOutput.appendChild(div);
        });
        shellOutput.scrollTop = shellOutput.scrollHeight;
    };

    shellForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const raw = shellInput.value.trim();
        if (!raw) return;

        history.push(raw);
        histIdx = history.length;
        printLine(`zorbl@${project}:~$ ${raw}`, "shell-cmd");

        if (raw === "clear") {
            shellOutput.innerHTML = "";
        } else if (commands[raw]) {
            printLine(commands[raw], "shell-ok");
        } else {
            printLine(`bash: ${raw}: command not found (try 'help')`, "shell-muted");
        }
        shellInput.value = "";
    });

    shellInput.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp" && histIdx > 0) {
            histIdx--;
            shellInput.value = history[histIdx];
        } else if (e.key === "ArrowDown" && histIdx < history.length - 1) {
            histIdx++;
            shellInput.value = history[histIdx];
        }
    });

    shellClear?.addEventListener("click", () => (shellOutput.innerHTML = ""));
}

// Chart.js Metrics Graphs 
let chartsInitialized = false;
function initMetricsCharts() {
    if (chartsInitialized || typeof Chart === "undefined") return;
    const latCanvas = document.getElementById("latency-chart");
    const resCanvas = document.getElementById("resource-chart");
    if (!latCanvas || !resCanvas) return;

    chartsInitialized = true;
    const rawJson = document.getElementById("metrics-data")?.textContent;
    const metrics = rawJson
        ? JSON.parse(rawJson)
        : { labels: ["12h", "10h", "8h", "6h", "4h", "2h", "Now"], latency: [0, 0, 0, 0, 0, 0, 0], cpu: [0, 0, 0, 0, 0, 0, 0], memory: [0, 0, 0, 0, 0, 0, 0] };

    const style = getComputedStyle(document.documentElement);
    const gridColor = style.getPropertyValue("--border").trim() || "#27272a";
    const textColor = style.getPropertyValue("--text-subtle").trim() || "#71717a";
    const accent = style.getPropertyValue("--accent").trim() || "#3b82f6";
    const ok = style.getPropertyValue("--ok").trim() || "#10b981";

    const baseOpts = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: textColor, boxWidth: 10 } } },
        scales: {
            x: { grid: { color: gridColor }, ticks: { color: textColor } },
            y: { grid: { color: gridColor }, ticks: { color: textColor }, beginAtZero: true }
        }
    };

    new Chart(latCanvas, {
        type: "line",
        data: {
            labels: metrics.labels,
            datasets: [{
                label: "P95 Latency (ms)",
                data: metrics.latency,
                borderColor: accent,
                backgroundColor: "rgba(59, 130, 246, 0.12)",
                fill: true,
                tension: 0.35
            }]
        },
        options: baseOpts
    });

    new Chart(resCanvas, {
        type: "line",
        data: {
            labels: metrics.labels,
            datasets: [
                { label: "CPU %", data: metrics.cpu, borderColor: accent, tension: 0.35 },
                { label: "Memory %", data: metrics.memory, borderColor: ok, tension: 0.35 }
            ]
        },
        options: baseOpts
    });
}

document.querySelector('[data-tab="metrics"]')?.addEventListener("click", () => {
    setTimeout(initMetricsCharts, 30);
});