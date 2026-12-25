const translations = {
  en: {
    navAbout:"About", navServices:"Services", navWhy:"Why SIFETRADE", navContact:"Contact",
    heroEyebrow:"INTERNATIONAL TRADE · GLOBAL CONNECTIONS",
    heroTitle:'Connecting Businesses.<br><span>Creating Opportunities.</span>',
    heroCopy:"Building bridges between businesses and global markets through thoughtful, reliable trade partnerships.",
    heroButton1:'Explore Our Services <span>↗</span>', heroButton2:"Contact Us", heroNote:"A clearer path to global business",
    aboutEyebrow:"ABOUT SIFETRADE", aboutTitle:'Trade is more than<br>moving goods. <span>It’s building trust.</span>',
    aboutCopy:"SIFETRADE is an international trade business focused on connecting companies, products and opportunities across markets. We believe successful trade starts with clear communication, dependable relationships and an understanding of each partner’s needs.",
    aboutNote:"Our company profile and specific capabilities will be updated here with verified business information.",
    value1:"Global perspective", value2:"Clear communication", value3:"Long-term partnerships",
    servicesEyebrow:"WHAT WE DO", servicesTitle:'Trade services, <span>built around you.</span>',
    servicesIntro:"Flexible support for businesses looking to explore suppliers, customers and opportunities in international markets.",
    service1Title:"International Trading", service1Copy:"Trade coordination and business connections between buyers and sellers across markets.",
    service2Title:"Sourcing & Procurement", service2Copy:"Support in identifying products and potential suppliers according to business requirements.",
    service3Title:"Trade Coordination", service3Copy:"Communication and coordination support to help keep trade processes clear and organized.",
    servicesDisclaimer:"Service descriptions are introductory placeholders. Please confirm they match SIFETRADE’s actual business before publishing.",
    whyEyebrow:"THE SIFETRADE APPROACH", whyTitle:'Built on good<br><span>business relationships.</span>',
    whyCopy:"Every market is different. We take a practical, partner-focused approach to understanding requirements and helping businesses move forward.",
    whyLink:'Start a conversation <span>↗</span>',
    why1Title:"Listen first", why1Copy:"Understand your goals, product needs and market priorities.",
    why2Title:"Communicate clearly", why2Copy:"Keep expectations, information and next steps transparent.",
    why3Title:"Think long term", why3Copy:"Value reliable cooperation and relationships that can grow over time.",
    contactEyebrow:"LET’S CONNECT", contactTitle:"Have a business<br>opportunity in mind?",
    contactCopy:"Tell us what you are looking for. We welcome enquiries from businesses and potential partners.",
    contactEmailLabel:"EMAIL", contactLocationLabel:"LOCATION", locationPlaceholder:"Add company city / country",
    formName:"Your name", formNamePlaceholder:"Name", formEmail:"Email address", formMessage:"How can we help?",
    formMessagePlaceholder:"Tell us a little about your enquiry...", formButton:"Prepare email",
    formHint:"Your email app will open with your enquiry. Replace the placeholder email address before publishing.",
    footerLine:"Connecting businesses. Creating opportunities.", backTop:"Back to top ↑",
    rights:"All rights reserved.", footerTag:"INTERNATIONAL TRADE · GLOBAL CONNECTIONS",
    formError:"Please complete all fields with a valid email address."
  },
  zh: {
    navAbout:"关于我们", navServices:"业务服务", navWhy:"选择 SIFETRADE", navContact:"联系我们",
    heroEyebrow:"国际贸易 · 全球连接",
    heroTitle:'连接商业世界。<br><span>创造合作机遇。</span>',
    heroCopy:"通过专业、可靠的贸易合作，连接企业与全球市场。",
    heroButton1:'了解我们的服务 <span>↗</span>', heroButton2:"联系我们", heroNote:"让国际商务连接更加顺畅",
    aboutEyebrow:"关于 SIFETRADE", aboutTitle:'贸易不只是<br>商品流通，<span>更是信任的建立。</span>',
    aboutCopy:"SIFETRADE 是一家专注于国际贸易的企业，致力于连接不同市场中的企业、产品与商业机会。我们相信，成功的贸易始于清晰的沟通、可靠的合作关系，以及对合作伙伴需求的理解。",
    aboutNote:"公司简介及具体业务能力将在核实企业资料后于此更新。",
    value1:"全球化视野", value2:"清晰高效的沟通", value3:"长期合作关系",
    servicesEyebrow:"我们的业务", servicesTitle:'围绕客户需求，<span>提供贸易服务。</span>',
    servicesIntro:"为希望拓展国际市场、寻找供应商、客户及商业机会的企业提供灵活支持。",
    service1Title:"国际贸易", service1Copy:"协助不同市场的买卖双方建立商业联系，并协调贸易沟通。",
    service2Title:"采购与供应商开发", service2Copy:"根据企业需求，协助寻找合适的产品及潜在供应商。",
    service3Title:"贸易协调", service3Copy:"提供沟通与协调支持，让贸易流程更加清晰、有序。",
    servicesDisclaimer:"以上服务内容为初始示例。正式发布前，请确认其符合 SIFETRADE 的实际经营范围。",
    whyEyebrow:"SIFETRADE 的合作理念", whyTitle:'以良好的<span><br>商业关系为基础。</span>',
    whyCopy:"不同市场有不同需求。我们以务实、注重合作伙伴的方式理解客户需求，协助企业探索发展机会。",
    whyLink:'开启商务对话 <span>↗</span>',
    why1Title:"先了解需求", why1Copy:"理解客户目标、产品需求与市场重点。",
    why2Title:"保持清晰沟通", why2Copy:"让合作预期、相关信息与后续步骤更加透明。",
    why3Title:"着眼长期合作", why3Copy:"重视可靠的协作关系与长期发展的可能性。",
    contactEyebrow:"建立联系", contactTitle:"您是否有新的<br>商业合作机会？",
    contactCopy:"欢迎告诉我们您的需求。我们期待与企业及潜在合作伙伴交流。",
    contactEmailLabel:"电子邮箱", contactLocationLabel:"公司所在地", locationPlaceholder:"请填写公司所在城市 / 国家",
    formName:"您的姓名", formNamePlaceholder:"姓名", formEmail:"电子邮箱", formMessage:"我们可以如何帮助您？",
    formMessagePlaceholder:"请简单介绍您的咨询内容……", formButton:"生成邮件",
    formHint:"点击后将打开您的邮件应用。正式发布前，请替换占位邮箱地址。",
    footerLine:"连接商业世界，创造合作机遇。", backTop:"返回顶部 ↑",
    rights:"版权所有。", footerTag:"国际贸易 · 全球连接",
    formError:"请填写所有信息，并确认邮箱格式正确。"
  }
};

let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.innerHTML = translations[language][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) element.placeholder = translations[language][key];
  });
  languageToggle.textContent = language === "en" ? "中文" : "EN";
  languageToggle.setAttribute("aria-label", language === "en" ? "切换到中文" : "Switch to English");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "zh" : "en"));

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const status = document.getElementById("formStatus");
  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = translations[currentLanguage].formError;
    return;
  }
  // IMPORTANT: Replace this address with the company's real enquiry email before launch.
  const companyEmail = "YOUR_EMAIL@example.com";
  const subject = encodeURIComponent("SIFETRADE website enquiry");
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${companyEmail}?subject=${subject}&body=${body}`;
});
