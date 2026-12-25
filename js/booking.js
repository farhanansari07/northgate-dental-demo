/* Booking logic. Nothing is stored or sent anywhere. */
(function () {
  const C = window.CONFIG, D = window.DATA;
  const $ = id => document.getElementById(id);
  const toMin = t => { const [h,m] = t.split(":").map(Number); return h*60+m; };
  const toTime = n => String(Math.floor(n/60)).padStart(2,"0") + ":" + String(n%60).padStart(2,"0");
  const label = d => d.toLocaleDateString(C.locale, { weekday:"short", day:"numeric", month:"short" });

  // Future slots for one date (visitor's device time)
  function slotsFor(date) {
    const md = String(date.getMonth()+1).padStart(2,"0") + "-" + String(date.getDate()).padStart(2,"0");
    if ((C.closedDates || []).includes(md)) return [];   // public holiday / clinic closure
    const h = C.hours[date.getDay()];
    if (!h || date.getDay() === 0) return [];   // always closed Sundays
    const out = [], now = new Date();
    for (let m = toMin(h[0]); m + C.slotMinutes <= toMin(h[1]); m += C.slotMinutes) {
      const when = new Date(date); when.setHours(0, m, 0, 0);
      if (when > now) out.push(toTime(m));
    }
    return out;
  }
  // Open days within the next 14 days, today included
  function openDays() {
    const t = new Date(), out = [];
    for (let i = 0; i < 14; i++) {
      const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
      if (slotsFor(d).length) out.push(d);
    }
    return out;
  }

  const form = $("booking"), service = $("service"), date = $("date"), slots = $("slots"), done = $("done");
  let days = [];

  function showSlots(selected) {
    const d = days[date.value];
    slots.innerHTML = d ? slotsFor(d).map(t =>
      `<label><input type="radio" name="time" value="${t}"${t===selected?" checked":""}><span>${t}</span></label>`).join("")
      : "Choose a date to see times.";
  }
  function fill() {
    days = openDays();
    service.innerHTML = '<option value="">Choose a service</option>' +
      D.services.map(s => `<option value="${s.id}">${s.name}</option>`).join("");
    date.innerHTML = '<option value="">Choose a date</option>' +
      days.map((d,i) => `<option value="${i}">${label(d)}</option>`).join("");
    showSlots();
  }
  function setError(id, msg) {
    $(id+"-err").textContent = msg;
    const el = $(id); if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("name").value.trim();
    const phone = $("phone").value.replace(/[\s()-]/g, "");
    const d = days[date.value];
    const picked = form.querySelector('input[name="time"]:checked');
    const time = picked && d && slotsFor(d).includes(picked.value) ? picked.value : "";
    const errors = {
      service: service.value ? "" : "Choose a service.",
      date: d ? "" : "Choose a date.",
      time: time ? "" : "Choose an available time.",
      name: name.length >= 2 ? "" : "Enter your name (at least 2 characters).",
      phone: new RegExp(C.phonePattern).test(phone) ? "" : "Enter a valid phone number, like " + C.phone + "."
    };
    Object.entries(errors).forEach(([k,v]) => setError(k, v));
    const bad = Object.keys(errors).find(k => errors[k]);
    if (bad) { ($(bad) || slots.querySelector("input") || date).focus(); return; }

    const ref = "NG-" + Math.random().toString(36).slice(2,8).toUpperCase();
    const svc = D.services.find(s => s.id === service.value).name;
    const msg = `Hello ${C.name}, I'd like ${svc} on ${label(d)} at ${time}. Name: ${name}. Phone: ${phone}. Ref: ${ref}`;
    done.innerHTML = `<h3>Demo booking complete</h3><p><b></b></p><p>Reference: <b>${ref}</b></p>
      <p>Nothing has been sent or reserved. To request this time, contact the clinic:</p>
      <p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a>
      <a class="btn ghost" href="tel:${C.phone.replace(/\s/g,"")}">Call ${C.phone}</a></p>
      <button type="button" class="btn ghost" id="again">Book another</button>`;
    done.querySelector("p b").textContent = `${svc}, ${label(d)} at ${time}, for ${name}`; // safe: no HTML from input
    form.hidden = true; done.hidden = false; done.focus();
    $("again").onclick = () => { form.reset(); fill(); done.hidden = true; form.hidden = false; service.focus(); };
  });
  date.addEventListener("change", () => showSlots());
  fill();

  // Used by the hero "next available" buttons
  window.Booking = {
    next(count) {
      return openDays().flatMap(d => slotsFor(d).map(t => ({ d, t, text: `${label(d)} at ${t}` }))).slice(0, count);
    },
    preset(d, t) {
      form.hidden = false; done.hidden = true;
      const i = days.findIndex(x => x.getTime() === d.getTime());
      if (i < 0) return;
      date.value = i; showSlots(t);
      $("book").scrollIntoView(); service.focus({ preventScroll:true });
    }
  };
})();
