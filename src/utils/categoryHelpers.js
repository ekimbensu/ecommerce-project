const turkishChars = { ı: "i", İ: "i", ş: "s", Ş: "s", ğ: "g", Ğ: "g", ü: "u", Ü: "u", ö: "o", Ö: "o", ç: "c", Ç: "c" };

export const slugify = (text) =>
  text
    .replace(/[ıİşŞğĞüÜöÖçÇ]/g, (char) => turkishChars[char])
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");

export const genderSlug = (gender) => (gender === "k" ? "kadin" : "erkek");

export const genderLabel = (gender) => (gender === "k" ? "Kadın" : "Erkek");

export const categoryPath = (category) =>
  `/shop/${genderSlug(category.gender)}/${slugify(category.title)}/${category.id}`;

export const topCategories = (categories, count = 5) =>
  [...categories].sort((a, b) => b.rating - a.rating).slice(0, count);