/* =================================
   1. GET HTML ELEMENTS
================================= */

const form = document.getElementById("contentForm");

const topicInput = document.getElementById("topic");
const contentType = document.getElementById("contentType");
const tone = document.getElementById("tone");
const length = document.getElementById("length");
const language = document.getElementById("language");

const generateBtn = document.getElementById("generateBtn");
const output = document.getElementById("output");
const statusText = document.getElementById("status");

const copyBtn = document.getElementById("copyBtn");
const historyBtn = document.getElementById("historyBtn");
const historyList = document.getElementById("historyList");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const charCount = document.getElementById("charCount");

let generatedContent = "";

/* =================================
   2. THEME SWITCHING
================================= */

// Load saved theme.
// If no saved theme exists, use dark mode.

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (theme === "dark") {
    themeIcon.textContent = "☀";
    themeLabel.textContent = "Light mode";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
  } else {
    themeIcon.textContent = "☾";
    themeLabel.textContent = "Dark mode";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
  }
}

let savedTheme = "dark";

try {
  savedTheme = localStorage.getItem("nova-theme") || "dark";
} catch (error) {
  console.warn("Could not read saved theme.");
}

applyTheme(savedTheme);

// Switch theme on button click.

themeToggle.addEventListener("click", function () {
  const currentTheme = document.documentElement.dataset.theme;

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(newTheme);

  try {
    localStorage.setItem("nova-theme", newTheme);
  } catch (error) {
    console.warn("Could not save theme.");
  }
});

/* =================================
   3. CHARACTER COUNTER
================================= */

topicInput.addEventListener("input", function () {
  charCount.textContent = `${topicInput.value.length} / 500`;
});

/* =================================
   4. STATUS MESSAGE HELPER
================================= */

function setStatus(message, type = "") {
  statusText.textContent = message;
  statusText.className = "status-message";

  if (type) {
    statusText.classList.add(type);
  }
}

/* =================================
   5. GENERATE CONTENT
================================= */

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const topic = topicInput.value.trim();

  if (topic.length < 3) {
    setStatus("Please enter at least 3 characters.", "error");
    topicInput.focus();
    return;
  }

  const requestData = {
    topic: topic,
    content_type: contentType.value,
    tone: tone.value,
    length: length.value,
    language: language.value,
  };

  generateBtn.disabled = true;

  generateBtn.innerHTML = `
    <span>✧</span>
    <span>Generating your content...</span>
  `;

  setStatus("AI is working on your idea. Please wait...", "loading");

  output.textContent = "Creating your content...";
  generatedContent = "";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(requestData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Generation failed.");
    }

    generatedContent = data.generated_content || "";

    output.textContent = generatedContent;

    if (!generatedContent) {
      throw new Error("The AI returned empty content.");
    }

    setStatus("✓ Content generated successfully!", "success");

    loadHistory();

    document.getElementById("resultSection").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  } catch (error) {
    output.textContent = "Something went wrong. Please try again.";

    setStatus(error.message || "Something went wrong.", "error");
  } finally {
    generateBtn.disabled = false;

    generateBtn.innerHTML = `
      <span class="button-sparkle">✧</span>
      <span>Generate Content</span>
      <span class="button-arrow">→</span>
    `;
  }
});

/* =================================
   6. COPY GENERATED CONTENT
================================= */

copyBtn.addEventListener("click", async function () {
  if (!generatedContent) {
    setStatus("Nothing to copy yet.", "error");
    return;
  }

  try {
    await navigator.clipboard.writeText(generatedContent);

    setStatus("✓ Content copied to clipboard!", "success");

    copyBtn.innerHTML = "✓ Copied!";

    setTimeout(function () {
      copyBtn.innerHTML = "<span>▢</span> Copy content";
    }, 1800);
  } catch (error) {
    setStatus("Copy failed. Please try again.", "error");
  }
});

/* =================================
   7. LOAD GENERATION HISTORY
================================= */

historyBtn.addEventListener("click", loadHistory);

async function loadHistory() {
  historyList.textContent = "Loading history...";

  try {
    const response = await fetch("/api/history");

    const records = await response.json();

    if (!response.ok) {
      throw new Error(records.detail || "Unable to load history.");
    }

    historyList.replaceChildren();

    if (!Array.isArray(records) || records.length === 0) {
      const emptyMessage = document.createElement("p");

      emptyMessage.className = "history-empty";
      emptyMessage.textContent =
        "No history available. Your generated content will appear here.";

      historyList.appendChild(emptyMessage);

      return;
    }

    records.forEach(function (record) {
      const card = document.createElement("div");

      card.className = "history-item";

      const title = document.createElement("h3");

      title.textContent = record.topic;

      const details = document.createElement("p");

      details.textContent = `${record.content_type} | ${record.tone} | ${record.length || ""}`;

      const preview = document.createElement("p");

      preview.className = "history-preview";

      const content = record.generated_content || "";

      preview.textContent =
        content.length > 180 ? content.slice(0, 180) + "..." : content;

      const actions = document.createElement("div");

      actions.className = "history-actions";

      const viewButton = document.createElement("button");

      viewButton.type = "button";
      viewButton.textContent = "View";

      viewButton.addEventListener("click", function () {
        viewContent(record.id);
      });

      const deleteButton = document.createElement("button");

      deleteButton.type = "button";
      deleteButton.textContent = "Delete";
      deleteButton.className = "delete-btn";

      deleteButton.addEventListener("click", function () {
        deleteContent(record.id);
      });

      actions.append(viewButton, deleteButton);

      card.append(title, details, preview, actions);

      historyList.appendChild(card);
    });
  } catch (error) {
    historyList.textContent = error.message;
  }
}

/* =================================
   8. VIEW OLD CONTENT
================================= */

async function viewContent(id) {
  try {
    const response = await fetch(`/api/history/${id}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Unable to load content.");
    }

    generatedContent = data.generated_content || "";

    output.textContent = generatedContent;

    setStatus("Previous content loaded successfully.", "success");

    document.getElementById("resultSection").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  } catch (error) {
    setStatus(error.message, "error");
  }
}

/* =================================
   9. DELETE OLD CONTENT
================================= */

async function deleteContent(id) {
  const confirmed = confirm("Are you sure you want to delete this content?");

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`/api/history/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Delete failed.");
    }

    setStatus("History item deleted successfully.", "success");

    loadHistory();
  } catch (error) {
    setStatus(error.message, "error");
  }
}

/* =================================
   10. SIDEBAR NAVIGATION
================================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.forEach(function (item) {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

/* =================================
   11. INITIAL LOAD
================================= */

loadHistory();
