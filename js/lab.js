// lab.js - Lab Gratis NextCode
(() => {
  const STORAGE_KEY = "lab_files_v2";
  const INITIAL_FILES = {
    "index.html": `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <title>Halaman Baru</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Halo Dunia</h1>
    <p>Selamat datang di Lab Gratis NextCode</p>
    <script src="script.js"><\/script>
  </body>
</html>`,
    "style.css": `body {
  font-family: sans-serif;
  padding: 2rem;
}
 
h1 {
  color: #4000b0;
}`,
    "script.js": `console.log("Lab Gratis berjalan!");`,
  };
  const MODES = {
    html: "text/html",
    css: "text/css",
    js: "javascript",
    py: "python",
    c: "text/x-csrc",
    cpp: "text/x-c++src",
    java: "text/x-java",
    go: "go",
    rs: "rust",
    php: "php",
    rb: "ruby",
  };

  // bahasa yang dijalankan lewat Wandbox: ekstensi -> [nama bahasa, awalan compiler]
  const REMOTE = {
    c: ["C", "gcc-"],
    cpp: ["C++", "gcc-"],
    py: ["Python", "cpython-3"],
    java: ["Java", ""],
    go: ["Go", ""],
    rs: ["Rust", ""],
    php: ["PHP", ""],
    rb: ["Ruby", ""],
  };
  const TEMPLATES = {
    c: '#include <stdio.h>\n\nint main(void) {\n  printf("Halo NextCode\\n");\n  return 0;\n}\n',
    cpp: '#include <iostream>\n\nint main() {\n  std::cout << "Halo NextCode" << std::endl;\n  return 0;\n}\n',
    py: 'print("Halo NextCode")\n',
    java: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("Halo NextCode");\n  }\n}\n',
  };
  const API = "https://wandbox.org/api/";
  const extOf = (name) => name.split(".").pop().toLowerCase();
  let compilers;
  let running = false;

  let files = { ...INITIAL_FILES };
  let currentFile = "index.html";
  let editor;

  const $ = (selector) => document.querySelector(selector);

  function load() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (stored && typeof stored["index.html"] === "string") files = stored;
    } catch (e) {}
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    } catch (e) {}
  }

  // CodeMirror, atau textarea biasa kalau CDN gagal dimuat
  function createEditor() {
    const textarea = $("#labCodeEditor");
    if (window.CodeMirror) {
      const cm = CodeMirror.fromTextArea(textarea, {
        theme: "dracula",
        lineNumbers: true,
        tabSize: 2,
        indentUnit: 2,
      });
      cm.on("change", () => {
        files[currentFile] = cm.getValue();
        save();
      });
      return cm;
    }
    textarea.addEventListener("input", () => {
      files[currentFile] = textarea.value;
      save();
    });
    return {
      setValue: (v) => {
        textarea.value = v;
      },
      setOption: () => {},
      refresh: () => {},
    };
  }

  function renderTabs() {
    $("#labTabBar").replaceChildren(
      ...Object.keys(files).map((name) => {
        const tab = document.createElement("div");
        tab.className = "lab-tab" + (name === currentFile ? " active" : "");
        const label = document.createElement("span");
        label.textContent = name;
        tab.append(label);
        tab.onclick = () => switchFile(name);
        if (name !== "index.html") {
          const close = document.createElement("button");
          close.className = "lab-tab-close";
          close.textContent = "×";
          close.setAttribute("aria-label", "Hapus " + name);
          close.onclick = (e) => {
            e.stopPropagation();
            deleteFile(name);
          };
          tab.append(close);
        }
        return tab;
      }),
    );
  }

  function switchFile(name) {
    currentFile = name;
    editor.setOption("mode", MODES[extOf(name)] || "text/plain");
    editor.setValue(files[name]);
    renderTabs();
  }

  function newFile() {
    const name = (prompt("Nama file baru:", "about.html") || "").trim();
    if (!name) return;
    if (!Object.hasOwn(files, name)) files[name] = TEMPLATES[extOf(name)] || "";
    save();
    switchFile(name);
  }

  function deleteFile(name) {
    if (!confirm("Hapus " + name + "?")) return;
    delete files[name];
    save();
    switchFile(currentFile === name ? "index.html" : currentFile);
  }

  function log(text, isError) {
    const line = document.createElement("div");
    line.textContent = "> " + text;
    if (isError) line.className = "lab-console-error";
    $("#labConsoleContent").append(line);
  }

  async function findCompiler(ext) {
    if (!compilers) {
      const res = await fetch(API + "list.json");
      if (!res.ok) throw new Error("HTTP " + res.status);
      compilers = await res.json();
    }
    const [language, prefix] = REMOTE[ext];
    const list = compilers.filter((c) => c.language === language);
    const found =
      list.find((c) => c.name.startsWith(prefix) && !c.name.includes("head")) ||
      list[0];
    if (!found) throw new Error("Compiler " + language + " tidak tersedia");
    return found.name;
  }

  async function runRemote(name) {
    if (running) return;
    running = true;
    const ext = extOf(name);
    $("#labConsoleContent").replaceChildren();
    $(".lab-console-panel").classList.remove("hidden");
    log("Menjalankan " + name + " ...");
    try {
      const others = Object.keys(files).filter(
        (f) => f !== name && (extOf(f) === ext || f.endsWith(".h")),
      );
      const sources = others.filter(
        (f) => extOf(f) === ext && (ext === "c" || ext === "cpp"),
      );
      const res = await fetch(API + "compile.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          compiler: await findCompiler(ext),
          code: files[name],
          codes: others.map((f) => ({ file: f, code: files[f] })),
          "compiler-option-raw": sources.join("\n"),
          stdin: $("#labStdin").value,
        }),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const r = await res.json();
      $("#labConsoleContent").replaceChildren();
      if (r.compiler_error) log(r.compiler_error, r.status !== "0");
      if (r.program_output) log(r.program_output);
      if (r.program_error) log(r.program_error, true);
      if (r.signal) log("Program dihentikan: " + r.signal, true);
      log("Selesai (kode keluar " + (r.status ?? "-") + ")");
    } catch (e) {
      log("Gagal menjalankan: " + e.message, true);
    } finally {
      running = false;
    }
  }

  function runCode() {
    if (Object.hasOwn(REMOTE, extOf(currentFile)))
      return runRemote(currentFile);
    let html = files["index.html"];
    html = html.replace(
      /<link[^>]*href=["']([^"']+)["'][^>]*>/gi,
      (tag, name) =>
        Object.hasOwn(files, name) ? "<style>" + files[name] + "</style>" : tag,
    );
    html = html.replace(
      /<script[^>]*src=["']([^"']+)["'][^>]*><\/script>/gi,
      (tag, name) =>
        Object.hasOwn(files, name)
          ? "<script>" +
            files[name].replace(/<\/script/gi, "<\\/script") +
            "<\/script>"
          : tag,
    );

    // kirim console.log dan error dari iframe ke halaman lab
    const bridge = `<script>
      const send = (args, error) => parent.postMessage({ lab: args.map((x) => {
        try { return typeof x === 'object' ? JSON.stringify(x) : String(x); } catch (e) { return String(x); }
      }).join(' '), error }, '*');
      ['log', 'info', 'warn', 'error'].forEach((k) => { console[k] = (...a) => send(a, k === 'error'); });
      onerror = (message) => send([message], true);
    <\/script>`;
    const doctype = /^\s*<!doctype[^>]*>/i.exec(html)?.[0] ?? "";

    $("#labConsoleContent").replaceChildren();
    $(".lab-console-panel").classList.remove("hidden");
    $("#labPreviewIframe").srcdoc =
      doctype + bridge + html.slice(doctype.length);
  }

  function resetCode() {
    if (!confirm("Reset semua file ke awal?")) return;
    files = { ...INITIAL_FILES };
    save();
    switchFile("index.html");
    runCode();
  }

  function downloadFile() {
    const url = URL.createObjectURL(
      new Blob([files[currentFile]], { type: "text/plain" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = currentFile;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // tinggi lab = tinggi layar dikurangi banner + navbar
  function fitHeight() {
    const lab = $(".lab-main");
    const top = lab.getBoundingClientRect().top + window.scrollY;
    lab.style.setProperty("--lab-offset", top + "px");
    editor.refresh();
  }

  document.addEventListener("DOMContentLoaded", () => {
    load();
    editor = createEditor();
    const stdin = document.createElement("textarea");
    stdin.id = "labStdin";
    stdin.rows = 2;
    stdin.placeholder =
      "Input program (untuk cin / input). Isi dulu, lalu klik Jalankan.";
    $("#labConsoleContent").before(stdin);
    $(".lab-btn-new").onclick = newFile;
    $(".lab-btn-run").onclick = runCode;
    $(".lab-btn-reset").onclick = resetCode;
    $(".lab-btn-download").onclick = downloadFile;
    $(".lab-console-close").onclick = () =>
      $(".lab-console-panel").classList.add("hidden");
    window.addEventListener("message", (e) => {
      if (
        e.source !== $("#labPreviewIframe").contentWindow ||
        typeof e.data?.lab !== "string"
      )
        return;
      log(e.data.lab, e.data.error);
    });
    window.addEventListener("resize", fitHeight);
    window.addEventListener("load", fitHeight);
    switchFile("index.html");
    fitHeight();
    runCode();
  });
})();
