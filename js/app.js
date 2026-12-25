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
  document.title = `${C.name}, ${C.city} | Book an appointment (concept demo)`;
  document.querySelector('meta[property="og:title"]').content = C.name + " (concept demo)";

  $("service-list").innerHTML = D.services.map(s => `<article class="card${s.id === "emergency" ? " urgent" : ""}">
    <svg viewBox="0 0 40 40" aria-hidden="true"><path d="${s.icon}"/></svg><h3>${s.name}</h3><p>${s.text}</p></article>`).join("");
  $("dentist-list").innerHTML = D.dentists.map(p => `<article class="card">
    <div class="avatar" aria-hidden="true">${p.initials}</div><h3>${p.name}</h3><p>${p.role}</p></article>`).join("");
  $("review-list").innerHTML = D.reviews.map(r => `<blockquote>${r}</blockquote>`).join("");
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
    description:"Concept demo of a fictional dental clinic.",
    address:{ "@type":"PostalAddress", streetAddress:C.address, addressLocality:C.city, addressCountry:C.country },
    openingHoursSpecification: Object.entries(C.hours).filter(([i,h]) => h && +i).map(([i,h]) =>
      ({ "@type":"OpeningHoursSpecification", dayOfWeek:dayNames[i], opens:h[0], closes:h[1] }))
  });
  document.head.append(ld);
})();
