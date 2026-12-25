/* Services, people and text. Prices are illustrative guides. */
window.DATA = {
  services: [
    { id:"checkup", name:"Check-up", text:"Examination, gum check and advice.", price:{GBP:45,INR:500},
      icon:"M10 10a10 10 0 1 0 14 14 10 10 0 0 0-14-14M24 24l10 10" },
    { id:"cleaning", name:"Cleaning", text:"Scale and polish to remove build-up.", price:{GBP:65,INR:1200},
      icon:"M20 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" },
    { id:"implants", name:"Implants", text:"A fixed replacement for a missing tooth.", price:{GBP:1900,INR:28000},
      icon:"M12 6h16l-3 8H15zM16 14l2 22h4l2-22M14 20h12M15 27h10" },
    { id:"ortho", name:"Orthodontics", text:"Braces and clear aligners.", price:{GBP:1800,INR:35000},
      icon:"M4 20h32M8 14h6v12H8zM17 14h6v12h-6zM26 14h6v12h-6z" },
    { id:"cosmetic", name:"Cosmetic", text:"Whitening, bonding and veneers.", price:{GBP:250,INR:6000},
      icon:"M6 14c6 18 22 18 28 0zM14 16v9M20 16v11M26 16v9" },
    { id:"emergency", name:"Emergency", text:"Pain, swelling or a broken tooth.", price:{GBP:80,INR:800},
      icon:"M15 5h10v10h10v10H25v10H15V25H5V15h10z" }
  ],
  dentists: [
    { initials:"A", name:"Dentist A (demo profile)", role:"General dentistry" },
    { initials:"B", name:"Dentist B (demo profile)", role:"Orthodontics" },
    { initials:"C", name:"Dentist C (demo profile)", role:"Implants and cosmetic" }
  ],
  reviews: [
    "Sample text: booking was quick and the visit ran on time.",
    "Sample text: the treatment and costs were explained clearly.",
    "Sample text: I felt at ease, even as a nervous patient."
  ],
  faqs: [
    ["How do I book?","Use the form on this page, or call or message the clinic."],
    ["What if I have severe pain?","Phone the clinic. For facial swelling that affects breathing or swallowing, go to emergency care immediately."],
    ["Can I change my appointment?","Contact the clinic with your booking reference."],
    ["Are these prices final?","No. They are guide prices; confirm with the clinic after an examination."]
  ]
};
