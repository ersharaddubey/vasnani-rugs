// Public domain carpet photos from The Met, via Wikimedia Commons. Replace with your own product photos.
const files = [
  "The 'Simonetti' Carpet MET TP342E.jpg",
  "Vase Carpet MET TP344.jpg",
  "Carpet with Palm Trees, Ibexes, and Birds MET TP283B.jpg",
  "Prayer Rug - Iran - 16th century - MET - Inventory number 17.120.124.jpg",
  "'Lotto' Carpet MET wb-08.167.1.jpeg",
  "Wagner Garden Carpet, Burrell Gollection.jpg",
  "Carpet MET 118560.jpg",
  "Carpet MET 127692.jpg",
  "Carpet MET 127693.jpg",
  "Carpet MET 130797.jpg",
  "Carpet MET 151771.jpg",
  "Carpet MET 204610.jpg",
];
const url = (name: string, width: number) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${width}`;

export const photos = files.map((f) => url(f, 500));
export const banners = [
  url("Carpet - Iran - 16th century - MET - Inventory number 17.120.127.jpg", 1600),
  url("Carpet MET DT5454.jpg", 1600),
  url("The 'Simonetti' Carpet MET TP342E.jpg", 1600),
];
