type TranslationKeys = {
  header: {
    home: string;
    about: string;
    projects: string;
    contact: string;
  };
  home: {
    greeting: string;
    title: string;
    description: string;
  };
  buttons: {
    seeMore: string;
    contactMe: string;
    sayHello: string;
    seeProject: string;
  };
  about: {
    section: {
      title: string;
      subtitle: string;
    };
    frontend: {
      title: string;
      text: string;
    };
    backend: {
      title: string;
      text: string;
    };
    wordpress: {
      title: string;
      text: string;
    };
  };
  projects: {
    section: {
      title: string;
      subtitle: string;
    };
    real_seguros: {
      title: string;
      text: string;
    };
    viveplus: {
      title: string;
      text: string;
    };
    the_sims: {
      title: string;
      text: string;
    };
  };
  contact: {
    section: {
      title: string;
      subtitle: string;
    };
    whatsapp: {
      title: string;
      text: string;
      cta: string;
    };
    email: {
      title: string;
      text: string;
      cta: string;
    };
    linkedin: {
      title: string;
      text: string;
      cta: string;
    };
  };
  generic: {
    experience: string;
    years: string;
    skillLevel: {
      Expert: string;
      Advanced: string;
      Intermediate: string;
      Basic: string;
      Beginner: string;
    };
  };
};

declare module "i18n" {
  export type Translations = {
    [key in "en" | "es"]: TranslationKeys;
  };
}
