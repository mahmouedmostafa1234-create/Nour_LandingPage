/* =========================================================
   Noor Quran Platform — Landing Page Script
   Features: Dark mode, AR/EN switch (RTL/LTR), mobile menu,
             scroll reveal, active nav, form validation,
             WhatsApp integration
   ========================================================= */

(() => {
  "use strict";

  /* ---------- CONFIG: عدّل هذه القيم ---------- */
  const WHATSAPP_NUMBER = "200000000000"; // رقم الواتساب بالصيغة الدولية بدون + أو أصفار (مثال مصر: 201001234567)

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* =======================================================
     1) TRANSLATIONS (Arabic is read from the HTML itself)
     ======================================================= */
  const EN = {
    brand: "Noor Platform",

    "nav.about": "About",
    "nav.programs": "Programs",
    "nav.journey": "Learning Journey",
    "nav.method": "Methodology",
    "nav.teachers": "Teachers",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.register": "Enroll Now",

    "hero.badge": "🌙 Ages 5 to 17",
    "hero.title1": "Nurturing the love of the Holy Quran in the hearts of our",
    "hero.title2": "children",
    "hero.text": "A calm, well-structured learning journey for memorizing the Holy Quran, perfecting recitation and learning Islamic studies, tailored to each child's age and level while instilling Islamic values and manners.",
    "hero.cta1": "Enroll Your Child",
    "hero.cta2": "Explore Programs",
    "hero.hadith": "“The best of you are those who learn the Quran and teach it.”",
    "hero.hadith.src": "Narrated by Al-Bukhari",

    "about.eyebrow": "About Us",
    "about.title": "Education and upbringing with a spiritual touch",
    "about.p1": "An educational platform that teaches children and teens aged 5 to 17 the Holy Quran and Islamic studies through an experience suited to their age, helping them memorize the Quran, perfect their recitation and learn Islamic principles and values.",
    "about.p2": "We provide a learning environment that combines education and upbringing, instilling Islamic values in children in a way that is close to their hearts.",
    "about.mission": "Our Mission",
    "about.mission.p": "That every child grows up with the Quran: in memorization, recitation and character.",
    "about.goals": "Our Goals",
    "about.goals.p": "Structured memorization, correct recitation, a simple understanding of Islamic rulings, and upright conduct.",

    "programs.eyebrow": "Learning Programs",
    "programs.title": "Comprehensive programs for building faith and character",
    "programs.sub": "Choose what suits your child, or combine more than one program.",
    "prog1.t": "Quran Memorization",
    "prog1.p": "Structured programs for memorizing the Holy Quran with continuous follow-up of the child's level.",
    "prog2.t": "Recitation (Tilawa)",
    "prog2.p": "Training in correct Quran reading, with mistakes corrected as they happen.",
    "prog3.t": "Tajweed Rules",
    "prog3.p": "Tajweed rules taught in a simplified way that suits children.",
    "prog4.t": "Islamic Studies",
    "prog4.p": "An easy introduction to the core Islamic principles and rulings.",
    "prog5.t": "Stories of the Prophets",
    "prog5.p": "Engaging stories that help children learn from the lives of the Prophets.",
    "prog6.t": "Islamic Manners & Ethics",
    "prog6.p": "Instilling Islamic values and manners in children's daily behavior.",

    "journey.eyebrow": "Learning Journey",
    "journey.title": "Step by step toward mastery",
    "journey.sub": "Learning and memorization stages based on the child's age and level.",
    "step1.t": "Foundation",
    "step1.p": "Learning letters, their articulation points and correct reading.",
    "step2.t": "Recitation",
    "step2.p": "Accurate reading from the Mushaf with mistakes corrected.",
    "step3.t": "Memorization & Tajweed",
    "step3.p": "Structured memorization applying the rules of Tajweed.",
    "step4.t": "Mastery & Review",
    "step4.p": "Regular review, reinforcing what's memorized and deeper Islamic studies.",
    "level.beginner": "Beginner",
    "level.basic": "Basics",
    "level.intermediate": "Intermediate",
    "level.advanced": "Advanced",
    "age1.t": "Introductory Stage",
    "age1.l1": "Learning letters & reading",
    "age1.l2": "Memorizing short surahs",
    "age1.l3": "Basic supplications & manners",
    "age2.t": "Intermediate Stage",
    "age2.l1": "Accurate recitation",
    "age2.l2": "Structured memorization & follow-up",
    "age2.l3": "Simplified Tajweed & stories of the Prophets",
    "age3.t": "Advanced Stage",
    "age3.l1": "Advanced memorization & review",
    "age3.l2": "Tajweed rules",
    "age3.l3": "Islamic studies & ethics",

    "why.eyebrow": "Why Us?",
    "why.title": "Why choose our platform?",
    "why1.t": "Age-appropriate curriculum",
    "why1.p": "Content and teaching style that respect the child's age and ability to absorb.",
    "why2.t": "Calm & safe environment",
    "why2.p": "A comfortable learning atmosphere that encourages children to learn with love and peace of mind.",
    "why3.t": "Continuous follow-up",
    "why3.p": "We keep parents informed of their child's level and progress in memorization and recitation.",
    "why4.t": "Qualified teachers",
    "why4.p": "Teachers who combine Islamic knowledge with the ability to work with children.",
    "why5.t": "Motivation & encouragement",
    "why5.p": "Motivation methods that keep children excited and consistent on their journey.",
    "why6.t": "Education and upbringing together",
    "why6.p": "We don't stop at memorization; we instill values and manners in the child's behavior.",

    "method.eyebrow": "Teaching Methodology",
    "method.title": "How do we teach, follow up and assess?",
    "m1.t": "Modeling & recitation",
    "m1.p": "The child listens to correct recitation and repeats it with the teacher until mastered.",
    "m2.t": "Continuous review",
    "m2.p": "A review schedule that reinforces what's memorized and prevents forgetting.",
    "m3.t": "Periodic assessment",
    "m3.p": "Simple, friendly tests that measure memorization, recitation and Tajweed.",
    "m4.t": "Motivation & rewards",
    "m4.p": "Certificates and symbolic gifts that encourage children to keep going and excel.",
    "report.title": "Student Level Report",
    "report.sample": "Illustrative sample",
    "report.memo": "Memorization",
    "report.recite": "Recitation",
    "report.tajweed": "Tajweed",
    "report.manners": "Commitment & conduct",

    "teachers.eyebrow": "Our Teachers",
    "teachers.title": "A select group of specialized teachers",
    "teachers.sub": "Meet our teachers, their experience and qualifications.",
    "t1.n": "Teacher's name",
    "t1.r": "Memorization & Tajweed",
    "t2.n": "Teacher's name",
    "t2.r": "Foundation & Recitation",
    "t3.n": "Teacher's name",
    "t3.r": "Islamic Studies & Ethics",
    "t.p": "Add the academic qualification and years of experience here (e.g. Ijazah, college graduate...).",

    "reviews.eyebrow": "Parent Reviews",
    "reviews.title": "What parents say",
    "rev1.p": "\"I noticed a great improvement in my son's recitation, and he now makes sure to review every day.\"",
    "rev1.n": "Student's parent",
    "rev1.c": "Memorization program",
    "rev2.p": "\"The teacher's approach is very kind, and my daughter now waits for the class and tells me stories of the Prophets.\"",
    "rev2.n": "Student's parent",
    "rev2.c": "Stories of the Prophets",
    "rev3.p": "\"Follow-up is regular and the reports are clear; I know exactly my son's level and what he needs.\"",
    "rev3.n": "Student's parent",
    "rev3.c": "Tajweed",

    "faq.eyebrow": "FAQ",
    "faq.title": "Got a question? We've got answers",
    "faq1.q": "What ages can join the platform?",
    "faq1.a": "We welcome children and teens from 5 to 17 years old, with programs and methods suited to each age group.",
    "faq2.q": "Can a child start if they can't read yet?",
    "faq2.a": "Yes. We start with the foundation stage: learning the letters and their articulation points, then correct reading.",
    "faq3.q": "How is my child's level determined?",
    "faq3.a": "We hold a simple, friendly assessment session at the start to understand the child's level and place them in the right stage.",
    "faq4.q": "How can I follow my child's progress?",
    "faq4.a": "We send periodic reports on memorization, recitation and Tajweed, and you can contact the teacher whenever needed.",
    "faq5.q": "How do I enroll, and what times are available?",
    "faq5.a": "Fill in the form below or message us on WhatsApp, and our team will contact you to set suitable times.",

    "reg.eyebrow": "Registration",
    "reg.title": "Start your child's journey with the Quran today",
    "reg.sub": "Fill in the details and our team will get back to you shortly.",
    "reg.perk1": "✔ An assessment session to determine the child's level",
    "reg.perk2": "✔ A curriculum suited to age and level",
    "reg.perk3": "✔ Follow-up and periodic reports for parents",
    "f.child": "Child's name",
    "f.child.ph": "Full name",
    "f.age": "Child's age",
    "f.age.ph": "From 5 to 17",
    "f.gender": "Gender",
    "f.choose": "Choose",
    "f.boy": "Boy",
    "f.girl": "Girl",
    "f.level": "Current level",
    "f.level1": "Beginner (doesn't know the letters)",
    "f.level2": "Reads with difficulty",
    "f.level3": "Reads well",
    "f.level4": "Has previous memorization",
    "f.program": "Preferred program",
    "f.program.choose": "Choose a program",
    "f.program.unsure": "Not sure, I need help",
    "f.parent": "Parent's name",
    "f.parent.ph": "Full name",
    "f.phone": "Phone / WhatsApp number",
    "f.notes": "Notes (optional)",
    "f.notes.ph": "Anything you'd like us to know",
    "f.submit": "Submit Registration",
    "f.wa": "Send details via WhatsApp",

    "contact.eyebrow": "Contact Us",
    "contact.title": "We're happy to answer your questions",
    "contact.phone": "Phone",
    "contact.wa": "WhatsApp",
    "contact.wa.v": "Message us directly",
    "contact.email": "Email",
    "contact.address": "Address",
    "contact.address.v": "Add the address here",

    "footer.tag": "Instilling the love of the Quran and Islamic values in our children.",
    "footer.rights": "All rights reserved",
  };

  const MSG = {
    ar: {
      docTitle: "منصة نور | تحفيظ القرآن الكريم وعلوم الدين للأطفال",
      required: "هذا الحقل مطلوب",
      age: "السن يجب أن يكون بين 5 و 17 سنة",
      phone: "من فضلك أدخل رقم هاتف صحيح",
      success: "تم استلام طلبك بنجاح! سيتواصل معك فريقنا قريبًا 🌙",
      langBtn: "EN",
      wa: {
        hello: "السلام عليكم، أرغب في تسجيل طفلي:",
        child: "اسم الطفل", age: "السن", gender: "النوع", level: "المستوى",
        program: "البرنامج", parent: "ولي الأمر", phone: "الهاتف", notes: "ملاحظات",
      },
    },
    en: {
      docTitle: "Noor Platform | Quran Memorization & Islamic Studies for Kids",
      required: "This field is required",
      age: "Age must be between 5 and 17",
      phone: "Please enter a valid phone number",
      success: "Your request has been received! Our team will contact you soon 🌙",
      langBtn: "عربي",
      wa: {
        hello: "Assalamu alaikum, I would like to enroll my child:",
        child: "Child's name", age: "Age", gender: "Gender", level: "Level",
        program: "Program", parent: "Parent", phone: "Phone", notes: "Notes",
      },
    },
  };

  // Cache original Arabic text/placeholders from the HTML
  const AR = {};
  $$("[data-i18n]").forEach((el) => { if (!(el.dataset.i18n in AR)) AR[el.dataset.i18n] = el.textContent.trim(); });
  const AR_PH = {};
  $$("[data-i18n-placeholder]").forEach((el) => { AR_PH[el.dataset.i18nPlaceholder] = el.getAttribute("placeholder"); });

  let currentLang = "ar";
  const langBtn = $("#langToggle");
  const success = $("#formSuccess");

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const dict = currentLang === "en" ? EN : AR;

    root.lang = currentLang;
    root.dir = currentLang === "en" ? "ltr" : "rtl";

    $$("[data-i18n]").forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (val !== undefined) el.textContent = val;
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = currentLang === "en" ? EN[key] : AR_PH[key];
      if (val !== undefined) el.setAttribute("placeholder", val);
    });

    document.title = MSG[currentLang].docTitle;
    langBtn.textContent = MSG[currentLang].langBtn;
    langBtn.setAttribute("aria-label", currentLang === "en" ? "التبديل إلى العربية" : "Switch to English");

    $$(".field.invalid").forEach((f) => validateField($("input, select", f)));
    if (!success.hidden) {
      $("#successText").textContent = MSG[currentLang].success;
      updateWaLink();
    }
    store.set("noor-lang", currentLang);
  }
  langBtn.addEventListener("click", () => setLang(currentLang === "ar" ? "en" : "ar"));

  /* =======================================================
     2) THEME (DARK MODE)
     ======================================================= */
  const themeBtn = $("#themeToggle");
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-pressed", String(theme === "dark"));
    store.set("noor-theme", theme);
  }
  themeBtn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

  /* =======================================================
     3) MOBILE MENU
     ======================================================= */
  const burger = $("#burger");
  const nav = $("#nav");
  function closeMenu() {
    nav.classList.remove("open");
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("a", nav).forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target)) closeMenu();
  });

  /* =======================================================
     4) HEADER SHADOW + ACTIVE LINK
     ======================================================= */
  const header = $("#header");
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 10), { passive: true });

  const navLinks = $$("a", nav);
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* =======================================================
     5) REVEAL ON SCROLL
     ======================================================= */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* =======================================================
     6) WHATSAPP LINKS
     ======================================================= */
  const waBase = `https://wa.me/${WHATSAPP_NUMBER}`;
  $$("[data-wa]").forEach((a) => { a.href = waBase; });

  const form = $("#regForm");

  function buildWaMessage() {
    const m = MSG[currentLang].wa;
    const val = (name) => (form.elements[name] ? form.elements[name].value.trim() : "");
    const label = (name) => {
      const el = form.elements[name];
      return el && el.selectedOptions && el.selectedOptions[0] ? el.selectedOptions[0].textContent.trim() : "";
    };
    return [
      m.hello,
      `• ${m.child}: ${lastData.childName}`,
      `• ${m.age}: ${lastData.childAge}`,
      `• ${m.gender}: ${lastData.gender}`,
      `• ${m.level}: ${lastData.level}`,
      `• ${m.program}: ${lastData.program}`,
      `• ${m.parent}: ${lastData.parentName}`,
      `• ${m.phone}: ${lastData.phone}`,
      lastData.notes ? `• ${m.notes}: ${lastData.notes}` : "",
    ].filter(Boolean).join("\n");
  }

  let lastData = null;
  let lastSelects = null; // store option keys so labels can be re-translated

  function updateWaLink() {
    if (!lastData) return;
    // Re-read select labels in the current language
    const pick = (id, value) => {
      const opt = $(`#${id} option[value="${value}"]`);
      return opt ? opt.textContent.trim() : value;
    };
    lastData.gender = pick("gender", lastSelects.gender);
    lastData.level = pick("level", lastSelects.level);
    lastData.program = pick("program", lastSelects.program);
    $("#waSend").href = `${waBase}?text=${encodeURIComponent(buildWaMessage())}`;
  }

  /* =======================================================
     7) REGISTRATION FORM
     ======================================================= */
  function validateField(input) {
    if (!input) return true;
    const field = input.closest(".field");
    const errorEl = $(".error", field);
    const msgs = MSG[currentLang];
    const value = input.value.trim();
    let message = "";

    if (input.required && !value) message = msgs.required;
    else if (input.name === "childAge" && value) {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 5 || n > 17) message = msgs.age;
    } else if (input.name === "phone" && value) {
      if (!/^\+?[0-9\s-]{8,15}$/.test(value)) message = msgs.phone;
    }

    field.classList.toggle("invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  $$("input, select", form).forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const inputs = $$("input, select", form);
    if (!inputs.map(validateField).every(Boolean)) {
      const firstBad = $(".field.invalid input, .field.invalid select", form);
      if (firstBad) firstBad.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());

    /* TODO: ربط النموذج بالسيرفر / Connect to your backend here, e.g.:
       fetch("https://your-api.example.com/register", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(data),
       });
       (أو استخدم خدمة نماذج مثل Formspree / Google Forms) */
    console.info("Registration data:", data);

    lastSelects = { gender: data.gender, level: data.level, program: data.program };
    lastData = {
      childName: data.childName.trim(),
      childAge: data.childAge,
      parentName: data.parentName.trim(),
      phone: data.phone.trim(),
      notes: (data.notes || "").trim(),
    };

    $("#successText").textContent = MSG[currentLang].success;
    success.hidden = false;
    updateWaLink();
    form.reset();
    $$(".field.invalid", form).forEach((f) => f.classList.remove("invalid"));
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* =======================================================
     8) INIT
     ======================================================= */
  $("#year").textContent = new Date().getFullYear();

  const savedTheme = store.get("noor-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  setLang(store.get("noor-lang") === "en" ? "en" : "ar");
})();