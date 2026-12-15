const CONTACT_CONFIG = {
    whatsappNumber: "5542988681924",

    getEmail() {
        return ["fabinhacris17", "gmail.com"].join("@");
    }
};

const TRANSLATIONS = {

    // ==========================================
    // PORTUGUÊS
    // ==========================================
    pt: {

        nav_home: "Início",
        nav_services: "Serviços",
        nav_portfolio: "Portfólio",
        nav_about: "Sobre",
        nav_contact: "Contato",

        hero_badge: "DESENVOLVIMENTO WEB • TECNOLOGIA • DEVOPS",
        hero_title: "Tecnologia e soluções digitais para levar suas ideias mais longe.",
        hero_subtitle: "Desenvolvemos experiências digitais modernas, sites e soluções tecnológicas com foco em funcionalidade, desempenho e evolução.",
        hero_cta_primary: "Solicitar Proposta",
        hero_cta_secondary: "Conhecer Soluções",

        axioma_badge: "NOSSA IDENTIDADE",
        axioma_title: "Sobre a Axioma Systems",
        axioma_p1: "A Axioma Systems nasceu da vontade de transformar conhecimento, criatividade e tecnologia em soluções digitais que gerem valor.",
        axioma_p2: "Nosso propósito é ir além de criar páginas bonitas. Buscamos desenvolver experiências modernas, funcionais e confiáveis, considerando estrutura, desempenho e possibilidades de crescimento.",
        axioma_p3: "Tecnologia com propósito, estrutura e visão de futuro.",

        services_title: "Soluções para o Seu Negócio",
        services_desc: "Tecnologia, funcionalidade e soluções pensadas para cada necessidade.",

        srv1_title: "Sites & Aplicações Web",
        srv1_desc: "Sites e aplicações responsivas, com design moderno, navegação intuitiva e adaptação para diferentes dispositivos.",

        srv2_title: "Automação & Integrações",
        srv2_desc: "Soluções para simplificar tarefas, organizar processos e explorar possibilidades de automação digital.",

        srv3_title: "Hospedagem & Tecnologia",
        srv3_desc: "Publicação e hospedagem de sites, organização de projetos e soluções para manter sua presença digital acessível.",

        portfolio_title: "Projetos & Desenvolvimento",
        portfolio_desc: "Projetos próprios e estudos práticos que representam nossa evolução e aplicação de conhecimentos.",

        tag_web: "Web & UI",
        proj1_title: "Desenvolvimento Web",
        proj1_desc: "Criação de interfaces e páginas responsivas, com atenção à experiência do usuário e organização do código.",

        tag_python: "Python & JavaScript",
        proj2_title: "Programação & Automação",
        proj2_desc: "Estudos e projetos práticos para desenvolver lógica, resolver problemas e explorar possibilidades de automação.",

        tag_devops: "GitHub & Infraestrutura",
        proj3_title: "Versionamento & Publicação",
        proj3_desc: "Organização de repositórios, controle de versões, hospedagem e publicação de projetos web.",

        about_badge: "QUEM ESTÁ POR TRÁS DA AXIOMA",
        about_title: "Prazer, sou Fabiana.",

        about_p1: "Meu nome é Fabiana, desenvolvedora web em constante evolução e apaixonada por tecnologia. Minha trajetória na programação vem sendo construída por meio de estudos contínuos e projetos próprios, nos quais transformo conhecimento em prática.",

        about_p2: "Trabalho com Python, JavaScript, HTML e CSS, além de utilizar Git e GitHub para versionamento e organização de projetos. Também tenho experiência prática com hospedagem e publicação de sites.",

        about_p3: "Meu interesse vai além da criação de interfaces. Quero compreender cada etapa que faz uma aplicação funcionar, desde seu desenvolvimento até sua publicação, infraestrutura e automação. Por isso, direciono meus estudos para a Engenharia DevOps.",

        about_p4: "Fora da programação, o esporte faz parte da minha rotina. O futsal e a atividade física reforçam valores que levo para minha vida: disciplina, foco, trabalho em equipe e persistência.",

        skills_title: "Conhecimentos e ferramentas",
        skill_hosting: "Hospedagem de sites",
        about_quote: "Aprender, construir, evoluir. Cada projeto é uma nova oportunidade.",

        contact_title: "Vamos tirar seu projeto do papel?",
        contact_desc: "Escolha o canal mais rápido para falar comigo e conte o que você precisa desenvolver.",

        wa_cta: "Chamar no WhatsApp →",
        wa_msg: "Olá Fabiana! Vi o site da Axioma Systems e gostaria de conversar sobre um projeto.",

        email_label: "E-mail direto",
        email_cta: "Atendimento por e-mail",
        send_direct_email: "Abrir aplicativo de e-mail →",

        opt_web: "Site ou Aplicação Web",
        opt_devops: "Automação ou Soluções DevOps",
        opt_consulting: "Diagnóstico / Consultoria",

        form_name: "Seu nome",
        form_email: "Seu e-mail",
        form_message: "Conte um pouco sobre seu projeto.",
        form_submit: "Enviar Mensagem",

        form_sending: "Enviando mensagem...",
        form_success: "Mensagem enviada com sucesso! Entrarei em contato em breve.",
        form_error: "Ocorreu um erro ao enviar. Tente novamente ou chame no WhatsApp.",

        footer_rights: "Todos os direitos reservados."
    },

    // ==========================================
    // INGLÊS
    // ==========================================
    en: {

        nav_home: "Home",
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_about: "About",
        nav_contact: "Contact",

        hero_badge: "WEB DEVELOPMENT • TECHNOLOGY • DEVOPS",
        hero_title: "Technology and digital solutions to take your ideas further.",
        hero_subtitle: "We build modern digital experiences, websites, and technological solutions focused on functionality, performance, and growth.",
        hero_cta_primary: "Request a Quote",
        hero_cta_secondary: "Explore Solutions",

        axioma_badge: "OUR IDENTITY",
        axioma_title: "About Axioma Systems",
        axioma_p1: "Axioma Systems was born from the drive to turn knowledge, creativity, and technology into digital solutions that create real value.",
        axioma_p2: "Our purpose goes beyond creating good-looking pages. We aim to build modern, functional, and reliable experiences with solid structure, performance, and scalability.",
        axioma_p3: "Technology with purpose, structure, and a vision for the future.",

        services_title: "Solutions for Your Business",
        services_desc: "Technology, functionality, and solutions tailored to every need.",

        srv1_title: "Websites & Web Applications",
        srv1_desc: "Responsive websites and applications with modern design, intuitive navigation, and seamless adaptation across devices.",

        srv2_title: "Automation & Integrations",
        srv2_desc: "Solutions to simplify tasks, organize workflows, and unlock digital automation possibilities.",

        srv3_title: "Hosting & Technology",
        srv3_desc: "Website deployment and hosting, project organization, and solutions to keep your digital presence online and accessible.",

        portfolio_title: "Projects & Development",
        portfolio_desc: "Personal projects and practical studies that represent our growth and hands-on knowledge.",

        tag_web: "Web & UI",
        proj1_title: "Web Development",
        proj1_desc: "Building responsive interfaces and pages with strong attention to user experience and clean code structure.",

        tag_python: "Python & JavaScript",
        proj2_title: "Programming & Automation",
        proj2_desc: "Practical studies and projects focused on logic, problem-solving, and automation workflows.",

        tag_devops: "GitHub & Infrastructure",
        proj3_title: "Version Control & Deployment",
        proj3_desc: "Repository organization, version control, hosting, and deployment of web projects.",

        about_badge: "WHO IS BEHIND AXIOMA",
        about_title: "Nice to meet you, I'm Fabiana.",

        about_p1: "My name is Fabiana, a continuously evolving web developer passionate about technology. My programming journey is built through ongoing study and personal projects where I turn knowledge into practice.",

        about_p2: "I work with Python, JavaScript, HTML, and CSS, along with Git and GitHub for version control and project organization. I also have hands-on experience with website hosting and deployment.",

        about_p3: "My interest goes beyond building interfaces. I want to understand every stage that makes an application work—from development to deployment, infrastructure, and automation—which is why I am directing my studies toward DevOps Engineering.",

        about_p4: "Outside of coding, sports are part of my daily routine. Futsal and physical training reinforce values I carry into my work: discipline, focus, teamwork, and persistence.",

        skills_title: "Skills and tools",
        skill_hosting: "Website hosting",
        about_quote: "Learn, build, evolve. Every project is a new opportunity.",

        contact_title: "Ready to bring your project to life?",
        contact_desc: "Choose the fastest way to reach out and tell me what you need to build.",

        wa_cta: "Chat on WhatsApp →",
        wa_msg: "Hi Fabiana! I saw the Axioma Systems website and would like to talk about a project.",

        email_label: "Direct email",
        email_cta: "Email support",
        send_direct_email: "Open email app →",

        opt_web: "Website or Web Application",
        opt_devops: "Automation or DevOps Solutions",
        opt_consulting: "Technical Review / Consulting",

        form_name: "Your name",
        form_email: "Your email",
        form_message: "Tell me a bit about your project.",
        form_submit: "Send Message",

        form_sending: "Sending message...",
        form_success: "Message sent successfully! I will get in touch soon.",
        form_error: "Something went wrong while sending. Please try again or reach out on WhatsApp.",

        footer_rights: "All rights reserved."
    },

    // ==========================================
    // ESPANHOL
    // ==========================================
    es: {

        nav_home: "Inicio",
        nav_services: "Servicios",
        nav_portfolio: "Portafolio",
        nav_about: "Sobre mí",
        nav_contact: "Contacto",

        hero_badge: "DESARROLLO WEB • TECNOLOGÍA • DEVOPS",
        hero_title: "Tecnología y soluciones digitales para llevar tus ideas más lejos.",
        hero_subtitle: "Desarrollamos experiencias digitales modernas, sitios web y soluciones tecnológicas enfocadas en funcionalidad, rendimiento y evolución.",
        hero_cta_primary: "Solicitar Propuesta",
        hero_cta_secondary: "Conocer Soluciones",

        axioma_badge: "NUESTRA IDENTIDAD",
        axioma_title: "Sobre Axioma Systems",
        axioma_p1: "Axioma Systems nació del deseo de transformar conocimiento, creatividad y tecnología en soluciones digitales que generen valor.",
        axioma_p2: "Nuestro propósito va más allá de crear páginas bonitas. Buscamos desarrollar experiencias modernas, funcionales y confiables, cuidando la estructura, el rendimiento y el crecimiento.",
        axioma_p3: "Tecnología con propósito, estructura y visión de futuro.",

        services_title: "Soluciones para Tu Negocio",
        services_desc: "Tecnología, funcionalidad y soluciones pensadas para cada necesidad.",

        srv1_title: "Sitios y Aplicaciones Web",
        srv1_desc: "Sitios y aplicaciones responsivas, con diseño moderno, navegación intuitiva y adaptación a diferentes dispositivos.",

        srv2_title: "Automatización e Integraciones",
        srv2_desc: "Soluciones para simplificar tareas, organizar procesos y explorar posibilidades de automatización digital.",

        srv3_title: "Alojamiento y Tecnología",
        srv3_desc: "Publicación y alojamiento de sitios web, organización de proyectos y soluciones para mantener tu presencia digital accesible.",

        portfolio_title: "Proyectos y Desarrollo",
        portfolio_desc: "Proyectos propios y estudios prácticos que representan nuestra evolución y aplicación de conocimientos.",

        tag_web: "Web y UI",
        proj1_title: "Desarrollo Web",
        proj1_desc: "Creación de interfaces y páginas responsivas, con atención a la experiencia del usuario y la organización del código.",

        tag_python: "Python y JavaScript",
        proj2_title: "Programación y Automatización",
        proj2_desc: "Estudios y proyectos prácticos para desarrollar lógica, resolver problemas y explorar posibilidades de automatización.",

        tag_devops: "GitHub e Infraestructura",
        proj3_title: "Control de Versiones y Publicación",
        proj3_desc: "Organización de repositorios, control de versiones, alojamiento y publicación de proyectos web.",

        about_badge: "QUIÉN ESTÁ DETRÁS DE AXIOMA",
        about_title: "Un gusto, soy Fabiana.",

        about_p1: "Me llamo Fabiana, desarrolladora web en constante evolución y apasionada por la tecnología. Mi trayectoria en la programación se construye mediante estudio continuo y proyectos propios donde transformo conocimiento en práctica.",

        about_p2: "Trabajo con Python, JavaScript, HTML y CSS, además de utilizar Git y GitHub para control de versiones y organización de proyectos. También tengo experiencia práctica en alojamiento y publicación de sitios web.",

        about_p3: "Mi interés va más allá de crear interfaces. Quiero comprender cada etapa que hace funcionar una aplicación, desde su desarrollo hasta su publicación, infraestructura y automatización. Por eso oriento mis estudios hacia la Ingeniería DevOps.",

        about_p4: "Fuera de la programación, el deporte forma parte de mi rutina. El futsal y la actividad física refuerzan valores que llevo a mi vida: disciplina, enfoque, trabajo en equipo y persistencia.",

        skills_title: "Conocimientos y herramientas",
        skill_hosting: "Alojamiento de sitios web",
        about_quote: "Aprender, construir, evolucionar. Cada proyecto es una nueva oportunidad.",

        contact_title: "¿Listos para hacer realidad tu proyecto?",
        contact_desc: "Elige el canal más rápido para hablar conmigo y cuéntame qué necesitas desarrollar.",

        wa_cta: "Escribir por WhatsApp →",
        wa_msg: "¡Hola Fabiana! Vi el sitio de Axioma Systems y me gustaría conversar sobre un proyecto.",

        email_label: "Correo directo",
        email_cta: "Atención por correo",
        send_direct_email: "Abrir aplicación de correo →",

        opt_web: "Sitio o Aplicación Web",
        opt_devops: "Automatización o Soluciones DevOps",
        opt_consulting: "Diagnóstico / Consultoría",

        form_name: "Tu nombre",
        form_email: "Tu correo electrónico",
        form_message: "Cuéntame un poco sobre tu proyecto.",
        form_submit: "Enviar Mensaje",

        form_sending: "Enviando mensaje...",
        form_success: "¡Mensaje enviado con éxito! Me pondré en contacto pronto.",
        form_error: "Ocurrió un error al enviar. Inténtalo de nuevo o escríbeme por WhatsApp.",

        footer_rights: "Todos los derechos reservados."
    }

};


