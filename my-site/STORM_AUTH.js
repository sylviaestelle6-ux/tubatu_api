const API_BASE_URL = "https://tubatu-api.onrender.com"; // <-- Paste your .onrender.com URL here

document.addEventListener("DOMContentLoaded", () => {
  fetch(`${API_BASE_URL}/`).catch(() => {});
  const authTabs = document.querySelectorAll(".auth-tab");
  const authForm = document.getElementById("authForm");
  const formTitle = document.getElementById("formTitle");
  const formSubtitle = document.getElementById("formSubtitle");
  const submitBtn =
    document.getElementById("authSubmitBtn") ||
    (authForm ? authForm.querySelector('button[type="submit"]') : null);

  const handleFieldGroup = document.getElementById("handleFieldGroup");
  const handleInput = document.getElementById("handleInput");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const togglePasswordBtn = document.getElementById("togglePasswordBtn");

  function syncPasswordEyeIcon() {
    if (!togglePasswordBtn || !passwordInput) return;
    const isVisible = passwordInput.type === "text";
    togglePasswordBtn.textContent = isVisible ? "Hide" : "Show";
    togglePasswordBtn.style.fontSize = "0.75rem";
    togglePasswordBtn.style.fontWeight = "700";
    togglePasswordBtn.style.width = "auto";
    togglePasswordBtn.style.padding = "0 6px";
    const label = isVisible ? "Hide password" : "Show password";
    togglePasswordBtn.setAttribute("aria-label", label);
    togglePasswordBtn.title = label;
  }

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", () => {
      passwordInput.type = passwordInput.type === "text" ? "password" : "text";
      syncPasswordEyeIcon();
    });
  }

  const animOverlay = document.getElementById("animOverlay");
  const bannerTitle = document.getElementById("bannerTitle");
  const bannerSubtitle = document.getElementById("bannerSubtitle");

  let currentMode = "login";

  function setAuthMode(mode) {
    if (passwordInput) {
      passwordInput.type = "password";
    }
    syncPasswordEyeIcon();

    currentMode = mode === "signup" ? "signup" : "login";
    const isSignup = currentMode === "signup";

    authTabs.forEach((tab) => {
      const tabMode =
        tab.dataset.mode ||
        tab.textContent.trim().toLowerCase().replace(/\s+/g, "");
      const isActive = tabMode === currentMode;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (handleFieldGroup) handleFieldGroup.hidden = !isSignup;
    if (handleInput) handleInput.required = isSignup;

    if (formTitle) {
      formTitle.textContent = isSignup ? "Join the Storm" : "Welcome Back";
    }
    if (formSubtitle) {
      formSubtitle.textContent = isSignup
        ? "Create your MOA handle to enter TXT Guide"
        : "Log in or sign up to enter TXT Guide";
    }
    if (submitBtn) {
      submitBtn.textContent = isSignup ? "Sign Up" : "Log In";
    }
    if (passwordInput) {
      passwordInput.setAttribute(
        "autocomplete",
        isSignup ? "new-password" : "current-password"
      );
    }
  }

  [
    [handleInput, "handleError"],
    [emailInput, "emailError"],
    [passwordInput, "passwordError"]
  ].forEach(([inputEl, errId]) => {
    if (!inputEl) return;
    inputEl.addEventListener("input", () => {
      inputEl.classList.remove("is-invalid");
      const errEl = document.getElementById(errId);
      if (errEl) {
        errEl.textContent = "";
        errEl.hidden = true;
      }
    });
  });

  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const chosen =
        tab.dataset.mode ||
        tab.textContent.trim().toLowerCase().replace(/\s+/g, "");
      setAuthMode(chosen);
    });
  });

  if (authForm) {
    authForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = emailInput ? emailInput.value.trim().toLowerCase() : "";
      const password = passwordInput ? passwordInput.value : "";
      const rawHandle = handleInput ? handleInput.value.trim() : "";

      const handleError = document.getElementById("handleError");
      const emailError = document.getElementById("emailError");
      const passwordError = document.getElementById("passwordError");

      function setFieldError(inputEl, errorEl, message) {
        if (inputEl) inputEl.classList.toggle("is-invalid", Boolean(message));
        if (errorEl) {
          errorEl.textContent = message || "";
          errorEl.hidden = !message;
        }
      }

      let hasError = false;
      setFieldError(handleInput, handleError, "");
      setFieldError(emailInput, emailError, "");
      setFieldError(passwordInput, passwordError, "");

      if (currentMode === "signup" && !rawHandle) {
        setFieldError(handleInput, handleError, "Please fill out this field.");
        if (!hasError && handleInput) handleInput.focus();
        hasError = true;
      }

      if (!email) {
        setFieldError(emailInput, emailError, "Please fill out this field.");
        if (!hasError && emailInput) emailInput.focus();
        hasError = true;
      }

      if (!password) {
        setFieldError(passwordInput, passwordError, "Please fill out this field.");
        if (!hasError && passwordInput) passwordInput.focus();
        hasError = true;
      }

      if (hasError) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Connecting to Storm...";
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000);

      try {
        const endpoint = currentMode === "signup" ? "/api/signup" : "/api/login";
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            email,
            password,
            moa_handle: rawHandle
          })
        });

        clearTimeout(timeoutId);

        const rawText = await response.text();
        let data = {};
        try {
          data = rawText ? JSON.parse(rawText) : {};
        } catch {
          throw new Error(`Unexpected server response (HTTP ${response.status}).`);
        }

        if (!response.ok) {
          throw new Error(data.error || "Authentication failed.");
        }

        const finalHandle =
          data.moa_handle || rawHandle || email.split("@")[0] || "MOA";
        localStorage.setItem("txtGuideEmail", email);
        localStorage.setItem("txtGuideHandle", finalHandle);

        if (bannerTitle) {
          bannerTitle.textContent =
            currentMode === "signup" ? "ACCOUNT CREATED" : "AUTHENTICATED";
        }
        if (bannerSubtitle) {
          bannerSubtitle.textContent = `Welcome, ${finalHandle}`;
        }

        window.location.href = "Dashboard_v3.html";
      } catch (err) {
        clearTimeout(timeoutId);
        const message =
          err.name === "AbortError"
            ? "Backend took too long to respond. Render may still be waking up—try again in a moment."
            : (err.message || "Could not reach backend.");
        alert(message);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = currentMode === "signup" ? "Sign Up" : "Log In";
        }
      }
    });
  }

  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("contextmenu", (e) => e.preventDefault());
    img.addEventListener("dragstart", (e) => e.preventDefault());
  });

  // Muted Background Video + Separate MP3 Music ("Angel Bite" clip)
  const bgVideo = document.getElementById("bgVideo");
  const bgMusic = document.getElementById("bgMusic");

  const CLIP_START = 0;
  const CLIP_END = null;

