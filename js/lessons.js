// Bangla typing lessons, grouped by level.
(function (root) {
  const LESSONS = [
    { id: "home-row", level: "Beginner", title: "Home row practice", text: "ক খ গ ঘ ঙ চ ছ জ ঝ ঞ ট ঠ ড ঢ ণ ত থ দ ধ ন" },
    { id: "simple-words", level: "Beginner", title: "Simple words", text: "আমি তুমি সে আমরা তারা বই কলম খাতা স্কুল বাড়ি" },
    { id: "daily-sentences", level: "Beginner", title: "Daily sentences", text: "আমি প্রতিদিন সকালে ঘুম থেকে উঠি। তারপর নাস্তা করে পড়তে বসি।" },
    { id: "proverb", level: "Intermediate", title: "Proverb", text: "সময় ও স্রোত কারো জন্য অপেক্ষা করে না। পরিশ্রমই সৌভাগ্যের প্রসূতি।" },
    { id: "nature", level: "Intermediate", title: "Nature paragraph", text: "বাংলাদেশ নদীমাতৃক দেশ। পদ্মা মেঘনা যমুনা নদীর পানি আমাদের কৃষির প্রাণ। সবুজ মাঠ আর সোনালি ধান আমাদের গর্ব।" },
    { id: "tech", level: "Intermediate", title: "Technology paragraph", text: "তথ্যপ্রযুক্তি আমাদের জীবন বদলে দিয়েছে। এখন ঘরে বসেই পড়াশোনা, কেনাকাটা আর যোগাযোগ করা যায়।" },
    { id: "rabindranath", level: "Advanced", title: "Rabindranath Tagore", text: "আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।" },
    { id: "office", level: "Advanced", title: "Office typing", text: "আগামী সোমবার সকাল দশটায় সভা অনুষ্ঠিত হবে। সকল কর্মকর্তাকে যথাসময়ে উপস্থিত থাকার জন্য অনুরোধ করা হলো।" },
  ];
  if (typeof module !== "undefined" && module.exports) module.exports = LESSONS;
  else root.LESSONS = LESSONS;
})(typeof window !== "undefined" ? window : globalThis);
