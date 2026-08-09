// ========================================
// SISTEMA DE IDIOMAS (ES / EN)
// ========================================

const translations = {
    es: {
        "nav.about": "Sobre mí",
        "nav.skills": "Habilidades",
        "nav.projects": "Proyectos",
        "nav.contact": "Contacto",

        "cv.download": "Descargar CV",

        "hero.label": "DESARROLLADOR FULLSTACK",
        "hero.description": "Estudiante de Analista en Tecnologías de la Información orientado al desarrollo de software y aplicaciones web.",
        "hero.viewProjects": "Ver proyectos",

        "about.label": "CONOCEME",
        "about.heading": "Sobre mí",
        "about.whoTitle": "¿Quién soy?",
        "about.whoText": "Soy Rodrigo Avogadro, estudiante de segundo año de Analista en Tecnologías de la Información en la Universidad ORT, Uruguay. Desde temprana edad me ha fascinado la tecnología y cómo puede transformar la forma en que vivimos y trabajamos.",
        "about.doTitle": "¿A qué me dedico?",
        "about.doText": "Actualmente me encuentro enfocado en mi formación académica como Analista en TI, profundizando en programación orientada a objetos con C# sobre .NET, bases de datos SQL, y fundamentos de desarrollo web con HTML, CSS y JavaScript. Trabajo en proyectos académicos y personales para aplicar lo aprendido y seguir desarrollando mis habilidades técnicas.",
        "about.canTitle": "¿Qué puedo hacer?",
        "about.skill1": "Desarrollo de aplicaciones con C# y .NET",
        "about.skill2": "Desarrollo Frontend con HTML, CSS y JavaScript",
        "about.skill3": "Diseño y administración de bases de datos SQL Server",
        "about.skill4": "Programación Orientada a Objetos (POO)",
        "about.skill5": "Control de versiones con Git y GitHub",
        "about.skill6": "Análisis y resolución de problemas mediante lógica de programación",
        "about.skill7": "Arquitectura Web y comunicación Cliente–Servidor",
        "about.skill8": "Aprendizaje continuo y rápida adaptación a nuevas tecnologías",

        "skills.label": "MI STACK",
        "skills.heading": "Habilidades",
        "skills.tech": "Tecnologías",
        "skills.tools": "Herramientas",

        "projects.label": "MI TRABAJO",
        "projects.heading": "Proyectos",
        "projects.intro": "Una selección de proyectos académicos y personales donde aplico mis conocimientos de programación, desarrollo web y bases de datos.",
        "projects.type": "PROYECTO ACADÉMICO",
        "projects.p1.title": "Agencia de Viajes",
        "projects.p1.description": "Sistema de gestión con dos roles (administrador y cliente), manejo de destinos con control de cupos y estado, reservas con pago en dinero o millas, validación de tarjeta con algoritmo de Luhn e informe de ganancias.",
        "projects.visit": "Visitar",
        "projects.noDemo": "Sin demo",
        "projects.p2.title": "Gestión de Gastos Empresariales",
        "projects.p2.description": "Sistema con roles de Gerente y Empleado, pagos únicos y recurrentes, autorización por rol y arquitectura en capas (Dominio / Web). Incluye una app de consola que reutiliza la misma lógica de negocio.",
        "projects.wip.title": "Proyecto en desarrollo",
        "projects.wip.subtitle": "Actualizando pronto",

        "contact.label": "CONTACTO",
        "contact.heading": "¿Hablamos?",
        "contact.text": "Estoy abierto a nuevas oportunidades, proyectos y desafíos profesionales donde pueda seguir creciendo y aportar mis conocimientos.",
        "contact.sendEmail": "Enviar un email",

        "footer.madeBy": "Diseñado y desarrollado por mí."
    },

    en: {
        "nav.about": "About",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.contact": "Contact",

        "cv.download": "Download CV",

        "hero.label": "FULLSTACK DEVELOPER",
        "hero.description": "IT student focused on software development and web application design.",
        "hero.viewProjects": "View projects",

        "about.label": "GET TO KNOW ME",
        "about.heading": "About me",
        "about.whoTitle": "Who am I?",
        "about.whoText": "I'm Rodrigo Avogadro, a second-year IT Analyst student at Universidad ORT, Uruguay. I've been fascinated by technology from an early age and how it can transform the way we live and work.",
        "about.doTitle": "What do I do?",
        "about.doText": "I'm currently focused on my academic training as an IT Analyst, deepening my knowledge of object-oriented programming with C# on .NET, SQL databases, and web development fundamentals with HTML, CSS and JavaScript. I work on academic and personal projects to apply what I've learned and keep growing my technical skills.",
        "about.canTitle": "What can I do?",
        "about.skill1": "Application development with C# and .NET",
        "about.skill2": "Frontend development with HTML, CSS and JavaScript",
        "about.skill3": "SQL Server database design and administration",
        "about.skill4": "Object-Oriented Programming (OOP)",
        "about.skill5": "Version control with Git and GitHub",
        "about.skill6": "Problem analysis and resolution through programming logic",
        "about.skill7": "Web architecture and Client–Server communication",
        "about.skill8": "Continuous learning and fast adaptation to new technologies",

        "skills.label": "MY STACK",
        "skills.heading": "Skills",
        "skills.tech": "Technologies",
        "skills.tools": "Tools",

        "projects.label": "MY WORK",
        "projects.heading": "Projects",
        "projects.intro": "A selection of academic and personal projects where I apply my knowledge of programming, web development and databases.",
        "projects.type": "ACADEMIC PROJECT",
        "projects.p1.title": "Travel Agency",
        "projects.p1.description": "Management system with two roles (admin and customer), destination handling with slot and status control, bookings paid with cash or miles, card validation using the Luhn algorithm, and an earnings report.",
        "projects.visit": "Visit",
        "projects.noDemo": "No live demo",
        "projects.p2.title": "Business Expense Management",
        "projects.p2.description": "System with Manager and Employee roles, one-time and recurring payments, role-based authorization, and a layered architecture (Domain / Web). Includes a console app that reuses the same business logic.",
        "projects.wip.title": "Project in progress",
        "projects.wip.subtitle": "Updating soon",

        "contact.label": "CONTACT",
        "contact.heading": "Let's talk?",
        "contact.text": "I'm open to new opportunities, projects and professional challenges where I can keep growing and contribute my knowledge.",
        "contact.sendEmail": "Send an email",

        "footer.madeBy": "Designed and built by me."
    }
};

