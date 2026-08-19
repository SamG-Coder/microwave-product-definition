(() => {
  "use strict";

  const bom = [
    { id: 1, name: "Outer casing panels", spec: "Pre-painted steel wrap, base and rear; custom Rev A CMF", route: "Midea nominated metalwork", note: "Custom finish / carryover hard points", low: 4.0, high: 6.1, target: 4.85, category: "design" },
    { id: 2, name: "Door assembly", spec: "Frame, black-glass appearance, mesh, seals, hinges and latch", route: "Midea safety architecture", note: "Custom A-surface; system validation", low: 4.9, high: 7.6, target: 5.9, category: "design" },
    { id: 3, name: "Control panel", spec: "Display, encoder, control PCB, fascia, lens and dial", route: "Midea controls + custom fascia", note: "Firmware and UI co-development", low: 3.2, high: 5.5, target: 4.1, category: "design" },
    { id: 4, name: "Cooking cavity", spec: "20 L enamel-coated steel cavity, platform geometry", route: "Midea platform carryover", note: "No independent geometry change", low: 4.8, high: 7.1, target: 5.8, category: "core" },
    { id: 5, name: "Waveguide cover", spec: "Platform-qualified mica dielectric sheet", route: "Midea approved source", note: "RF-system matched", low: 0.08, high: 0.16, target: 0.1, category: "core" },
    { id: 6, name: "Glass turntable", spec: "255 mm / 10 in tempered glass platter", route: "Midea nominated glass vendor", note: "Food-contact and impact evidence", low: 1.1, high: 1.75, target: 1.35, category: "core" },
    { id: 7, name: "Roller ring", spec: "Three-wheel turntable support ring", route: "Midea platform carryover", note: "Matched to cavity floor", low: 0.32, high: 0.58, target: 0.42, category: "core" },
    { id: 8, name: "Turntable motor", spec: "Synchronous geared motor and coupler", route: "Midea approved source", note: "Platform voltage and speed", low: 0.62, high: 1.05, target: 0.78, category: "core" },
    { id: 9, name: "Magnetron", spec: "2.45 GHz source sized for 700 W cooking output", route: "Midea-approved RF set", note: "No open-market substitution", low: 5.7, high: 9.2, target: 6.95, category: "core" },
    { id: 10, name: "High-voltage transformer", spec: "120 V / 60 Hz platform-specific transformer", route: "Midea-approved HV set", note: "Matched to magnetron and cooling", low: 4.6, high: 7.5, target: 5.7, category: "core" },
    { id: 11, name: "High-voltage capacitor", spec: "Platform-rated safety-discharge capacitor", route: "Midea-approved HV set", note: "Agency-recognized component", low: 0.68, high: 1.2, target: 0.88, category: "core" },
    { id: 12, name: "High-voltage diode", spec: "Platform-qualified rectifier assembly", route: "Midea-approved HV set", note: "Agency-recognized component", low: 0.12, high: 0.28, target: 0.18, category: "core" },
    { id: 13, name: "Cooling fan assembly", spec: "Motor, blade, mounts and approved airflow interface", route: "Midea platform carryover", note: "Thermal-system matched", low: 0.82, high: 1.45, target: 1.05, category: "core" },
    { id: 14, name: "Interior lamp", spec: "High-temperature lamp and holder assembly", route: "Midea approved source", note: "Accessible-life target by OEM", low: 0.26, high: 0.62, target: 0.38, category: "core" },
    { id: 15, name: "Interlock switch assembly", spec: "Primary, secondary and monitored safety function", route: "Midea safety architecture", note: "Safety-critical matched set", low: 0.62, high: 1.25, target: 0.82, category: "core" },
    { id: 16, name: "Power cord", spec: "Grounded NEMA 5-15P cord set and strain relief", route: "Midea approved source", note: "US agency-recognized", low: 0.62, high: 1.05, target: 0.78, category: "core" },
    { id: 17, name: "Rubber feet", spec: "Four non-slip, non-marking feet", route: "Midea nominated elastomer vendor", note: "Pull-force stability input", low: 0.12, high: 0.3, target: 0.18, category: "design" },
    { id: 18, name: "Wiring harness & connectors", spec: "Complete internal harness, terminals, sleeving and earth leads", route: "Midea harness supplier", note: "Production-completion line", low: 0.78, high: 1.5, target: 1.05, category: "completion" },
    { id: 19, name: "Protection & EMI set", spec: "Line fuse, thermal cut-outs, filter and grounding hardware", route: "Midea approved safety set", note: "Ratings fixed after compliance review", low: 0.78, high: 1.55, target: 1.05, category: "completion" },
    { id: 20, name: "Hardware, gaskets & labels", spec: "Fasteners, clips, edge protection, rating and caution labels", route: "Midea production supply", note: "Drawing-controlled kit", low: 0.58, high: 1.15, target: 0.78, category: "completion" },
    { id: 21, name: "Retail packaging", spec: "Carton, molded pulp/EPS decision, bag, manual and protection", route: "Midea nominated pack vendor", note: "ISTA-style validation allowance", low: 2.2, high: 4.1, target: 2.9, category: "completion" }
  ];

  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  });

  const integer = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
  });

  const select = (selector, root = document) => root.querySelector(selector);
  const selectAll = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = (value) => currency.format(value);

  function setupHeader() {
    const header = select("[data-site-header]");
    const toggle = select("[data-nav-toggle]");
    const nav = select("[data-site-nav]");
    const progress = select("[data-reading-progress]");

    if (!header) return;

    let queued = false;
    const updateScrollState = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      if (progress) progress.style.transform = `scaleX(${ratio})`;
      queued = false;
    };

    window.addEventListener("scroll", () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(updateScrollState);
    }, { passive: true });

    updateScrollState();

    if (toggle && nav) {
      const closeMenu = () => {
        header.classList.remove("is-menu-open");
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      };

      toggle.addEventListener("click", () => {
        const open = !header.classList.contains("is-menu-open");
        header.classList.toggle("is-menu-open", open);
        document.body.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", String(open));
      });

      selectAll("a", nav).forEach((link) => link.addEventListener("click", closeMenu));
      window.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
    }

    if ("IntersectionObserver" in window) {
      const links = new Map(
        selectAll('a[href^="#"]', nav).map((link) => [link.getAttribute("href").slice(1), link])
      );
      const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
      const observer = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        links.forEach((link) => link.classList.remove("is-active"));
        links.get(visible.target.id)?.classList.add("is-active");
      }, { rootMargin: "-20% 0px -68% 0px", threshold: [0.01, 0.2] });
      sections.forEach((section) => observer.observe(section));
    }
  }

  function setupBom() {
    const body = select("[data-bom-body]");
    if (!body) return;

    const search = select("[data-bom-search]");
    const filterButtons = selectAll("[data-bom-filter]");
    const empty = select("[data-bom-empty]");
    let activeFilter = "all";

    const render = () => {
      const query = (search?.value ?? "").trim().toLowerCase();
      const rows = bom.filter((part) => {
        const inCategory = activeFilter === "all" || part.category === activeFilter;
        const haystack = `${part.name} ${part.spec} ${part.route} ${part.note}`.toLowerCase();
        return inCategory && (!query || haystack.includes(query));
      });

      body.innerHTML = rows.map((part) => `
        <tr>
          <td>${String(part.id).padStart(2, "0")}</td>
          <td>
            <span class="bom-part">
              <strong>${part.name}</strong>
              <small>${part.spec}</small>
            </span>
          </td>
          <td>
            <span class="bom-route">
              <span>${part.route}</span>
              <small>${part.note}</small>
            </span>
          </td>
          <td class="bom-price">${money(part.low)}–${money(part.high)}</td>
          <td class="bom-price"><strong>${money(part.target)}</strong></td>
          <td><span class="evidence evidence--estimate">Estimate</span></td>
        </tr>
      `).join("");

      if (empty) empty.hidden = rows.length > 0;
    };

    const totalFor = (category) => bom
      .filter((part) => !category || part.category === category)
      .reduce((sum, part) => sum + part.target, 0);

    const total = select("[data-bom-total]");
    const core = select("[data-core-total]");
    const design = select("[data-design-total]");
    if (total) total.textContent = money(totalFor());
    if (core) core.textContent = money(totalFor("core"));
    if (design) design.textContent = money(totalFor("design"));

    search?.addEventListener("input", render);
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.bomFilter;
        filterButtons.forEach((candidate) => candidate.classList.toggle("is-active", candidate === button));
        render();
      });
    });

    render();
  }

  function setupCalculator() {
    const form = select("[data-cost-calculator]");
    if (!form) return;

    const fields = {
      volume: select("[data-volume]", form),
      logistics: select("[data-logistics]", form),
      brand: select("[data-brand-margin]", form),
      retail: select("[data-retail-margin]", form)
    };

    const scenarios = [
      { units: 2500, materialFactor: 1.15, conversion: 5.2, reserve: 4.2 },
      { units: 10000, materialFactor: 1.0, conversion: 4.4, reserve: 3.6 },
      { units: 50000, materialFactor: 0.92, conversion: 3.9, reserve: 3.1 }
    ];

    const baseMaterial = bom.reduce((sum, part) => sum + part.target, 0);
    const nre = 232000;
    const marketingPrice = (value) => Math.max(0.99, Math.ceil(value - 0.0001) - 0.01);

    const update = () => {
      const scenario = scenarios[Number(fields.volume.value)];
      const logistics = Number(fields.logistics.value);
      const brandMargin = Number(fields.brand.value) / 100;
      const retailMargin = Number(fields.retail.value) / 100;
      const material = baseMaterial * scenario.materialFactor;
      const exw = material + scenario.conversion + scenario.reserve;
      const landed = exw + logistics;
      const wholesale = marketingPrice(landed / (1 - brandMargin));
      const retail = marketingPrice(wholesale / (1 - retailMargin));
      const contribution = wholesale - landed;
      const breakEven = contribution > 0 ? Math.ceil(nre / contribution) : 0;
      const cashNeed = (landed * scenario.units) + nre;

      select("[data-volume-output]").textContent = `${integer.format(scenario.units)} units`;
      select("[data-logistics-output]").textContent = money(logistics);
      select("[data-brand-output]").textContent = `${(brandMargin * 100).toFixed(1)}%`;
      select("[data-retail-output]").textContent = `${(retailMargin * 100).toFixed(1)}%`;
      select("[data-wholesale-price]").textContent = money(wholesale);
      select("[data-retail-price]").textContent = money(retail);
      select("[data-material-cost]").textContent = money(material);
      select("[data-conversion-cost]").textContent = money(scenario.conversion);
      select("[data-reserve-cost]").textContent = money(scenario.reserve);
      select("[data-logistics-cost]").textContent = money(logistics);
      select("[data-landed-cost]").textContent = money(landed);
      select("[data-brand-contribution]").textContent = `${money(contribution)} / unit`;
      select("[data-break-even]").textContent = `${integer.format(breakEven)} units`;
      select("[data-cash-need]").textContent = cashNeed >= 1000000
        ? `${money(cashNeed / 1000000).replace(".00", "")}m`
        : `$${integer.format(Math.round(cashNeed / 1000))}k`;

      const materialBar = select("[data-material-bar]");
      const logisticsBar = select("[data-logistics-bar]");
      if (materialBar) materialBar.style.setProperty("--bar", `${(material / landed) * 100}%`);
      if (logisticsBar) logisticsBar.style.setProperty("--bar", `${(logistics / landed) * 100}%`);
    };

    Object.values(fields).forEach((field) => field?.addEventListener("input", update));
    form.addEventListener("reset", () => window.setTimeout(update, 0));
    update();
  }

  function setupUtilities() {
    select("[data-print]")?.addEventListener("click", () => window.print());
  }

  setupHeader();
  setupBom();
  setupCalculator();
  setupUtilities();
})();
