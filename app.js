// Vanilla JavaScript implementation of the Student Assignment Manager prototype
// ------------------------------------------------------------
// State
let assignments = [
  { id: 1, title: "Quiz 3", subject: "CS", description: "", due: "2026-05-10", status: "Pending" },
  { id: 2, title: "Essay", subject: "Psychology", description: "", due: "2026-05-12", status: "Pending" },
  { id: 3, title: "Lab Report", subject: "Math", description: "", due: "2026-05-14", status: "Completed" }
];
let currentScreen = "login"; // login | dashboard | list | details | add | calendar | profile
let previousScreen = "list";
let selectedAssignment = null;
let listFilterStatus = "All"; // All | Pending | Completed
let listSearchTerm = "";
let toastTimer = null;

// ------------------------------------------------------------
// Helper utilities
function $id(id) { return document.getElementById(id); }
function clearRoot() { $id("root").innerHTML = ""; }
function showToast(message) {
  if (typeof document === "undefined" || !document.body) return;
  let toast = $id("app-toast");
  if (!toast) {
    toast = createEl("div", { id: "app-toast", className: "toast", role: "status", "aria-live": "polite" });
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.remove("toast-visible");
  void toast.offsetWidth;
  toast.classList.add("toast-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("toast-visible");
  }, 2600);
}
function openDetails(assignment) {
  selectedAssignment = assignment;
  if (currentScreen !== "details") previousScreen = currentScreen;
  navigate("details");
}
function openListWithFilter(status) {
  listFilterStatus = status || "All";
  listSearchTerm = "";
  navigate("list");
}
function getFilteredAssignments() {
  const normalized = listSearchTerm.trim().toLowerCase();
  return assignments.filter(a => {
    const matchesStatus = listFilterStatus === "All" || a.status === listFilterStatus;
    const matchesSearch = !normalized ||
      a.title.toLowerCase().includes(normalized) ||
      a.subject.toLowerCase().includes(normalized);
    return matchesStatus && matchesSearch;
  });
}
function createEl(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "className") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  }
  children.forEach(c => {
    if (c == null) return; // skip null/undefined
    if (Array.isArray(c)) {
      c.forEach(item => {
        if (item == null) return;
        if (typeof item === "string" || typeof item === "number") {
          el.appendChild(document.createTextNode(item.toString()));
        } else if (item instanceof Node) {
          el.appendChild(item);
        }
      });
    } else if (typeof c === "string" || typeof c === "number") {
      el.appendChild(document.createTextNode(c.toString()));
    } else if (c instanceof Node) {
      el.appendChild(c);
    }
  });
  return el;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toISOString().split('T')[0];
}

// ------------------------------------------------------------
// Screens
function renderLogin() {
  const emailLabel = createEl("label", { for: "login-email" }, "Email");
  const email = createEl("input", {
    id: "login-email",
    type: "email",
    placeholder: "student@university.edu",
    className: "input",
    autocomplete: "email"
  });
  const passwordLabel = createEl("label", { for: "login-password" }, "Password");
  const password = createEl("input", {
    id: "login-password",
    type: "password",
    placeholder: "Enter your password",
    className: "input",
    autocomplete: "current-password"
  });
  const btn = createEl("button", {
    type: "submit",
    className: "primary login-submit"
  }, "Login");

  const form = createEl("form", {
    className: "login-form",
    onSubmit: (e) => {
      e.preventDefault();
      navigate("dashboard");
    }
  },
    createEl("div", { className: "form-group" }, emailLabel, email),
    createEl("div", { className: "form-group" }, passwordLabel, password),
    btn
  );

  const container = createEl("div", { className: "login-screen" },
    createEl("div", { className: "login-header" },
      createEl("div", { className: "login-badge", "aria-hidden": "true" }, "SAM"),
      createEl("h2", {}, "Student Assignment Manager"),
      createEl("p", { className: "login-subtitle" }, "Track coursework, monitor upcoming deadlines, and stay organized.")
    ),
    form,
    createEl("p", { className: "login-helper" }, "Demo access: click Login to open your student dashboard.")
  );
  $id("root").appendChild(container);
}

