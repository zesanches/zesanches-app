import { AppContent } from './types';

const COMMON_DATA = {
  name: "José Sanches Malassise",
  email: "josemanoelmalassise@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-malassise",
  github: "https://github.com/zesanches"
};

const FRONT_END_SKILLS = ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "Redux", "HTML", "CSS", "Tailwind CSS"];
const INTEGRATION_SKILLS = ["Node.js", "NestJS", "WebSocket", "PostgreSQL", "Git", "Scrum"];

export const CONTENT_PT: AppContent = {
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    blog: 'Blog',
    books: 'Livros',
  },
  headers: {
    skills: 'Competências',
    projects: 'Projetos',
    viewCode: 'Código',
    viewLive: 'Ver site',
    education: 'Formação Acadêmica',
    experience: 'Experiência Profissional',
    experienceSub: 'Minha trajetória construindo interfaces e resolvendo problemas.',
    writing: 'Escrita',
    writingSub: 'Pensamentos sobre desenvolvimento, arquitetura e carreira.',
    books: 'Livros Lidos e Recomendados',
    booksSub: 'Uma curadoria de leituras que moldaram minha visão técnica e profissional.',
    readArticle: 'Ler artigo'
  },
  personalInfo: {
    ...COMMON_DATA,
    role: "Desenvolvedor Front-end Pleno",
    location: "Londrina, Paraná, Brasil",
    summary: `Sou desenvolvedor front-end e há mais de quatro anos construo aplicações web e mobile. Trabalho com React, Next.js, React Native e TypeScript, com atenção à acessibilidade, ao desempenho e à facilidade de manter o código.

Hoje, na Accellog Global Technology, desenvolvo produtos SaaS para transporte e logística, de portais de autoatendimento a aplicativos usados no dia a dia da operação. Antes, na X-Brain, trabalhei em sistemas da Claro para vendas, chamadas e gestão interna.`
  },
  projects: [
    {
      name: "Git Stash Manager",
      description: "Extensão do VS Code para encontrar, inspecionar e aplicar stashes do Git sem sair do editor. Mostra o diff lado a lado ou unificado, e toda ação que altera o repositório pede confirmação.",
      tech: ["TypeScript", "React", "VS Code API", "Git"],
      repoUrl: "https://github.com/Tesserato-Software/git-stash-manager"
    },
    {
      name: "Este portfólio",
      description: "Site pessoal com blog bilíngue em Markdown, tema claro e escuro e idioma escolhido pelo navegador do visitante.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      repoUrl: "https://github.com/zesanches/zesanches-app",
      liveUrl: "https://jose.tesserato.space"
    }
  ],
  experiences: [
    {
      company: "Accellog Global Technology",
      role: "Desenvolvedor Front-end",
      period: "maio de 2026 - Presente",
      location: "Remoto",
      description: [
        "Desenvolvo aplicações web e mobile no modelo SaaS para empresas de transporte e logística com Next.js, React Native e Redux.",
        "Crio componentes reutilizáveis e acessíveis para portais de autoatendimento, formulários externos e fluxos operacionais.",
        "Colaboro com equipes de diferentes áreas para definir requisitos técnicos e evoluir a arquitetura do front-end."
      ]
    },
    {
      company: "X-Brain Desenvolvimento de Sistemas",
      role: "Desenvolvedor Front-end",
      period: "julho de 2022 - abril de 2026",
      location: "Londrina, Paraná, Brasil",
      description: [
        "Desenvolvi portais, dashboards e formulários com React, Redux, JavaScript e TypeScript para sistemas da Claro, incluindo operações de vendas, gestão interna e fluxos externos de alto volume.",
        "Refatorei telas e componentes críticos para reaproveitar código e ajudar a reduzir o tempo de renderização dos dashboards.",
        "Integrei um fluxo via WebSocket para acompanhar em tempo real o início, o status e o encerramento de chamadas com clientes.",
        "Trabalhei com equipes ágeis para conciliar regras de negócio, requisitos técnicos e usabilidade nas ferramentas usadas pela operação."
      ]
    },
    {
      company: "X-Brain Desenvolvimento de Sistemas",
      role: "Estagiário de Front-end",
      period: "abril de 2022 - julho de 2022",
      location: "Londrina, Paraná, Brasil",
      description: [
        "Desenvolvi componentes e funcionalidades para melhorar a usabilidade das ferramentas internas."
      ]
    },
    {
      company: "TradeTool",
      role: "Desenvolvedor de Software",
      period: "dezembro de 2021 - maio de 2022",
      location: "Londrina, Paraná, Brasil",
      description: [
        "Ajudei a criar um marketplace para compra, venda e troca de contas e itens de jogos, com foco em segurança e experiência do usuário. O projeto foi finalista no INOVA SENAI."
      ]
    }
  ],
  education: [
    {
      institution: "MBA USP/Esalq",
      degree: "MBA em Engenharia de Software",
      period: "2024 - 2026"
    },
    {
      institution: "Rocketseat",
      degree: "Certificados - Next.js, React.js, Node.js, TypeScript",
      period: "2024 - 2026"
    },
    {
      institution: "Universidade Positivo",
      degree: "Curso Superior de Tecnologia (CST), Tecnologia da Informação",
      period: "2022 - 2025"
    },
    {
      institution: "Digital Innovation One Inc.",
      degree: "Certificado, Tecnologia da Informação",
      period: "2021"
    }
  ],
  skills: [
    { category: "Front-end e mobile", items: FRONT_END_SKILLS },
    { category: "Integração e práticas", items: [...INTEGRATION_SKILLS, "APIs REST", "Acessibilidade", "Desempenho"] }
  ],
  books: [
    {
      title: "Designing Data-Intensive Applications (2ª edição)",
      author: "Martin Kleppmann e Chris Riccomini",
      status: "Lendo",
      coverUrl: "https://m.media-amazon.com/images/I/81yW67wBLHL._SY425_.jpg",
      amazonUrlBR: "https://www.amazon.com.br/dp/1098119061",
      amazonUrlUS: "https://www.amazon.com/dp/1098119061"
    },
    {
      title: "You Don't Know JS Yet: Get Started",
      author: "Kyle Simpson",
      status: "Lido",
      thoughts: "O primeiro livro da série me deu uma base sólida dos fundamentos do JavaScript. Essencial para entender a linguagem em profundidade.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1580357376i/50718908.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-JS-Yet/dp/B084DFZ6GW",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Yet/dp/B084DFZ6GW"
    },
    {
      title: "You Don't Know JS Yet: Scope & Closures",
      author: "Kyle Simpson",
      status: "Lido",
      thoughts: "Explorando o funcionamento de escopo léxico e closures em JavaScript. Mudando minha forma de pensar sobre organização de código.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1585414018i/52764087.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-JS-Yet/dp/B086GD45ZG",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Yet/dp/B086GD45ZG"
    },
    {
      title: "You Don't Know JS: this & Object Prototypes",
      author: "Kyle Simpson",
      status: "Lido",
      thoughts: "Uma exploração profunda do comportamento de 'this' e do sistema de protótipos do JavaScript. Este livro desmistifica conceitos frequentemente mal compreendidos e mostra como a delegação de comportamento através de protótipos é mais poderosa que a simulação de classes tradicionais.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1405288115i/22221108.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-Js-Prototypes/dp/1491904151",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Prototypes/dp/1491904151"
    },
  ]
};

