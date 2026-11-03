/* =========================================================
   FIXNBUY — Site configuration
   ---------------------------------------------------------
   ALL future integration settings live in this one file.
   Nothing here is connected today. The website works fully
   without any of these values.

   HOW TO CONNECT WHATSAPP LATER (summary — see README.md too)
   1. Fill in whatsapp.businessNumber (digits only, with country code).
   2. Fill in whatsapp.clickToChatBase with your provider's click-to-chat
      base address (WhatsApp documents the format in its Business help
      pages). Leave it empty until you have confirmed it.
   3. Edit whatsapp.prefilledMessage if you want a different first message.
   4. Set whatsapp.enabled to true.
   5. In the HTML pages, any element carrying the attribute
      data-whatsapp-cta will then be turned into a working link by
      js/main.js. Add that attribute to the buttons you want (for example
      the hero button), and change their label to match.
   6. The automated conversation itself (bot / WhatsApp Business API
      provider, flows, voice-message handling) is configured with your
      provider, not in this website. Record its details under
      whatsapp.automation below for future reference.
   ========================================================= */

window.FIXNBUY_CONFIG = {

  brand: {
    name: "FIXNBUY",
    tagline: "Fix it. Buy it. Done."
  },

  /* ---------- WhatsApp (NOT connected yet) ---------- */
  whatsapp: {
    enabled: false,            // keep false until everything below is confirmed
    businessNumber: "",        // e.g. digits only with country code — leave empty for now
    clickToChatBase: "",       // click-to-chat base address — leave empty for now
    prefilledMessage: "Hello FIXNBUY, I need help with a home service issue.",
    automation: {
      provider: "",            // e.g. name of your WhatsApp Business API provider
      notes: ""                // flow name, webhook details, etc. (do not store secrets here)
    }
  },

  /* ---------- Contact details (fill in only when confirmed) ---------- */
  contact: {
    email: "",                 // when set, js/main.js shows it on the Contact page
    phone: "",
    address: "",
    serviceArea: ""            // only add once the service area is confirmed
  },

  /* ---------- Legal pages (add links when documents exist) ---------- */
  legal: {
    privacyPolicyUrl: "",
    termsUrl: ""
  }
};