function renderDashboard() {
  const total = assignments.length;
  const pending = assignments.filter(a=>a.status==='Pending').length;
  const completed = assignments.filter(a=>a.status==='Completed').length;
  const upcoming = [...assignments].sort((a,b)=>new Date(a.due)-new Date(b.due)).slice(0,3);

  const header = createEl("div", { className: "header dashboard-header" },
    createEl("div", { className: "dashboard-welcome" },
      createEl("h2", { className: "dashboard-title" }, "Dashboard"),
      createEl("p", { className: "dashboard-subtitle" }, "Overview of your coursework and upcoming deadlines")
    ),
    createEl("span", { className: "greeting-pill" }, "Hi, Riya!")
  );

  const makeMetricCard = (label, value, modifier, filterStatus) =>
    createEl("div", {
      className: `card card-clickable metric-card metric-clickable ${modifier}`,
      role: "button",
      tabindex: "0",
      "aria-label": `${label}: ${value}. View in Assignment List`,
      onClick: () => openListWithFilter(filterStatus),
      onKeydown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openListWithFilter(filterStatus);
        }
      }
    },
      createEl("div", { className: "metric-label" }, label),
      createEl("div", { className: "metric-value" }, value)
    );

  const metrics = createEl("div", { className: "metrics-grid" },
    makeMetricCard("Total Assignments", total, "metric-total", "All"),
    makeMetricCard("Pending Assignments", pending, "metric-pending", "Pending"),
    makeMetricCard("Completed Assignments", completed, "metric-completed", "Completed")
  );

  const upcomingContent = upcoming.length
    ? createEl("div", { className: "upcoming-grid" },
        ...upcoming.map(a => {
          const statusClass = a.status === "Completed" ? "status-completed" : "status-pending";
          return createEl("div", {
            className: "card card-clickable upcoming-card",
            onClick: () => openDetails(a)
          },
            createEl("div", { className: "card-header" },
              createEl("div", { className: "card-title" }, a.title),
              createEl("span", { className: `status-badge ${statusClass}` }, a.status)
            ),
            createEl("div", { className: "card-meta" }, `${a.subject} • Due ${a.due}`)
          );
        })
      )
    : createEl("div", { className: "card empty-state" }, "No upcoming assignments.");

  const upcomingDiv = createEl("section", { className: "dashboard-section" },
    createEl("h3", {}, "Upcoming Deadlines"),
    upcomingContent
  );

  const root = $id("root");
  root.appendChild(header);
  root.appendChild(metrics);
  root.appendChild(upcomingDiv);
  renderBottomNav("dashboard");
}

function buildAssignmentListNode(list, emptyText) {
  if (!list.length) {
    return createEl("div", { id: "listDiv", className: "card empty-state" }, emptyText);
  }
  return createEl("div", { id: "listDiv", className: "assignments-grid" },
    ...list.map(a => {
      const statusClass = a.status === "Completed" ? "status-completed" : "status-pending";
      return createEl("div", {
        className: "card card-clickable assignment-card",
        onClick: () => openDetails(a)
      },
        createEl("div", { className: "card-header" },
          createEl("div", { className: "card-title" }, a.title),
          createEl("span", { className: `status-badge ${statusClass}` }, a.status)
        ),
        createEl("div", { className: "card-meta" }, `${a.subject} • Due ${a.due}`)
      );
    })
  );
}

