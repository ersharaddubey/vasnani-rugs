import { photos } from "../lib/photos";
export const navBarList = [{"_id": 0, "title": "Home", "link": "/"}, {"_id": 1, "title": "Shop", "link": "/shop"}, {"_id": 2, "title": "About", "link": "/about"}, {"_id": 3, "title": "Contact", "link": "/contact"}, {"_id": 4, "title": "Journal", "link": "/journal"}];
export const paginationItems = [
  {"_id": 1000, "productName": "Neel Bagh", "price": "48000", "color": "Blue", "cat": "Living room", "brand": "Hand knotted", "badge": false, "des": "Hand knotted rug for the living room, 5\u00d78 ft.", img: photos[0] },
  {"_id": 1001, "productName": "Laal Qila", "price": "56000", "color": "Red", "cat": "Dining room", "brand": "Hand knotted", "badge": false, "des": "Hand knotted rug for the dining room, 5\u00d78 ft.", img: photos[1] },
  {"_id": 1002, "productName": "Haldi", "price": "18500", "color": "Yellow", "cat": "Bedroom", "brand": "Hand tufted", "badge": false, "des": "Hand tufted rug for the bedroom, 5\u00d78 ft.", img: photos[2] },
  {"_id": 1003, "productName": "Sagar", "price": "22000", "color": "Blue", "cat": "Living room", "brand": "Hand loom", "badge": false, "des": "Hand loom rug for the living room, 5\u00d78 ft.", img: photos[3] },
  {"_id": 1004, "productName": "Gulabi Nagar", "price": "9800", "color": "Pink", "cat": "Bedroom", "brand": "Flat weave", "badge": false, "des": "Flat weave rug for the bedroom, 5\u00d78 ft.", img: photos[4] },
  {"_id": 1005, "productName": "Aravalli", "price": "12500", "color": "Green", "cat": "Dining room", "brand": "Flat weave", "badge": false, "des": "Flat weave rug for the dining room, 5\u00d78 ft.", img: photos[5] },
  {"_id": 1006, "productName": "Jharokha", "price": "32000", "color": "Pink", "cat": "Hallway", "brand": "Hand knotted", "badge": false, "des": "Hand knotted rug for the hallway, 5\u00d78 ft.", img: photos[6] },
  {"_id": 1007, "productName": "Titli", "price": "14500", "color": "Blue", "cat": "Kids room", "brand": "Hand tufted", "badge": false, "des": "Hand tufted rug for the kids room, 5\u00d78 ft.", img: photos[7] },
  {"_id": 1008, "productName": "Registan", "price": "26000", "color": "Brown", "cat": "Living room", "brand": "Hand tufted", "badge": true, "des": "Hand tufted rug for the living room, 5\u00d78 ft.", img: photos[8] },
  {"_id": 1009, "productName": "Baarish", "price": "19800", "color": "Grey", "cat": "Bedroom", "brand": "Hand loom", "badge": true, "des": "Hand loom rug for the bedroom, 5\u00d78 ft.", img: photos[9] },
  {"_id": 1010, "productName": "Phulkari", "price": "8600", "color": "Red", "cat": "Hallway", "brand": "Flat weave", "badge": true, "des": "Flat weave rug for the hallway, 5\u00d78 ft.", img: photos[10] },
  {"_id": 1011, "productName": "Chandni", "price": "64000", "color": "Grey", "cat": "Living room", "brand": "Hand knotted", "badge": true, "des": "Hand knotted rug for the living room, 5\u00d78 ft.", img: photos[11] }
];
export const SplOfferData = paginationItems.slice(0, 4);