if (bgMusic) {
    bgMusic.preload = "auto";
    bgMusic.loop = true;

    const attemptAutoplay = async () => {
      if (!bgMusic || !bgMusic.paused) return false;
      try {
        bgMusic.muted = false;
        bgMusic.volume = 0.45;
        if (CLIP_START > 0 && bgMusic.currentTime < CLIP_START) {
          bgMusic.currentTime = CLIP_START;
        }
        await bgMusic.play();
        return !bgMusic.paused;
      } catch {
        return false;
      }
    };

    const unlockOnFirstInteraction = async () => {
      if (bgMusic.readyState === 0) {
        bgMusic.load();
      }
      const played = await attemptAutoplay();
      if (played || !bgMusic.paused) {
        document.removeEventListener("touchstart", unlockOnFirstInteraction);
        document.removeEventListener("pointerdown", unlockOnFirstInteraction);
        document.removeEventListener("click", unlockOnFirstInteraction);
        document.removeEventListener("keydown", unlockOnFirstInteraction);
      }
    };

    bgMusic.load();
    attemptAutoplay();
    bgMusic.addEventListener("canplay", attemptAutoplay, { once: true });
    bgMusic.addEventListener("canplaythrough", attemptAutoplay, { once: true });
    window.addEventListener("load", attemptAutoplay, { once: true });

    document.addEventListener("touchstart", unlockOnFirstInteraction, { passive: true });
    document.addEventListener("pointerdown", unlockOnFirstInteraction, { passive: true });
    document.addEventListener("click", unlockOnFirstInteraction);
    document.addEventListener("keydown", unlockOnFirstInteraction);
  }
  
  const finalHandle =
          data.moa_handle || rawHandle || email.split("@")[0] || "MOA";
        localStorage.setItem("txtGuideEmail", email);
        localStorage.setItem("txtGuideHandle", finalHandle);

        if (bannerTitle) {
          bannerTitle.textContent =
            currentMode === "signup"
              ? `Welcome, ${finalHandle}`
              : `Welcome back, ${finalHandle}`;
        }
        if (bannerSubtitle) {
          bannerSubtitle.textContent = "Opening The TUBATU Guide Dashboard...";
        }

        if (animOverlay) {
          animOverlay.classList.remove("active");
          void animOverlay.offsetWidth;
          animOverlay.classList.add("active");
          setTimeout(() => {
            window.location.href = "Dashboard_v3.html";
          }, 12000);
        } else {
          window.location.href = "Dashboard_v3.html";
        }
        
  // Quick Scroll Up & Down Controls
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  const scrollBottomBtn = document.getElementById("scrollBottomBtn");

  function updateScrollButtons() {
    if (!scrollTopBtn || !scrollBottomBtn) return;
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const maxScroll =
      Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
      window.innerHeight;
    scrollTopBtn.disabled = scrollY <= 40;
    scrollBottomBtn.disabled = maxScroll <= 40 || maxScroll - scrollY <= 40;
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }
  if (scrollBottomBtn) {
    scrollBottomBtn.addEventListener("click", () => {
      window.scrollTo({
        top: Math.max(
          document.body.scrollHeight,
          document.documentElement.scrollHeight
        ),
        behavior: "smooth"
      });
    });
  }

  window.addEventListener("scroll", updateScrollButtons, { passive: true });
  window.addEventListener("resize", updateScrollButtons);

  setAuthMode("login");
  updateScrollButtons();
});