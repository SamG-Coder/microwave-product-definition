(() => {
  "use strict";

  const parts = [
    {
      id: 1,
      name: "Outer casing panels",
      group: "structure",
      system: "Enclosure / CMF",
      function: "Closes the appliance, protects users from internal components and carries the visible body finish.",
      spec: "Pre-painted steel top/side wrap with steel base and rear panels; RAL 1019 direction, 15–20 GU.",
      interfaces: "Chassis hard points, ventilation path, protective earth, rear service panel and four feet.",
      route: "Midea-nominated sheet-metal and coating supplier.",
      verification: "Gauge and grounding review; edge safety; corrosion; scratch; ΔE00; gloss and cosmetic limit samples.",
      low: 4.0, high: 6.1, target: 4.85,
      risk: "Medium", critical: false,
      warning: "Custom finish is permitted only after airflow, grounding and fire-enclosure review.",
      x: 55, y: 12
    },
    {
      id: 2,
      name: "Door assembly",
      group: "structure",
      system: "Door / Safety",
      function: "Provides user access while maintaining RF containment, mechanical retention and the child-resistant release.",
      spec: "Door frame, black-glass appearance, perforated RF screen, seals, hinges, latch features and recessed pull.",
      interfaces: "Cavity face, hinge mounts, latch heads, primary/secondary/monitor switches and front appearance gaps.",
      route: "Midea safety architecture with a custom exterior A-surface.",
      verification: "Door retention; abuse; drop; child-resistant operation; interlock timing; useful-life leakage and endurance.",
      low: 4.9, high: 7.6, target: 5.9,
      risk: "Controlled", critical: true,
      warning: "Safety-critical assembly. Geometry, screen, latch and seal substitutions require complete supplier and agency review.",
      x: 19, y: 53
    },
    {
      id: 3,
      name: "Control panel",
      group: "structure",
      system: "User interface",
      function: "Translates dial and touch input into controlled cooking commands and communicates status to the user.",
      spec: "Four-digit display, rotary encoder with press action, control PCB, smoked lens, fascia and 36 mm dial.",
      interfaces: "Mains-isolated control supply, relays, door status, lamp, turntable motor, fan and display window.",
      route: "Midea controls engineering plus custom fascia and dial suppliers.",
      verification: "ESD; abnormal input; relay life; standby power; software states; usability; display luminance and dial endurance.",
      low: 3.2, high: 5.5, target: 4.1,
      risk: "Medium", critical: false,
      warning: "Firmware requirements and failure states must be frozen before DVT tooling release.",
      x: 66, y: 55
    },
    {
      id: 4,
      name: "Cooking cavity",
      group: "structure",
      system: "Cavity / RF",
      function: "Contains food, supports the rotating system and forms the controlled electromagnetic cooking chamber.",
      spec: "20 L enamel-coated steel cavity using the selected Midea platform geometry and qualified seams.",
      interfaces: "Door choke, waveguide, stir/turntable system, lamp aperture, ventilation, chassis and grounding.",
      route: "Midea platform carryover; no independent geometry change.",
      verification: "RF leakage; field distribution; thermal rise; enamel adhesion; corrosion; cleaning and abnormal-operation tests.",
      low: 4.8, high: 7.1, target: 5.8,
      risk: "Controlled", critical: true,
      warning: "RF-critical construction. Cavity geometry, seams and apertures remain under Midea and certification control.",
      x: 48, y: 33
    },
    {
      id: 5,
      name: "Waveguide cover",
      group: "cooking",
      system: "RF feed",
      function: "Protects the waveguide opening from food contamination while allowing microwave energy into the cavity.",
      spec: "Platform-qualified mica dielectric sheet with controlled thickness, profile and mounting.",
      interfaces: "Cavity waveguide aperture, fasteners/tabs, cleaning zone and magnetron feed path.",
      route: "Midea-approved dielectric component source.",
      verification: "Dielectric grade; thickness; moisture; arcing; contamination endurance; fit and abnormal-operation testing.",
      low: 0.08, high: 0.16, target: 0.1,
      risk: "Controlled", critical: true,
      warning: "RF-critical material. Do not substitute generic mica without platform validation.",
      x: 82, y: 24
    },
    {
      id: 6,
      name: "Glass turntable",
      group: "cooking",
      system: "Food support",
      function: "Supports cookware and rotates the load to improve heating uniformity.",
      spec: "255 mm / 10 in tempered glass platter with molded drive feature and smooth cleanable rim.",
      interfaces: "Motor coupler, roller ring, cavity clearance and user handling.",
      route: "Midea-nominated tempered-glass supplier.",
      verification: "Thermal shock; impact; flatness; dimensional fit; food-contact evidence and cyclic dishwasher exposure if claimed.",
      low: 1.1, high: 1.75, target: 1.35,
      risk: "Low", critical: false,
      warning: "Final platter profile must match the selected Midea coupler and cavity envelope.",
      x: 43, y: 59
    },
    {
      id: 7,
      name: "Roller ring",
      group: "cooking",
      system: "Rotation support",
      function: "Supports the glass platter and keeps it level through repeated rotation cycles.",
      spec: "Three-wheel polymer support ring matched to the platform cavity floor.",
      interfaces: "Glass turntable underside, cavity floor track and motor coupler axis.",
      route: "Midea platform carryover.",
      verification: "Dimensional fit; heat aging; wheel wear; noise; load stability and migration/material compliance.",
      low: 0.32, high: 0.58, target: 0.42,
      risk: "Low", critical: false,
      warning: "Wheel material and height control acoustic performance and platter stability.",
      x: 44, y: 68
    },
    {
      id: 8,
      name: "Turntable motor",
      group: "cooking",
      system: "Rotation drive",
      function: "Rotates the food-support system at the platform-specified speed during cooking.",
      spec: "120 V synchronous geared motor with approved shaft, coupler, insulation and mounting.",
      interfaces: "Control relay, harness, chassis mount, drive coupler and cavity floor.",
      route: "Midea-approved motor source.",
      verification: "Speed; stall; insulation; temperature rise; endurance; acoustic signature and abnormal-operation behavior.",
      low: 0.62, high: 1.05, target: 0.78,
      risk: "Medium", critical: false,
      warning: "Motor torque, speed and insulation class must match the platform control and thermal design.",
      x: 43, y: 81
    },
    {
      id: 9,
      name: "Magnetron",
      group: "power",
      system: "RF generation",
      function: "Generates 2.45 GHz microwave energy for the specified 700 W cooking output.",
      spec: "Midea-approved magnetron matched to the high-voltage supply, waveguide, airflow and control duty cycle.",
      interfaces: "Waveguide flange, HV circuit, chassis ground, cooling duct and thermal protection.",
      route: "Midea-approved RF power set; no open-market substitution.",
      verification: "Output power; frequency; leakage margin; thermal rise; life; arcing; EMC and abnormal-operation tests.",
      low: 5.7, high: 9.2, target: 6.95,
      risk: "Controlled", critical: true,
      warning: "High-voltage RF source. Supplier-controlled, hazardous when energized and not field-serviceable by unqualified personnel.",
      x: 75, y: 33
    },
    {
      id: 10,
      name: "High-voltage transformer",
      group: "power",
      system: "HV power conversion",
      function: "Provides the platform-specific high-voltage and filament supplies required by the magnetron.",
      spec: "120 V / 60 Hz transformer sized and insulated for the selected 700 W output platform.",
      interfaces: "Mains switching, magnetron filament, HV rectifier set, chassis, thermal path and cooling airflow.",
      route: "Midea-approved high-voltage component set.",
      verification: "Dielectric strength; insulation system; temperature rise; short-circuit; input power; hum and endurance.",
      low: 4.6, high: 7.5, target: 5.7,
      risk: "Controlled", critical: true,
      warning: "Lethal-voltage component. Ratings, discharge procedures and construction are controlled by the OEM design.",
      x: 59, y: 82
    },
    {
      id: 11,
      name: "High-voltage capacitor",
      group: "power",
      system: "HV energy storage",
      function: "Forms part of the magnetron high-voltage supply and stores hazardous electrical energy.",
      spec: "Platform-rated safety-discharge capacitor with agency-recognized construction and mounting.",
      interfaces: "HV transformer, rectifier diode, magnetron circuit, bleeder function and chassis mounting.",
      route: "Midea-approved high-voltage component set.",
      verification: "Capacitance; loss; dielectric withstand; discharge behavior; temperature; life and fault testing.",
      low: 0.68, high: 1.2, target: 0.88,
      risk: "Controlled", critical: true,
      warning: "Can retain lethal charge after disconnection. No independent substitution or unqualified service.",
      x: 49, y: 84
    },
    {
      id: 12,
      name: "High-voltage diode",
      group: "power",
      system: "HV rectification",
      function: "Rectifies the high-voltage supply used by the magnetron power circuit.",
      spec: "Platform-qualified high-voltage rectifier assembly with controlled lead dress and insulation.",
      interfaces: "HV transformer, capacitor, chassis reference and harness routing.",
      route: "Midea-approved high-voltage component set.",
      verification: "Reverse withstand; forward behavior; insulation; lead retention; thermal cycling and fault testing.",
      low: 0.12, high: 0.28, target: 0.18,
      risk: "Controlled", critical: true,
      warning: "Lethal-voltage circuit component. Use only within the complete OEM-qualified HV set.",
      x: 68, y: 86
    },
    {
      id: 13,
      name: "Cooling fan assembly",
      group: "support",
      system: "Thermal management",
      function: "Moves air across the magnetron and power components while managing chassis and cavity temperatures.",
      spec: "Motor, blade and mounts qualified to the selected duct path and operating duty.",
      interfaces: "Rear/side vents, magnetron fins, transformer, control PCB, cavity exhaust and chassis mounts.",
      route: "Midea platform carryover with final airflow verification.",
      verification: "Airflow; blocked-vent condition; temperature rise; motor insulation; endurance; balance and ≤52 dBA acoustic target.",
      low: 0.82, high: 1.45, target: 1.05,
      risk: "Controlled", critical: true,
      warning: "Thermal-system component. Exterior vent styling cannot reduce qualified free area or alter the duct path.",
      x: 88, y: 42
    },
    {
      id: 14,
      name: "Interior lamp",
      group: "support",
      system: "Cavity illumination",
      function: "Illuminates food and the cavity during operation and door-open states defined by the control logic.",
      spec: "High-temperature lamp and holder assembly using the platform aperture and protective construction.",
      interfaces: "Control PCB, harness, cavity light aperture, thermal environment and service access.",
      route: "Midea-approved lighting source.",
      verification: "Temperature; dielectric strength; life; vibration; access protection and control-state validation.",
      low: 0.26, high: 0.62, target: 0.38,
      risk: "Medium", critical: false,
      warning: "Lamp aperture and shielding must preserve RF and user-access protection.",
      x: 59, y: 42
    },
    {
      id: 15,
      name: "Interlock switch assembly",
      group: "support",
      system: "Door safety",
      function: "Prevents microwave generation when access to the cavity is possible and monitors unsafe switch failure.",
      spec: "Primary, secondary and monitored safety functions with platform brackets, actuators and controlled timing.",
      interfaces: "Door latch heads, control/power circuit, fuse strategy, mounting bracket and cavity front.",
      route: "Midea safety architecture using approved switch sources.",
      verification: "Independent operation; sequence; monitor action; endurance; misalignment; single-fault and FDA/UL test conditions.",
      low: 0.62, high: 1.25, target: 0.82,
      risk: "Controlled", critical: true,
      warning: "Radiation-safety system. Bracket, switch, latch or timing changes require full safety reassessment.",
      x: 33, y: 60
    },
    {
      id: 16,
      name: "Power cord",
      group: "support",
      system: "Mains input",
      function: "Connects the appliance to a grounded 120 V branch circuit and maintains protective-earth continuity.",
      spec: "Grounded NEMA 5-15P cord set with strain relief, temperature rating and agency-recognized construction.",
      interfaces: "Line filter/fuse, chassis earth point, rear panel strain relief and packaging routing.",
      route: "Midea-approved US cord-set supplier.",
      verification: "Ground continuity; pull; flex; strain relief; dielectric; temperature and plug/cord recognition evidence.",
      low: 0.62, high: 1.05, target: 0.78,
      risk: "Medium", critical: false,
      warning: "Protective-earth termination and strain relief are safety-controlled production operations.",
      x: 88, y: 86
    },
    {
      id: 17,
      name: "Rubber feet",
      group: "structure",
      system: "Stability",
      function: "Supports the product, protects the counter and resists movement during door operation.",
      spec: "Four non-slip, non-marking elastomer feet with controlled height and retention.",
      interfaces: "Base panel, countertop, door pull load, ventilation clearance and packaging.",
      route: "Midea-nominated elastomer supplier.",
      verification: "Friction; pull stability; compression set; marking; migration; heat aging and retention.",
      low: 0.12, high: 0.3, target: 0.18,
      risk: "Low", critical: false,
      warning: "Foot friction and location contribute to child-resistant door pull-force stability.",
      x: 55, y: 93
    }
  ];

  const money = (value) => new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  }).format(value);

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const pad = (value) => String(value).padStart(2, "0");

  let selectedId = 1;
  let activeGroup = "all";
  let query = "";

  const list = $("[data-part-list]");
  const pins = $("[data-exploded-pins]");
  const matrix = $("[data-matrix-body]");
  const printRegister = $("[data-print-register]");

  function matches(part) {
    const groupMatch = activeGroup === "all" || part.group === activeGroup;
    const haystack = [
      part.name, part.system, part.function, part.spec,
      part.interfaces, part.route, part.verification, part.risk
    ].join(" ").toLowerCase();
    return groupMatch && (!query || haystack.includes(query));
  }

  function filteredParts() {
    return parts.filter(matches);
  }

  function renderList() {
    const visible = filteredParts();
    list.innerHTML = visible.map((part) => `
      <button type="button" class="assembly-list__item ${part.id === selectedId ? "is-active" : ""}" data-part-id="${part.id}" aria-pressed="${part.id === selectedId}">
        <span>${pad(part.id)}</span>
        <p><strong>${part.name}</strong><small>${part.system}</small></p>
        ${part.critical ? '<i aria-label="Controlled-system component">!</i>' : "<i></i>"}
      </button>
    `).join("");

    $("[data-result-count]").textContent = `${visible.length} shown`;
    $("[data-part-empty]").hidden = visible.length > 0;

    if (visible.length && !visible.some((part) => part.id === selectedId)) {
      selectedId = visible[0].id;
      selectPart(selectedId, false);
    }
  }

  function renderPins() {
    const visibleIds = new Set(filteredParts().map((part) => part.id));
    pins.innerHTML = parts.map((part) => `
      <button
        type="button"
        class="exploded-pin ${part.id === selectedId ? "is-active" : ""} ${part.critical ? "is-critical" : ""}"
        style="--x:${part.x}%;--y:${part.y}%"
        data-part-id="${part.id}"
        aria-label="${pad(part.id)} ${part.name}"
        aria-pressed="${part.id === selectedId}"
        ${visibleIds.has(part.id) ? "" : "hidden"}>
        ${pad(part.id)}
      </button>
    `).join("");
  }

  function selectPart(id, updateUrl = true) {
    const part = parts.find((candidate) => candidate.id === Number(id));
    if (!part) return;
    selectedId = part.id;

    $("[data-detail-id]").textContent = pad(part.id);
    $("[data-detail-system]").textContent = part.system;
    $("[data-detail-risk]").textContent = `${part.risk} risk`;
    $("[data-detail-risk]").dataset.risk = part.risk.toLowerCase();
    $("[data-detail-name]").textContent = part.name;
    $("[data-detail-function]").textContent = part.function;
    $("[data-detail-spec]").textContent = part.spec;
    $("[data-detail-interfaces]").textContent = part.interfaces;
    $("[data-detail-route]").textContent = part.route;
    $("[data-detail-verification]").textContent = part.verification;
    $("[data-detail-range]").textContent = `${money(part.low)}–${money(part.high)}`;
    $("[data-detail-target]").textContent = money(part.target);
    $("[data-detail-warning]").textContent = part.warning;
    $("[data-part-detail]").classList.toggle("is-critical", part.critical);

    $$(".assembly-list__item").forEach((button) => {
      const active = Number(button.dataset.partId) === part.id;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    $$(".exploded-pin").forEach((button) => {
      const active = Number(button.dataset.partId) === part.id;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (updateUrl) {
      history.replaceState(null, "", `#part-${pad(part.id)}`);
    }
  }

  function renderMatrix() {
    matrix.innerHTML = parts.map((part) => `
      <tr>
        <td>${pad(part.id)}</td>
        <td><strong>${part.name}</strong><small>${part.function}</small></td>
        <td>${part.system}</td>
        <td>${part.route}</td>
        <td><span class="risk-chip" data-risk="${part.risk.toLowerCase()}">${part.risk}</span></td>
        <td>${money(part.target)}</td>
        <td>${part.verification}</td>
      </tr>
    `).join("");
  }

  function renderPrintRegister() {
    printRegister.innerHTML = parts.map((part) => `
      <article class="print-part-record">
        <header>
          <span>${pad(part.id)}</span>
          <div><p>${part.system}</p><h3>${part.name}</h3></div>
          <strong>${money(part.target)}</strong>
        </header>
        <p>${part.function}</p>
        <dl>
          <div><dt>Specification</dt><dd>${part.spec}</dd></div>
          <div><dt>Interfaces</dt><dd>${part.interfaces}</dd></div>
          <div><dt>Route</dt><dd>${part.route}</dd></div>
          <div><dt>Evidence</dt><dd>${part.verification}</dd></div>
        </dl>
        ${part.critical ? `<footer>Controlled-system component · ${part.warning}</footer>` : ""}
      </article>
    `).join("");
  }

  function applyFilters() {
    renderList();
    renderPins();
    selectPart(selectedId, false);
  }

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-part-id]");
    if (button) selectPart(button.dataset.partId);
  });

  pins.addEventListener("click", (event) => {
    const button = event.target.closest("[data-part-id]");
    if (button) selectPart(button.dataset.partId);
  });

  $("[data-part-search]").addEventListener("input", (event) => {
    query = event.target.value.trim().toLowerCase();
    applyFilters();
  });

  $$(".explorer-filters [data-group]").forEach((button) => {
    button.addEventListener("click", () => {
      activeGroup = button.dataset.group;
      $$(".explorer-filters [data-group]").forEach((candidate) => {
        candidate.classList.toggle("is-active", candidate === button);
      });
      applyFilters();
    });
  });

  $$("[data-print]").forEach((button) => button.addEventListener("click", () => window.print()));

  const hashPart = Number(location.hash.match(/^#part-(\d{2})$/)?.[1]);
  if (parts.some((part) => part.id === hashPart)) selectedId = hashPart;

  renderList();
  renderPins();
  renderMatrix();
  renderPrintRegister();
  selectPart(selectedId, false);
})();
