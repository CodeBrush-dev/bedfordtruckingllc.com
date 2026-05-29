// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.bedfordtruckingllc.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.bedfordtruckingllc.com/","title_tag":"Bedford trucking, excavating services Bedford | Bedford Trucking","meta_description":"Licensed contractor Bedford for gravel driveways, grading, driveway repair, snow plowing, topsoil services, fill dirt and erosion control in Bedford, VA."},{"page_url":"https://www.bedfordtruckingllc.com/blank-1","title_tag":"Gravel driveways Bedford, driveway repair Bedford | Bedford","meta_description":"Bedford Trucking & Grading LLC specializes in gravel driveways Bedford, driveway repair Bedford and grading contractors Bedford for homeowners and land owners."},{"page_url":"https://www.bedfordtruckingllc.com/blank-3","title_tag":"Topsoil services Bedford, fill dirt Bedford | Bedford Trucking","meta_description":"Products and materials from Bedford Trucking: gravel, topsoil services Bedford, fill dirt Bedford and supplies for driveway repair and erosion control Bedford."},{"page_url":"https://www.bedfordtruckingllc.com/blank-4","title_tag":"Snow plowing Bedford, excavating services Bedford | Bedford","meta_description":"Contact a licensed contractor Bedford for snow plowing Bedford, excavating services Bedford, gravel driveways and grading contractors Bedford at Bedford Trucking."},{"page_url":"https://www.bedfordtruckingllc.com/portfolio","title_tag":"Grading contractors Bedford, erosion control Bedford | Bedford","meta_description":"View Bedford Trucking & Grading LLC portfolio: grading contractors Bedford, gravel driveways, driveway repair Bedford and erosion control Bedford projects."},{"page_url":"https://www.bedfordtruckingllc.com/facebook.com/BedfordTruckingLLC","title_tag":"Bedford trucking services in Bedford VA | Bedford Trucking","meta_description":"Follow Bedford Trucking LLC for updates on Bedford trucking, gravel driveways Bedford, excavating services Bedford, driveway repair and snow plowing Bedford."}],"keywords":["Bedford trucking","gravel driveways Bedford","excavating services Bedford","grading contractors Bedford","snow plowing Bedford","topsoil services Bedford","fill dirt Bedford","driveway repair Bedford","erosion control Bedford","licensed contractor Bedford"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.bedfordtruckingllc.com/#localbusiness",
  "name": "Bedford Trucking & Grading LLC",
  "url": "https://www.bedfordtruckingllc.com/",
  "image": [
    "https://static.wixstatic.com/media/82a769_5ea4c9689bac4b3197ca087d1bec4fba~mv2.png/v1/fill/w_82,h_60,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Dumptruckimage.png",
    "https://static.wixstatic.com/media/82a769_17546c7bd13b4dc3a28be04804901b3a~mv2.jpg/v1/fill/w_147,h_95,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/82a769_17546c7bd13b4dc3a28be04804901b3a~mv2.jpg",
    "https://static.wixstatic.com/media/82a769_091f0700714d4cf481d9431c9f0a6f31~mv2.jpg/v1/fill/w_56,h_75,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/82a769_091f0700714d4cf481d9431c9f0a6f31~mv2.jpg",
    "https://static.wixstatic.com/media/82a769_ccf502c7c05847d09ed7a50f08517b3f~mv2.jpg/v1/fill/w_56,h_75,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/82a769_ccf502c7c05847d09ed7a50f08517b3f~mv2.jpg"
  ],
  "description": "Bedford Trucking & Grading LLC is a licensed and insured Class A contractor in Bedford, VA specializing in gravel driveway installation and repair, grading, excavating, snow plowing, topsoil, fill dirt, and gravel spreading and tailgating.",
  "telephone": "+1-540-581-9273",
  "email": "mailto:kchamberlin87@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2478 Moneta Rd",
    "addressLocality": "Bedford",
    "addressRegion": "VA",
    "postalCode": "24523",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "2478 Moneta Rd",
      "addressLocality": "Bedford",
      "addressRegion": "VA",
      "postalCode": "24523",
      "addressCountry": "US"
    }
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Bedford, Virginia"
  },
  "foundingDate": "2022",
  "founder": {
    "@type": "Person",
    "name": "Kyle Chamberlin"
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": "mailto:kchamberlin87@gmail.com",
      "telephone": "+1-540-581-9273",
      "areaServed": "US"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "10:00",
      "closes": "14:00"
    }
  ],
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Bedford Trucking & Grading LLC Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Gravel Spreading and Tailgating",
          "description": "Spreading and tailgating gravel for touch-up work or new driveway and property projects."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Grading, Excavating, and Snow Plowing",
          "description": "Grading, excavating, snow plowing, driveway installation and repair, erosion control, downspout lines, and site preparation."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Topsoil and Fill Dirt",
          "description": "Supply of topsoil and fill dirt, providing quality products from local businesses."
        }
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
