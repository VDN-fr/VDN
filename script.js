const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.querySelector(".hero")?.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${i * 100}ms`;
});

// Gestion de la soumission du formulaire pour ouvrir Gmail / le client mail
document.querySelector("#contact-form")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const formulaire = e.target;

  const nom = formulaire.querySelector('[name="nom"]').value;
  const email = formulaire.querySelector('[name="email"]').value;
  const telephone = formulaire.querySelector('[name="telephone"]').value;
  const projet = formulaire.querySelector('[name="projet"]').value;
  const message = formulaire.querySelector('[name="message"]').value;

  const sujet = encodeURIComponent("Nouvelle demande VDN - " + projet);

  const contenu = encodeURIComponent(
    "Nouvelle demande depuis le site VDN\n\n" +
    "Nom : " + nom + "\n" +
    "Email : " + email + "\n" +
    "Téléphone : " + telephone + "\n" +
    "Projet : " + projet + "\n\n" +
    "Message :\n" + message
  );

  window.location.href =
    "mailto:vdn.contact.1@gmail.com?subject=" + sujet + "&body=" + contenu;
});