function renderList() {
  const header = createEl("div", { className: "list-header" },
    createEl("h2", { className: "list-title" }, "Assignment List"),
    createEl("p", { className: "list-subtitle" }, "Browse, search, and manage all your coursework.")
  );

  const searchInput = createEl("input", {
    id: "assignment-search",
    type: "search",
    value: listSearchTerm,
    placeholder: "Search by title or subject...",
    className: "input search-input",
    onInput: (e) => {
      listSearchTerm = e.target.value;
      clearBtn.style.display = listSearchTerm ? "inline-flex" : "none";
      renderListFiltered(listSearchTerm);
    }
  });

  const clearBtn = createEl("button", {
    type: "button",
    className: "search-clear",
    "aria-label": "Clear search",
    style: listSearchTerm ? "display:inline-flex" : "display:none",
    onClick: () => {
      listSearchTerm = "";
      searchInput.value = "";
      clearBtn.style.display = "none";
      renderListFiltered("");
      if (searchInput.focus) searchInput.focus();
    }
  }, "×");

  const searchGroup = createEl("div", { className: "search-box" },
    createEl("label", { for: "assignment-search", className: "sr-only" }, "Search assignments by title or subject"),
    searchInput,
    clearBtn
  );

  const filterStatuses = ["All", "Pending", "Completed"];
  const filterRow = createEl("div", { className: "filter-chips", role: "group", "aria-label": "Filter by status" },
    ...filterStatuses.map(status =>
      createEl("button", {
        type: "button",
        className: `filter-chip${listFilterStatus === status ? " active" : ""}`,
        "aria-pressed": listFilterStatus === status ? "true" : "false",
        onClick: () => {
          listFilterStatus = status;
          navigate("list");
        }
      }, status)
    )
  );

  const container = createEl("div", { className: "list-top" }, header, searchGroup, filterRow);
  $id("root").appendChild(container);
  renderAssignmentCards(getFilteredAssignments());
  renderBottomNav("list");
}

function renderListFiltered(term) {
  listSearchTerm = term;
  const filtered = getFilteredAssignments();
  const emptyMsg = listFilterStatus !== "All" || listSearchTerm.trim()
    ? "No assignments match your current filter or search."
    : "No assignments yet. Tap + to add your first assignment.";
  const newDiv = buildAssignmentListNode(filtered, emptyMsg);
  const listDiv = $id("listDiv");
  if (listDiv) {
    listDiv.replaceWith(newDiv);
  } else {
    $id("root").appendChild(newDiv);
  }
}

function renderAssignmentCards(list) {
  const emptyMsg = listFilterStatus !== "All" || listSearchTerm.trim()
    ? "No assignments match your current filter or search."
    : "No assignments yet. Tap + to add your first assignment.";
  const listDiv = buildAssignmentListNode(list, emptyMsg);
  $id("root").appendChild(listDiv);
  // Add button (FAB style)
  const fab = createEl("button", {
    className: "fab",
    "aria-label": "Add assignment",
    onClick: () => {
      previousScreen = "list";
      navigate('add');
    }
  }, "+");
  $id("root").appendChild(fab);
}

function renderAdd() {
  const errorBox = createEl("div", { className: "error-message", role: "alert", style: "display:none" });

  const title = createEl("input", {
    id: "add-title",
    type: "text",
    placeholder: "e.g., Data Structures Quiz 4",
    className: "input"
  });
  const subject = createEl("input", {
    id: "add-subject",
    type: "text",
    placeholder: "e.g., Computer Science",
    className: "input"
  });
  const due = createEl("input", {
    id: "add-due",
    type: "date",
    className: "input"
  });
  const status = createEl("select", { id: "add-status", className: "input" },
    createEl("option", { value: "Pending" }, "Pending"),
    createEl("option", { value: "Completed" }, "Completed")
  );
  const desc = createEl("textarea", {
    id: "add-desc",
    placeholder: "Optional notes, chapters, or submission instructions...",
    className: "input"
  });

  [title, subject, due].forEach(field => {
    field.addEventListener("input", () => {
      field.classList.remove("input-error");
      if (title.value.trim() && subject.value.trim() && due.value) {
        errorBox.style.display = "none";
      }
    });
  });

  const form = createEl("form", {
    className: "add-form",
    novalidate: "true",
    onSubmit: (e) => {
      e.preventDefault();
      const missing = [];
      if (!title.value.trim()) { title.classList.add("input-error"); missing.push("Title"); }
      if (!subject.value.trim()) { subject.classList.add("input-error"); missing.push("Subject"); }
      if (!due.value) { due.classList.add("input-error"); missing.push("Due Date"); }

      if (missing.length) {
        errorBox.textContent = `Please fill in the required field(s): ${missing.join(", ")}.`;
        errorBox.style.display = "block";
        return;
      }

      const newAssign = {
        id: Date.now(),
        title: title.value.trim(),
        subject: subject.value.trim(),
        description: desc.value.trim(),
        due: due.value,
        status: status.value
      };
      assignments.push(newAssign);
      listFilterStatus = "All";
      listSearchTerm = "";
      showToast("Assignment saved successfully.");
      navigate('list');
    }
  },
    errorBox,
    createEl("div", { className: "form-group" },
      createEl("label", { for: "add-title" }, "Assignment Title ", createEl("span", { className: "required-mark" }, "*")),
      title
    ),
    createEl("div", { className: "form-group" },
      createEl("label", { for: "add-subject" }, "Subject ", createEl("span", { className: "required-mark" }, "*")),
      subject
    ),
    createEl("div", { className: "form-row" },
      createEl("div", { className: "form-group" },
        createEl("label", { for: "add-due" }, "Due Date ", createEl("span", { className: "required-mark" }, "*")),
        due
      ),
      createEl("div", { className: "form-group" },
        createEl("label", { for: "add-status" }, "Status"),
        status
      )
    ),
    createEl("div", { className: "form-group" },
      createEl("label", { for: "add-desc" }, "Description"),
      desc
    ),
    createEl("div", { className: "btn-group add-actions" },
      createEl("button", { type: "submit", className: "primary" }, "Save Assignment"),
      createEl("button", {
        type: "button",
        className: "btn-secondary",
        onClick: () => navigate(previousScreen && previousScreen !== "add" ? previousScreen : "list")
      }, "Cancel")
    )
  );

  const container = createEl("div", { className: "card add-card" },
    createEl("div", { className: "add-header" },
      createEl("h2", { className: "add-title" }, "Add Assignment"),
      createEl("p", { className: "add-subtitle" }, "Create a new assignment to track its due date and completion status.")
    ),
    form
  );

  $id("root").appendChild(container);
  renderBottomNav("add");
}