export const CONTENT_EN: AppContent = {
  nav: {
    about: 'About',
    experience: 'Experience',
    blog: 'Blog',
    books: 'Books',
  },
  headers: {
    skills: 'Skills',
    projects: 'Projects',
    viewCode: 'Code',
    viewLive: 'Live site',
    education: 'Education',
    experience: 'Professional Experience',
    experienceSub: 'My journey building interfaces and solving problems.',
    writing: 'Writing',
    writingSub: 'Thoughts on development, architecture, and career.',
    books: 'Read and Recommended Books',
    booksSub: 'A curation of readings that shaped my technical and professional vision.',
    readArticle: 'Read article'
  },
  personalInfo: {
    ...COMMON_DATA,
    role: "Mid-Level Front-end Developer",
    location: "Londrina, Paraná, Brazil",
    summary: `I'm a front-end developer with over four years of experience building web and mobile applications. I work with React, Next.js, React Native, and TypeScript, with a focus on accessibility, performance, and maintainable code.

At Accellog Global Technology, I build SaaS products for transportation and logistics, from self-service portals to apps used in day-to-day operations. Previously, at X-Brain, I worked on Claro's systems for sales, phone calls, and internal operations.`
  },
  projects: [
    {
      name: "Git Stash Manager",
      description: "A VS Code extension to find, inspect, and apply Git stashes without leaving the editor. It shows split or unified diffs, and every action that changes the repository asks for confirmation first.",
      tech: ["TypeScript", "React", "VS Code API", "Git"],
      repoUrl: "https://github.com/Tesserato-Software/git-stash-manager"
    },
    {
      name: "This portfolio",
      description: "My personal site, with a bilingual Markdown blog, light and dark themes, and a language picked from the visitor's browser.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      repoUrl: "https://github.com/zesanches/zesanches-app",
      liveUrl: "https://jose.tesserato.space"
    }
  ],
  experiences: [
    {
      company: "Accellog Global Technology",
      role: "Front-end Developer",
      period: "May 2026 - Present",
      location: "Remote",
      description: [
        "I build SaaS web and mobile applications for transportation and logistics companies with Next.js, React Native, and Redux.",
        "I create reusable, accessible components for self-service portals, customer-facing forms, and operational workflows.",
        "I work with teams across disciplines to define technical requirements and improve the front-end architecture."
      ]
    },
    {
      company: "X-Brain Software Development",
      role: "Front-end Developer",
      period: "July 2022 - April 2026",
      location: "Londrina, Paraná, Brazil",
      description: [
        "I built portals, dashboards, and forms with React, Redux, JavaScript, and TypeScript for Claro's sales, internal operations, and high-volume customer-facing workflows.",
        "I refactored key screens and components to make code easier to reuse and help reduce dashboard render times.",
        "I integrated WebSocket updates to track the start, status, and end of customer calls in real time.",
        "I worked with agile teams to balance business rules, technical requirements, and usability in the tools used by operations teams."
      ]
    },
    {
      company: "X-Brain Software Development",
      role: "Front-end Intern",
      period: "April 2022 - July 2022",
      location: "Londrina, Paraná, Brazil",
      description: [
        "I built components and features to make internal tools easier to use."
      ]
    },
    {
      company: "TradeTool",
      role: "Software Developer",
      period: "December 2021 - May 2022",
      location: "Londrina, Paraná, Brazil",
      description: [
        "I helped build a marketplace for buying, selling, and trading gaming accounts and items, with a focus on security and ease of use. The project was an INOVA SENAI finalist."
      ]
    }
  ],
  education: [
    {
      institution: "MBA USP/Esalq",
      degree: "MBA in Software Engineering",
      period: "2024 - 2026"
    },
    {
      institution: "Rocketseat",
      degree: "Certificates - Next.js, React.js, Node.js, TypeScript",
      period: "2024 - 2026"
    },
    {
      institution: "Universidade Positivo",
      degree: "Technologist Degree, Information Technology",
      period: "2022 - 2025"
    },
    {
      institution: "Digital Innovation One Inc.",
      degree: "Certificate, Information Technology",
      period: "2021"
    }
  ],
  skills: [
    { category: "Front-end and mobile", items: FRONT_END_SKILLS },
    { category: "Integration and practices", items: [...INTEGRATION_SKILLS, "REST APIs", "Accessibility", "Performance"] }
  ],
  books: [
    {
      title: "Designing Data-Intensive Applications (2nd Edition)",
      author: "Martin Kleppmann and Chris Riccomini",
      status: "Reading",
      coverUrl: "https://m.media-amazon.com/images/I/81yW67wBLHL._SY425_.jpg",
      amazonUrlBR: "https://www.amazon.com.br/dp/1098119061",
      amazonUrlUS: "https://www.amazon.com/dp/1098119061"
    },
    {
      title: "You Don't Know JS Yet: Get Started",
      author: "Kyle Simpson",
      status: "Read",
      thoughts: "The first book in the series gave me a solid foundation of JavaScript fundamentals. Essential for understanding the language in depth.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1580357376i/50718908.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-JS-Yet/dp/B084DFZ6GW",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Yet/dp/B084DFZ6GW"
    },
    {
      title: "You Don't Know JS Yet: Scope & Closures",
      author: "Kyle Simpson",
      status: "Read",
      thoughts: "Exploring how lexical scope and closures work in JavaScript. Changing the way I think about code organization.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1585414018i/52764087.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-JS-Yet/dp/B086GD45ZG",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Yet/dp/B086GD45ZG"
    },
    {
      title: "You Don't Know JS: this & Object Prototypes",
      author: "Kyle Simpson",
      status: "Read",
      thoughts: "A deep dive into JavaScript's 'this' behavior and prototype system. This book demystifies frequently misunderstood concepts and shows how behavior delegation through prototypes is more powerful than simulating traditional classes.",
      coverUrl: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1405288115i/22221108.jpg",
      amazonUrlBR: "https://www.amazon.com.br/You-Dont-Know-Js-Prototypes/dp/1491904151",
      amazonUrlUS: "https://www.amazon.com/You-Dont-Know-JS-Prototypes/dp/1491904151"
    },
  ]
};
