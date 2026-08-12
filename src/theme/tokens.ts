export const NAVY = "#181F4B";
export const NAVY_DEEP = "#0E1230";
export const NAVY_SOFT = "#3B4B8C";
export const GOLD = "#C9A876";
export const CREAM = "#F6F3EC";
export const MIST = "#F4F5F9";
export const LINE = "#E7E8F0";
export const INK_2 = "#6B7088";

export const getCategoryGradient = (category: string, name?: string): [string, string] => {
  const cat = (category || "").toLowerCase();
  const n = (name || "").toLowerCase();

  if (n.includes("matcha")) return ["#4B6350", "#8CAE8A"];
  if (n.includes("chocolate")) return ["#4A3226", "#8A5A3E"];
  if (n.includes("taro")) return ["#5A3E6E", "#9C7FC9"];
  if (n.includes("yuzu") || n.includes("lychee")) return [GOLD, "#E8D5B0"];
  if (n.includes("strawberry")) return ["#B85C6B", "#E8A0A8"];
  if (n.includes("thai tea") || n.includes("chicken")) return ["#B8622E", "#E8A868"];
  if (n.includes("aren")) return [NAVY, "#7A5C3E"];

  if (cat.includes("coffee")) return [NAVY, NAVY_SOFT];
  if (cat.includes("milk")) return ["#3B4B8C", "#6B7FC9"];
  if (cat.includes("fruit")) return [GOLD, "#E8D5B0"];
  if (cat.includes("tea")) return ["#5A4632", "#8A6E4E"];
  if (cat.includes("food") || cat.includes("pastry") || cat.includes("lite") || cat.includes("pasta") || cat.includes("indonesian")) {
    return ["#8A7A3E", "#D6C97A"];
  }

  return [NAVY, NAVY_SOFT];
};
