(function () {
  const PAYPAL_URL = (window.PAYPAL_DONATE_URL || "").trim();
  const AMOUNT_LINKS = window.PAYPAL_AMOUNT_LINKS || {};
  const donationsReady = PAYPAL_URL.length > 0;

  const amountDescriptions = {
    10: "$10 helps us share resources with one more person in the T1D community.",
    25: "$25 supports a creative project or event for the T1D community.",
    50: "$50 helps us create resources and reach more people in our community.",
    100: "$100 funds programs, outreach, and support for multiple families.",
  };

  function buildDonateUrl(amount) {
    const customLink = (AMOUNT_LINKS[amount] || "").trim();
    const baseUrl = customLink || PAYPAL_URL;
    const urlParts = baseUrl.split("?");
    const base = urlParts[0];
    const params = new URLSearchParams(urlParts[1] || "");

    if (!customLink) {
      params.set("amount", String(amount));
    }

    const query = params.toString();
    return query ? base + "?" + query : base;
  }

  function setExternalLink(link, href) {
    link.setAttribute("href", href);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  }

  function setSelectedAmount(amount) {
    const selectedAmount = document.getElementById("selected-amount");
    const amountDesc = document.getElementById("amount-desc");
    const donateAmountLink = document.getElementById("donate-amount-link");

    if (selectedAmount) {
      selectedAmount.textContent = "$" + amount;
    }
    if (amountDesc && amountDescriptions[amount]) {
      amountDesc.textContent = amountDescriptions[amount];
    }
    if (donateAmountLink && donationsReady) {
      setExternalLink(donateAmountLink, buildDonateUrl(amount));
    }
  }

  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  document.querySelectorAll(".donate-external, .main-donate-btn").forEach(function (link) {
    if (donationsReady) {
      setExternalLink(link, PAYPAL_URL);
    } else {
      link.setAttribute("href", "donate.html");
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });

  const amountBtns = document.querySelectorAll(".amount-btn");
  let currentAmount = "50";

  amountBtns.forEach(function (btn) {
    if (btn.classList.contains("active") && btn.dataset.amount) {
      currentAmount = btn.dataset.amount;
    }

    btn.addEventListener("click", function () {
      amountBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      currentAmount = btn.dataset.amount;
      setSelectedAmount(currentAmount);
    });
  });

  if (amountBtns.length) {
    setSelectedAmount(currentAmount);

    const donateAmountLink = document.getElementById("donate-amount-link");
    if (donateAmountLink && !donationsReady) {
      donateAmountLink.setAttribute("href", "donate.html");
      donateAmountLink.removeAttribute("target");
      donateAmountLink.removeAttribute("rel");
    }
  }

  const paypalNote = document.getElementById("paypal-setup-note");
  if (paypalNote) {
    paypalNote.hidden = donationsReady;
  }

  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const homeMain = document.querySelector(".page-main--home");
  if (homeMain) {
    const homeSections = homeMain.querySelectorAll(".home-section:not(.is-visible)");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      homeSections.forEach(function (section) {
        section.classList.add("is-visible");
      });
    } else {
      const revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      homeSections.forEach(function (section) {
        revealObserver.observe(section);
      });
    }
  }
})();
