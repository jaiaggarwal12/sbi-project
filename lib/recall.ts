import type { LanguageCode, TxnTypeId } from "./types";
import { TXN_TYPES } from "./data";

export interface RecallInput {
  customerName: string;
  type: TxnTypeId;
  language: LanguageCode;
  amount: number;
}

// High-quality templated fallbacks (used when no GEMINI_API_KEY is configured).
// References the specific shared counter moment — never a generic feature pitch.
const TEMPLATES: Record<LanguageCode, (n: string, t: string) => string> = {
  en: (n, t) =>
    `Hi ${n}, remember when we did your ${t} together on YONO at the branch? You can do that yourself now — same way, any time, in about 8 seconds. Tap to try it.`,
  hi: (n, t) =>
    `नमस्ते ${n}, याद है हमने शाखा में आपका ${t} YONO पर साथ में किया था? अब आप ये खुद कर सकते हैं — उसी तरह, कभी भी, सिर्फ़ 8 सेकंड में।`,
  ta: (n, t) =>
    `வணக்கம் ${n}, கிளையில் உங்கள் ${t}-ஐ YONO-வில் சேர்ந்து செய்ததை நினைவிருக்கிறதா? இப்போது நீங்களே செய்யலாம் — அதே முறையில், எப்போது வேண்டுமானாலும், 8 வினாடிகளில்.`,
  te: (n, t) =>
    `నమస్తే ${n}, బ్రాంచ్‌లో మీ ${t}ని YONOలో కలిసి చేసిన విషయం గుర్తుందా? ఇప్పుడు మీరే చేయవచ్చు — అదే విధంగా, ఎప్పుడైనా, 8 సెకన్లలో.`,
  bn: (n, t) =>
    `নমস্কার ${n}, শাখায় আপনার ${t} YONO-তে একসাথে করেছিলাম, মনে আছে? এখন আপনি নিজেই করতে পারেন — একইভাবে, যেকোনো সময়, মাত্র ৮ সেকেন্ডে।`,
  mr: (n, t) =>
    `नमस्कार ${n}, शाखेत आपण YONO वर तुमचे ${t} एकत्र केले होते, आठवते का? आता तुम्ही स्वतः करू शकता — त्याच पद्धतीने, कधीही, फक्त ८ सेकंदात.`,
  kn: (n, t) =>
    `ನಮಸ್ಕಾರ ${n}, ಶಾಖೆಯಲ್ಲಿ ನಿಮ್ಮ ${t} ಅನ್ನು YONOನಲ್ಲಿ ಒಟ್ಟಿಗೆ ಮಾಡಿದ್ದು ನೆನಪಿದೆಯೇ? ಈಗ ನೀವೇ ಮಾಡಬಹುದು — ಅದೇ ರೀತಿ, ಯಾವಾಗ ಬೇಕಾದರೂ, 8 ಸೆಕೆಂಡುಗಳಲ್ಲಿ.`,
};

const TYPE_LABELS: Record<LanguageCode, Record<TxnTypeId, string>> = {
  en: {
    bill_payment: "bill payment",
    fd_renewal: "FD renewal",
    emi_payment: "EMI payment",
    balance_enquiry: "balance check",
  },
  hi: {
    bill_payment: "बिल भुगतान",
    fd_renewal: "FD नवीनीकरण",
    emi_payment: "EMI भुगतान",
    balance_enquiry: "बैलेंस जाँच",
  },
  ta: {
    bill_payment: "பில் கட்டணம்",
    fd_renewal: "FD புதுப்பித்தல்",
    emi_payment: "EMI கட்டணம்",
    balance_enquiry: "இருப்பு சரிபார்ப்பு",
  },
  te: {
    bill_payment: "బిల్లు చెల్లింపు",
    fd_renewal: "FD పునరుద్ధరణ",
    emi_payment: "EMI చెల్లింపు",
    balance_enquiry: "బ్యాలెన్స్ తనిఖీ",
  },
  bn: {
    bill_payment: "বিল পেমেন্ট",
    fd_renewal: "FD নবায়ন",
    emi_payment: "EMI পেমেন্ট",
    balance_enquiry: "ব্যালেন্স যাচাই",
  },
  mr: {
    bill_payment: "बिल भरणा",
    fd_renewal: "FD नूतनीकरण",
    emi_payment: "EMI भरणा",
    balance_enquiry: "शिल्लक तपासणी",
  },
  kn: {
    bill_payment: "ಬಿಲ್ ಪಾವತಿ",
    fd_renewal: "FD ನವೀಕರಣ",
    emi_payment: "EMI ಪಾವತಿ",
    balance_enquiry: "ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲನೆ",
  },
};

export function buildTemplatedRecall(input: RecallInput): string {
  const lang = TEMPLATES[input.language] ? input.language : "en";
  const typeLabel = TYPE_LABELS[lang][input.type];
  return TEMPLATES[lang](input.customerName, typeLabel);
}

export function buildGeminiPrompt(input: RecallInput): string {
  const typeLabel = TXN_TYPES[input.type].label;
  const langName: Record<LanguageCode, string> = {
    en: "English",
    hi: "Hindi",
    ta: "Tamil",
    te: "Telugu",
    bn: "Bengali",
    mr: "Marathi",
    kn: "Kannada",
  };
  return [
    "You are CounterPilot's Recall Engine for State Bank of India's YONO app.",
    `Write ONE short, warm WhatsApp message in ${langName[input.language]} (use native script for non-English).`,
    `Customer name: ${input.customerName}. Transaction type: ${typeLabel}.`,
    "Rules:",
    "- Reference the specific shared moment at the branch counter where you completed this exact transaction together on YONO.",
    "- It is a single, gentle, one-time reminder — not a marketing blast. No emojis spam (one is fine).",
    "- Encourage them to do it themselves next time, the same way, in about 8 seconds.",
    "- Under 40 words. No links, no disclaimers, no preamble. Output only the message text.",
  ].join("\n");
}