// ==========================================
// IDIOMA ATIVO
// ==========================================

let activeLanguage = "pt";


// ==========================================
// ARMAZENAMENTO SEGURO
// ==========================================

function safeStorageGet(key) {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function safeStorageSet(key, value) {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        // Ignora caso o navegador bloqueie localStorage
    }
}


// ==========================================
// ATUALIZA LINK DO WHATSAPP
// ==========================================

function updateWhatsApp(lang) {

    const waLink = document.getElementById("whatsapp-link");

    if (!waLink) return;

    const msg =
        TRANSLATIONS[lang]?.wa_msg ||
        TRANSLATIONS.pt.wa_msg;

    waLink.href =
        `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}


// ==========================================
// APLICA O IDIOMA SELECIONADO
// ==========================================

function applyLanguage(lang) {

    const targetLang = TRANSLATIONS[lang] ? lang : "pt";

    activeLanguage = targetLang;

    safeStorageSet("axioma_lang", targetLang);

    document.documentElement.lang =
        targetLang === "pt" ? "pt-BR" : targetLang;

    const dict = TRANSLATIONS[targetLang];


    // Traduz textos
    document.querySelectorAll("[data-i18n]").forEach((el) => {

        const key = el.getAttribute("data-i18n");

        if (Object.prototype.hasOwnProperty.call(dict, key)) {
            el.textContent = dict[key];
        }

    });


    // Traduz placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {

        const key = el.getAttribute("data-i18n-placeholder");

        if (Object.prototype.hasOwnProperty.call(dict, key)) {
            el.setAttribute("placeholder", dict[key]);
        }

    });


    // Traduz rótulos acessíveis, quando configurados
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {

        const key = el.getAttribute("data-i18n-aria-label");

        if (Object.prototype.hasOwnProperty.call(dict, key)) {
            el.setAttribute("aria-label", dict[key]);
        }

    });


    // Atualiza estado visual dos botões
    document.querySelectorAll(".lang-btn").forEach((btn) => {

        const isCurrent =
            btn.getAttribute("data-lang") === targetLang;

        btn.classList.toggle("active", isCurrent);

        btn.setAttribute("aria-pressed", String(isCurrent));

    });


    // Atualiza mensagem do WhatsApp
    updateWhatsApp(targetLang);

}


// ==========================================
// INICIALIZAÇÃO DO SITE
// ==========================================

function initSite() {


    // SELETOR DE IDIOMAS
    // Associa o evento diretamente a cada botão.

    const languageButtons =
        document.querySelectorAll(".lang-btn[data-lang]");

    languageButtons.forEach((button) => {

        button.addEventListener("click", (event) => {

            event.preventDefault();

            const selectedLanguage =
                button.getAttribute("data-lang");

            applyLanguage(selectedLanguage);

        });

    });


    // MENU MOBILE

    const hamburger =
        document.getElementById("hamburger");

    const navMenu =
        document.getElementById("nav-menu");

    if (hamburger && navMenu) {

        hamburger.addEventListener("click", () => {

            const isOpen =
                navMenu.classList.toggle("active");

            hamburger.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });


        document.querySelectorAll(".nav-link").forEach((link) => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                hamburger.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    // E-MAIL DIRETO

    const directEmailBtn =
        document.getElementById("direct-email-btn");

    if (directEmailBtn) {

        directEmailBtn.addEventListener("click", () => {

            const subject = encodeURIComponent(
                "[Axioma Systems] Contato via Website"
            );

            window.location.href =
                `mailto:${CONTACT_CONFIG.getEmail()}?subject=${subject}`;

        });

    }


    // FORMULÁRIO DE CONTATO VIA FORMSPREE

    const contactForm =
        document.getElementById("contact-form");

    const formFeedback =
        document.getElementById("form-feedback");

    if (contactForm && formFeedback) {

        contactForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const dict =
                TRANSLATIONS[activeLanguage] || TRANSLATIONS.pt;

            const submitButton =
                contactForm.querySelector('button[type="submit"]');

            const endpoint =
                contactForm.getAttribute("action") ||
                "https://formspree.io/f/mjyryrkn";


            if (submitButton) {
                submitButton.disabled = true;
            }

            formFeedback.style.color = "var(--blue-bright)";

            formFeedback.textContent = dict.form_sending;

            const formData = new FormData(contactForm);


            try {

                const response = await fetch(endpoint, {

                    method: "POST",

                    body: formData,

                    headers: {
                        "Accept": "application/json"
                    }

                });


                if (response.ok) {

                    formFeedback.style.color = "#00ff88";

                    formFeedback.textContent =
                        dict.form_success;

                    contactForm.reset();

                } else {

                    const data =
                        await response.json().catch(() => ({}));

                    throw new Error(
                        data.error || "Erro no envio"
                    );

                }

            } catch {

                formFeedback.style.color = "#ff5566";

                formFeedback.textContent =
                    dict.form_error;

            } finally {

                if (submitButton) {
                    submitButton.disabled = false;
                }

            }

        });

    }


    // RECUPERA IDIOMA SALVO

    const savedLang =
        safeStorageGet("axioma_lang");

    applyLanguage(savedLang || "pt");

}


// ==========================================
// EXECUÇÃO APÓS CARREGAMENTO DO HTML
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initSite
    );

} else {

    initSite();

}