function renderDetails() {
  if (!selectedAssignment) { navigate('list'); return; }
  const a = selectedAssignment;
  const isCompleted = a.status === "Completed";
  const statusClass = isCompleted ? "status-completed" : "status-pending";

  const container = createEl("div", { className: "card details-card" },
    createEl("div", { className: "details-header" },
      createEl("h2", { className: "details-title" }, a.title),
      createEl("span", { className: `status-badge ${statusClass}` }, a.status)
    ),
    createEl("div", { className: "details-meta-grid" },
      createEl("div", { className: "details-meta-item" },
        createEl("span", { className: "details-meta-label" }, "Subject"),
        createEl("span", { className: "details-meta-value" }, a.subject)
      ),
      createEl("div", { className: "details-meta-item" },
        createEl("span", { className: "details-meta-label" }, "Due Date"),
        createEl("span", { className: "details-meta-value" }, a.due)
      ),
      createEl("div", { className: "details-meta-item" },
        createEl("span", { className: "details-meta-label" }, "Status"),
        createEl("span", { className: "details-meta-value" }, a.status)
      )
    ),
    createEl("div", { className: "details-description" },
      createEl("h3", {}, "Description"),
      createEl("p", { className: a.description ? "details-desc-text" : "details-desc-empty" },
        a.description || "No description provided."
      )
    ),
    createEl("div", { className: "btn-group details-actions" },
      createEl("button", {
        className: isCompleted ? "btn-secondary" : "primary",
        onClick: () => {
          a.status = a.status === 'Pending' ? 'Completed' : 'Pending';
          showToast(`Marked as ${a.status}.`);
          navigate('details');
        }
      }, isCompleted ? 'Mark Pending' : 'Mark Completed'),
      createEl("button", {
        className: "btn-secondary",
        onClick: () => navigate(previousScreen && previousScreen !== "details" ? previousScreen : "list")
      }, "Back")
    )
  );
  $id("root").appendChild(container);
  renderBottomNav("details");
}

