/* Renders config and data into the page. */
(function () {
  const C = window.CONFIG, D = window.DATA;
  const $ = id => document.getElementById(id);
  const money = n => new Intl.NumberFormat(C.locale, { style:"currency", currency:C.currency, maximumFractionDigits:0 }).format(n);
  const tel = C.phone.replace(/\s/g, "");
  const links = { call:"tel:"+tel, wa:"https://wa.me/"+C.whatsapp, email:"mailto:"+C.email };

  document.documentElement.lang = C.locale;
  document.querySelectorAll("[data-c]").forEach(el => el.textContent = C[el.dataset.c]);
  document.querySelectorAll("[data-link]").forEach(el => el.href = links[el.dataset.link]);
  document.title = `${C.name}, ${C.city} | Thoughtful dental care`;
  document.querySelector('meta[property="og:title"]').content = `${C.name} | Thoughtful dental care in ${C.city}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = `A calm, contemporary dental studio in ${C.city}. Explore everyday, cosmetic and emergency care, guide fees and appointment availability.`;
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const serviceMarks = { checkup:"⌕", cleaning:"✳", implants:"◉", ortho:"⌁", cosmetic:"✧", emergency:"+" };
  $("service-list").innerHTML = D.services.map((s, i) => `<article class="service-card">
    <div class="service-card-top"><span class="service-icon" aria-hidden="true">${serviceMarks[s.id] || "✳"}</span><span class="service-index">0${i + 1}</span></div>
    <h3>${s.name}</h3><p>${s.text}</p><a href="#book" data-service="${s.id}" aria-label="Book ${s.name}">Explore care <span aria-hidden="true">↗</span></a></article>`).join("");
  document.querySelectorAll("[data-service]").forEach(a =>
    a.addEventListener("click", () => { $("service").value = a.dataset.service; }));
  $("price-list").innerHTML = D.services.map(s => `<tr><td>${s.name}</td><td>${money(s.price[C.currency])}</td></tr>`).join("");
  $("faq-list").innerHTML = D.faqs.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");

  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  $("hours").innerHTML = [1,2,3,4,5,6,0].map(i =>
    `<dt>${dayNames[i]}</dt><dd>${i && C.hours[i] ? C.hours[i].join(" to ") : "Closed"}</dd>`).join("");

  const next = window.Booking.next(3);
  if (!next.length) $("next-slots").textContent = "Please call for availability.";
  next.forEach(s => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn ghost"; b.textContent = s.text;
    b.onclick = () => window.Booking.preset(s.d, s.t);
    $("next-slots").append(b);
  });

  // Structured data for search engines, built from config
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context":"https://schema.org", "@type":"Dentist", name:C.name, telephone:C.phone, email:C.email,
    description:`Thoughtful dental care in ${C.city}.`,
    address:{ "@type":"PostalAddress", streetAddress:C.address, addressLocality:C.city, addressCountry:C.country },
    openingHoursSpecification: Object.entries(C.hours).filter(([i,h]) => h && +i).map(([i,h]) =>
      ({ "@type":"OpeningHoursSpecification", dayOfWeek:dayNames[i], opens:h[0], closes:h[1] }))
  });
  document.head.append(ld);
})();