// Rutas del CV según el idioma
const cvPaths = {
    es: "assets/cv/Rodrigo_Avogadro_CV.pdf",
    en: "assets/cv/Rodrigo_Avogadro_Resume.pdf"
};

let currentLang = "es";

function setLanguage(lang) {
    currentLang = lang;

    // Recorre todos los elementos con data-i18n y actualiza su texto
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Actualiza el idioma del documento (accesibilidad y SEO)
    document.documentElement.lang = lang;

    // Actualiza los links de descarga del CV
    const cvLinkNav = document.getElementById("cv-link-nav");
    const cvLinkHero = document.getElementById("cv-link-hero");
    if (cvLinkNav) cvLinkNav.setAttribute("href", cvPaths[lang]);
    if (cvLinkHero) cvLinkHero.setAttribute("href", cvPaths[lang]);

    // Actualiza el estado visual de los botones de bandera
    const langSwitch = document.querySelector(".language-switch");
    const langButtons = document.querySelectorAll(".lang");

    langButtons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    if (lang === "es") {
        langButtons[0].classList.add("active");
        langSwitch.classList.remove("lang-en");
    } else {
        langButtons[1].classList.add("active");
        langSwitch.classList.add("lang-en");
    }
}

// Conectar los botones de bandera al cargar la página
document.addEventListener("DOMContentLoaded", function () {
    const langButtons = document.querySelectorAll(".lang");

    langButtons[0].addEventListener("click", function () {
        setLanguage("es");
    });

    langButtons[1].addEventListener("click", function () {
        setLanguage("en");
    });

    // Arranca en español por defecto
    setLanguage("es");
});