function renderCalendar() {
  const dates = [...new Set(assignments.map(a => a.due))].sort();

  const header = createEl("div", { className: "calendar-header" },
    createEl("h2", { className: "calendar-title" }, "Calendar"),
    createEl("p", { className: "calendar-subtitle" }, "View your upcoming and completed deadlines grouped by due date.")
  );

  const content = dates.length
    ? createEl("div", { className: "calendar-groups" },
        ...dates.map(date => {
          const dayAssignments = assignments.filter(a => a.due === date);
          return createEl("div", { className: "card calendar-group-card" },
            createEl("div", { className: "calendar-date-header" },
              createEl("h3", { className: "calendar-date-heading" }, date),
              createEl("span", { className: "calendar-count" }, `${dayAssignments.length} ${dayAssignments.length === 1 ? "task" : "tasks"}`)
            ),
            createEl("div", { className: "calendar-items" },
              ...dayAssignments.map(a => {
                const statusClass = a.status === "Completed" ? "status-completed" : "status-pending";
                return createEl("div", {
                  className: "calendar-item",
                  onClick: () => openDetails(a)
                },
                  createEl("div", { className: "calendar-item-info" },
                    createEl("div", { className: "calendar-item-title" }, a.title),
                    createEl("div", { className: "calendar-item-subject" }, a.subject)
                  ),
                  createEl("span", { className: `status-badge ${statusClass}` }, a.status)
                );
              })
            )
          );
        })
      )
    : createEl("div", { className: "card empty-state" }, "No scheduled assignments yet. Add an assignment to see it on your calendar.");

  const container = createEl("div", { className: "calendar-screen" }, header, content);
  $id("root").appendChild(container);
  renderBottomNav("calendar");
}

function renderProfile() {
  const container = createEl("div", { className: "card profile-card" },
    createEl("div", { className: "profile-header" },
      createEl("div", { className: "profile-avatar", "aria-hidden": "true" }, "RP"),
      createEl("div", { className: "profile-heading" },
        createEl("h2", { className: "profile-title" }, "Riya Patel"),
        createEl("p", { className: "profile-subtitle" }, "Student Profile")
      )
    ),
    createEl("div", { className: "profile-info-grid" },
      createEl("div", { className: "profile-info-item" },
        createEl("span", { className: "profile-info-label" }, "Name"),
        createEl("span", { className: "profile-info-value" }, "Riya Patel")
      ),
      createEl("div", { className: "profile-info-item" },
        createEl("span", { className: "profile-info-label" }, "Email"),
        createEl("span", { className: "profile-info-value" }, "r.patel@example.com")
      ),
      createEl("div", { className: "profile-info-item" },
        createEl("span", { className: "profile-info-label" }, "Course"),
        createEl("span", { className: "profile-info-value" }, "B.Sc. Computer Science")
      )
    ),
    createEl("div", { className: "profile-actions" },
      createEl("button", {
        className: "btn-danger profile-logout",
        onClick: () => navigate('login')
      }, "Logout")
    )
  );
  $id("root").appendChild(container);
  renderBottomNav("profile");
}

function renderBottomNav(active) {
  const items = [
    { key: "dashboard", label: "Home" },
    { key: "list", label: "List" },
    { key: "add", label: "Add" },
    { key: "calendar", label: "Calendar" },
    { key: "profile", label: "Profile" }
  ];
  const nav = createEl("nav", { className: "bottom-nav", "aria-label": "Primary navigation" },
    ...items.map(item => {
      const attrs = {
        onClick: () => {
          if (item.key === "list") {
            listFilterStatus = "All";
            listSearchTerm = "";
          } else if (item.key === "add" && currentScreen !== "add") {
            previousScreen = currentScreen;
          }
          navigate(item.key);
        },
        className: active === item.key ? "active" : ""
      };
      if (active === item.key) attrs["aria-current"] = "page";
      return createEl("button", attrs, item.label);
    })
  );
  $id("root").appendChild(nav);
}

function navigate(screen) {
  currentScreen = screen;
  clearRoot();
  if (typeof window !== "undefined" && window.scrollTo) {
    window.scrollTo(0, 0);
  }
  switch(screen) {
    case 'login': renderLogin(); break;
    case 'dashboard': renderDashboard(); break;
    case 'list': renderList(); break;
    case 'details': renderDetails(); break;
    case 'add': renderAdd(); break;
    case 'calendar': renderCalendar(); break;
    case 'profile': renderProfile(); break;
    default: renderLogin();
  }
}

// Initial render
document.addEventListener('DOMContentLoaded', () => navigate('login'));
