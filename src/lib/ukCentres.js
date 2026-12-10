export const UK_TEST_CENTRES = [
  { id: "swansea", name: "Swansea", postcode: "SA1 8QY", fee: 50 },
  { id: "barking", name: "London (Barking)", postcode: "IG11 8UT", fee: 50 },
  { id: "goodmayes", name: "London (Goodmayes)", postcode: "IG3 9UH", fee: 50 },
  { id: "hendon", name: "London (Hendon)", postcode: "NW4 2AH", fee: 50 },
  { id: "morden", name: "London (Morden)", postcode: "SM4 5AA", fee: 50 },
  { id: "wood-green", name: "London (Wood Green)", postcode: "N22 6UX", fee: 50 },
  { id: "cardiff-llanishen", name: "Cardiff (Llanishen)", postcode: "CF14 5GF", fee: 50 },
  { id: "newport-gwent", name: "Newport (Gwent)", postcode: "NP19 4PT", fee: 50 },
  { id: "bristol-kingswood", name: "Bristol (Kingswood)", postcode: "BS15 4AD", fee: 50 },
  { id: "birmingham-kingstanding", name: "Birmingham (Kingstanding)", postcode: "B44 9ER", fee: 50 },
  { id: "birmingham-south-yardley", name: "Birmingham (South Yardley)", postcode: "B26 1AD", fee: 50 },
  { id: "manchester-cheetham", name: "Manchester (Cheetham Hill)", postcode: "M8 0SN", fee: 50 },
  { id: "manchester-west-didsbury", name: "Manchester (West Didsbury)", postcode: "M20 2RN", fee: 50 },
  { id: "leeds-horsforth", name: "Leeds (Horsforth)", postcode: "LS18 4HN", fee: 50 },
  { id: "sheffield-handsworth", name: "Sheffield (Handsworth)", postcode: "S13 9LR", fee: 50 },
  { id: "liverpool-norris-green", name: "Liverpool (Norris Green)", postcode: "L11 1ES", fee: 50 },
  { id: "glasgow-annieland", name: "Glasgow (Anniesland)", postcode: "G13 1EU", fee: 50 },
  { id: "edinburgh-currie", name: "Edinburgh (Currie)", postcode: "EH14 5AL", fee: 50 },
  { id: "nottingham-chilwell", name: "Nottingham (Chilwell)", postcode: "NG9 5AE", fee: 50 },
  { id: "reading", name: "Reading", postcode: "RG2 0TD", fee: 50 },
  { id: "slough", name: "Slough", postcode: "SL1 4DX", fee: 50 },
  { id: "luton", name: "Luton", postcode: "LU1 3UR", fee: 50 },
  { id: "milton-keynes", name: "Milton Keynes", postcode: "MK10 0AP", fee: 50 },
  { id: "oxford", name: "Oxford (Cowley)", postcode: "OX4 6LY", fee: 50 },
];

export function searchUkCentres(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  return UK_TEST_CENTRES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.postcode.toLowerCase().includes(q) ||
      c.postcode.replace(/\s+/g, "").toLowerCase().includes(q.replace(/\s+/g, ""))
  );
}
