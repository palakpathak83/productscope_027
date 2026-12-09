const categoryData = {
  electronics: {
    label: "Electronics",
    products: [
      ["Wireless Noise-Cancelling Headphones", "Over-ear headphones with adjustable noise control and a foldable travel design.", "Northstar Audio", 89.99, "photo-1505740420928-5e560c06d30e"],
      ["Portable Bluetooth Speaker", "Compact water-resistant speaker with USB-C charging and a carry loop.", "Fieldnote", 49.99, "photo-1608043152269-423dbba4e7e1"],
      ["Everyday 11-inch Tablet", "Lightweight tablet for reading, video calls, and everyday browsing.", "Juniper", 229.99, "photo-1544244015-0df4b3ffc6b0"],
      ["USB-C Multiport Hub", "Aluminum adapter with HDMI, USB-A, and power pass-through ports.", "Harbor Tech", 34.99, "photo-1625842268584-8f3296236761"],
      ["1080p Webcam with Microphone", "Plug-and-play webcam with an adjustable privacy cover.", "Clearview", 59.99, "photo-1587825140708-dfaf72ae4b04"]
    ]
  },
  home: {
    label: "Home",
    products: [
      ["Adjustable Desk Lamp", "Dimmable LED task lamp with a flexible neck and weighted base.", "Hearth & Hall", 39.99, "photo-1507473885765-e6ed057f782c"],
      ["Stoneware Dinner Set", "Four-piece ceramic place setting with a simple matte glaze.", "Cedar House", 54.99, "photo-1603199506016-b9a594b593c0"],
      ["Woven Storage Basket", "Hand-finished basket for blankets, toys, or everyday storage.", "Common Ground", 28.5, "photo-1593085260707-5377ba37f868"],
      ["Cotton Throw Blanket", "Soft woven cotton throw sized for a sofa or reading chair.", "Daywell", 44.99, "photo-1600210492486-724fe5c67fb0"],
      ["Glass Water Carafe", "Reusable glass carafe with a removable pour-through lid.", "Clearbrook", 22.99, "photo-1544787219-7f47ccb76574"]
    ]
  },
  fashion: {
    label: "Fashion",
    products: [
      ["Everyday Canvas Backpack", "Lightweight backpack with a padded laptop sleeve and front pocket.", "Wayfarer Goods", 48, "photo-1553062407-98eeb64c6a62"],
      ["Classic Cotton T-Shirt", "Regular-fit cotton tee with a reinforced neckline.", "Form & Thread", 24, "photo-1521572163474-6864f9cf17ab"],
      ["Road Running Shoes", "Breathable mesh running shoes with a cushioned midsole and grippy rubber outsole.", "Pace Studio", 68, "photo-1552346154-21d32810aba3"],
      ["Lightweight Travel Jacket", "Packable water-resistant layer with a drawcord hood.", "Northline", 92, "photo-1544923246-77307dd654cb"],
      ["Minimal Crossbody Bag", "Compact crossbody bag with an adjustable strap and zip closure.", "Morrow", 36, "photo-1584917865442-de89df76afd3"]
    ]
  },
  "food-grocery": {
    label: "Food & grocery",
    products: [
      ["Whole Bean Breakfast Coffee", "Medium-roast whole beans with chocolate and toasted-nut notes.", "Morning Field", 14.5, "photo-1447933601403-0c6688de566e"],
      ["Organic Rolled Oats", "Whole-grain rolled oats suitable for porridge and baking.", "Harvest Table", 6.25, "photo-1574323347407-f5e1ad6d020b"],
      ["Dark Chocolate Bar", "70% cocoa dark chocolate in a shareable 100 g bar.", "Cocoa Grove", 4.5, "photo-1606313564200-e75d5e30476c"],
      ["Herbal Tea Selection", "Assorted caffeine-free herbal tea bags in a 30-count box.", "Quiet Cup", 8.75, "photo-1544787219-7f47ccb76574"],
      ["Roasted Almond Snack Pack", "Lightly salted roasted almonds in a resealable 200 g pouch.", "Trail Pantry", 7.99, "photo-1508061253366-f7da158b6d46"]
    ]
  },
  books: {
    label: "Books",
    products: [
      ["The Little Book of Everyday Gardening", "A practical illustrated introduction to growing herbs and vegetables.", "Greenhouse Press", 18.99, "photo-1544947950-fa07a98d237f"],
      ["A Walk Through the Night Sky", "An accessible guide to constellations and observing the stars.", "Northbank Books", 21.5, "photo-1519682337058-a94d519337bc"],
      ["The Art of Slow Living", "Short essays and simple ideas for making more room in a busy day.", "Open Page", 16, "photo-1495446815901-a7297e633e8d"],
      ["Weekend Kitchen: Simple Seasonal Meals", "A collection of approachable recipes organized by season.", "Table & Leaf", 27.99, "photo-1512820790803-83ca734da794"],
      ["The Curious Mapmaker", "An illustrated adventure story about maps, places, and discovery.", "Paper Lantern", 12.99, "photo-1476275466078-4007374efbbe"]
    ]
  },
  gaming: {
    label: "Gaming",
    products: [
      ["Wireless Game Controller", "Wireless controller with textured grips and a USB-C charging port.", "Pixel Arcade", 59.99, "photo-1606144042614-b2417e99c4e3"],
      ["Gaming Headset with Microphone", "Over-ear headset with padded earcups and a flip-to-mute mic.", "Level Up", 74.99, "photo-1599669454699-248893623440"],
      ["Mechanical Gaming Keyboard", "Compact wired keyboard with tactile switches and adjustable lighting.", "Keyframe", 89, "photo-1511467687858-23d96c32e4ae"],
      ["Extended Desk Mouse Pad", "Smooth cloth surface with a stitched edge and non-slip base.", "Respawn Works", 19.99, "photo-1527814050087-3793815479db"],
      ["USB-C Game Controller Stand", "Stable desktop stand with a soft-touch finish for one controller.", "Playstead", 14.99, "photo-1606144042614-b2417e99c4e3"]
    ]
  }
};

const imageUrl = photo => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=700&h=500&q=80`;

const productFor = (slug, label, [title, description, brand, price, photo], index) => ({
  id: `sample-${slug}-${index + 1}`,
  source: "sample",
  sourceName: "Sample Product Catalogue",
  title,
  description,
  image: imageUrl(photo),
  price,
  currency: "USD",
  rating: null,
  reviewCount: null,
  brand,
  category: label,
  condition: "Sample listing",
  url: "",
  specs: [],
  matchReason: "Example listing for category browsing",
  dataQuality: "Illustrative sample; price and availability are not live",
  retrievedAt: new Date().toISOString()
});

export function getCategoryCatalog(category) {
  if (category === "all-products") {
    return {
      products: Object.entries(categoryData).flatMap(([slug, data]) =>
        data.products.map((product, index) => productFor(slug, data.label, product, index))
      ),
      notices: [
        "These are illustrative sample listings and stock photos for browsing. Prices, ratings, stock, and availability are not live retail information."
      ]
    };
  }

  const data = categoryData[category];
  if (!data) return null;

  return {
    products: data.products.map((product, index) =>
      productFor(category, data.label, product, index)
    ),
    notices: [
      "These are illustrative sample listings and stock photos for browsing. Prices, ratings, stock, and availability are not live retail information."
    ]
  };
}
