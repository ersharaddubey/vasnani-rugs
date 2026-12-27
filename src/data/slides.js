// Default slider photos (Unsplash). Admin > Sliders se badle ja sakte hain.
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1800&q=70`;
const s = (id, title, text) => ({ image: u(id), title, text });

export const defaultSlides = {
  "/": [
    s("1693578616322-c8abe6c7393d", "Handmade rugs for rooms you actually live in", "Knotted, tufted and flatwoven carpets for homes, villas and commercial spaces."),
    s("1600166898405-da9535204843", "Craft you can feel", "Hand finished details, from the weave to the fringe."),
    s("1534889156217-d643df14f14a", "Colour that settles a room", "Explore rugs by room, weave, colour and design."),
    s("1695632953654-78815eee7296", "Sized for your space", "Custom sizes are made on request."),
  ],
  "/shop": [s("1572123979839-3749e9973aba", "Shop rugs", "Filter by size, colour, material and weave."), s("1606885118474-c8baf907e998", "Find your pattern", "Traditional and modern designs.")],
  "/collections": [s("1698936061086-2bf99c7b9fc5", "Collections", "Find a rug for every room."), s("1714926618653-39de3cf5b691", "Choose by room", "Living, dining, bedroom, hallway and more.")],
  "/about": [s("1594040226829-7f251ab46d80", "Our story", "Crafted with care, made to be lived with.")],
  "/contact": [s("1572427734891-5592aae758b2", "Contact us", "Tell us about your room.")],
  "/custom-rugs": [s("1671576563965-23993d69eb17", "Custom rugs", "Your size, your colours."), s("1616395442106-1b927fee41cd", "Start with an idea", "Share photos and dimensions for a written quote.")],
  "/gallery": [s("1608724553456-89e963624dbb", "Rug gallery", "A closer look at pattern and texture.")],
  "/wholesale": [s("1621700052663-f1170e9b26ec", "Trade and wholesale", "For designers, architects and projects.")],
  "/faqs": [s("1603913996638-c01100417b4a", "Help and FAQs", "Answers before you order.")],
};

// Jis page ki apni slide nahi hai uske liye.
export const fallbackImages = Object.values(defaultSlides).flat().map((x) => x.image);
