const translations = {
  en: {
    navAbout:"About", navServices:"Services", navWhy:"Why SIFETRADE", navContact:"Contact",
    heroEyebrow:"GLOBAL TRADE · WAREHOUSING · LOGISTICS",
    heroTitle:'Your Partner in<br><span>Global Trade & Logistics.</span>',
    heroCopy:"Supporting global trade with warehousing, export agency and logistics coordination.",
    heroButton1:'Explore Our Services <span>↗</span>', heroButton2:"Contact Us", heroNote:"A clearer path to global business",
    aboutEyebrow:"ABOUT SIFETRADE", aboutTitle:'Trade is more than<br>moving goods. <span>It’s building trust.</span>',
    aboutCopy:"SIFETRADE supports businesses with warehousing, export agency and logistics services. We focus on helping clients coordinate the practical steps involved in moving and managing goods across markets.",
    aboutNote:"Our company profile and specific capabilities will be updated here with verified business information.",
    value1:"Global perspective", value2:"Clear communication", value3:"Long-term partnerships",
    servicesEyebrow:"WHAT WE DO", servicesTitle:'Trade services, <span>built around you.</span>',
    servicesIntro:"Practical support for businesses that need dependable storage, export assistance and logistics coordination.",
    service1Title:"Warehousing", service1Copy:"Warehousing support to help businesses store and manage goods as part of their trade operations.",
    service2Title:"Export Agency", service2Copy:"Export agency support, including coordination of export-related processes and documentation, according to the agreed scope.",
    service3Title:"Logistics", service3Copy:"Logistics coordination to help organize cargo movement and related transport arrangements.",
    servicesDisclaimer:"Please confirm the exact service scope, facilities and operating arrangements with SIFETRADE before publishing.",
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
    footerLine:"Your partner in global trade and logistics.", backTop:"Back to top ↑",
    rights:"All rights reserved.", footerTag:"GLOBAL TRADE · WAREHOUSING · LOGISTICS",
    formError:"Please complete all fields with a valid email address."
  },
  zh: {
    navAbout:"关于我们", navServices:"业务服务", navWhy:"选择 SIFETRADE", navContact:"联系我们",
    heroEyebrow:"国际贸易 · 仓储 · 物流",
    heroTitle:'您值得信赖的<br><span>国际贸易与物流伙伴。</span>',
    heroCopy:"提供仓储、出口代理及物流协调服务，支持企业开展国际贸易。",
    heroButton1:'了解我们的服务 <span>↗</span>', heroButton2:"联系我们", heroNote:"让国际商务连接更加顺畅",
    aboutEyebrow:"关于 SIFETRADE", aboutTitle:'贸易不只是<br>商品流通，<span>更是信任的建立。</span>',
    aboutCopy:"SIFETRADE 为企业提供仓储、出口代理及物流相关服务，协助客户协调货物存储、出口流程与运输安排中的实际需求。",
    aboutNote:"公司简介及具体业务能力将在核实企业资料后于此更新。",
    value1:"全球化视野", value2:"清晰高效的沟通", value3:"长期合作关系",
    servicesEyebrow:"我们的业务", servicesTitle:'围绕客户需求，<span>提供贸易服务。</span>',
    servicesIntro:"为有货物存储、出口代理及物流协调需求的企业提供务实的服务支持。",
    service1Title:"仓储服务", service1Copy:"为企业提供货物存储及仓储管理方面的支持，配合日常贸易运营需求。",
    service2Title:"出口代理", service2Copy:"根据双方约定的服务范围，协助协调出口流程及相关文件事宜。",
    service3Title:"物流服务", service3Copy:"协助安排货物运输及相关物流协调，让运输流程更加清晰有序。",
    servicesDisclaimer:"正式发布前，请确认具体服务范围、仓储设施及实际运营安排均符合 SIFETRADE 的情况。",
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
    footerLine:"您值得信赖的国际贸易与物流伙伴。", backTop:"返回顶部 ↑",
    rights:"版权所有。", footerTag:"国际贸易 · 仓储 · 物流",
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
