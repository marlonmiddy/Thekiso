export const CATEGORIES = [
  { slug: "portraits", name: "Portraits", index: "01", intro: "Presence, personality, and the quiet details that make a person unmistakably themselves.", images: ["/1.webp", "/3.png", "/5.jpg"], cardIndices: [0, 5, 10] },
  { slug: "fashion", name: "Fashion", index: "02", intro: "Shape, texture, attitude. Fashion imagery built around character, not just clothes.", images: ["/6.png", "/8.jpg", "/10.jpg"], cardIndices: [1, 6, 11] },
  { slug: "culture", name: "Culture", index: "03", intro: "People, places, and the visual language of the worlds we move through.", images: ["/13.png", "/14.jpg"], cardIndices: [2, 7] },
  { slug: "campaigns", name: "Campaigns", index: "04", intro: "A strong visual idea, carried through a complete image-making story.", images: ["/15.png", "/16.png"], cardIndices: [3, 8] },
  { slug: "experiments", name: "Experiments", index: "05", intro: "Unfinished edges, unexpected light, and the freedom to follow a frame somewhere new.", images: ["/17.jpg", "/18.jpg"], cardIndices: [4, 9] },
];
export const CATEGORY_BY_CARD = Array.from({ length: 12 }, (_, i) =>
  CATEGORIES.find((category) => category.cardIndices.includes(i))?.slug || "portraits"
);
export const categoryBySlug = (slug) => CATEGORIES.find((category) => category.slug === slug);
