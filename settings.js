// Everything that belongs to THIS shop, always [Persian, English]. Another shop: another settings.js, other colours at the top of shop.css.
// Sample only: no true prices, no true stock.
const GOODS = {                                            // form in cm: thickness, half width, depth of the flutes, fine line, hammer strokes
  fluted: { name: ["شیاردار", "Fluted"], text: ["شیارهای مورب میان دو لبهٔ صیقلی", "Slanted flutes between two polished rims"], form: { T: .17, W: .28, flute: .017, line: 1, hammer: 0 } },
  plain: { name: ["ساده", "Plain"], text: ["یک نوار پهن و صاف", "One broad, smooth band"], form: { T: .165, W: .27, flute: 0, line: 0, hammer: 0 } },
  slim: { name: ["باریک", "Slim"], text: ["همان نوار صاف، نصف پهنا", "The same smooth band, half as wide"], form: { T: .14, W: .135, flute: 0, line: 0, hammer: 0 } },
  hammered: { name: ["چکشی", "Hammered"], text: ["رویهٔ ناهموار با فرورفتگی‌های نرم", "An uneven face with soft dents"], form: { T: .175, W: .30, flute: 0, line: 0, hammer: .34 } } };
const METALS = {                                           // how much red, green and blue the metal throws back (linear light)
  gold: { name: ["زرد", "Yellow"], light: [1, .70, .27] }, white: { name: ["سفید", "White"], light: [.88, .885, .88] }, rose: { name: ["رز", "Rose"], light: [.96, .62, .45] } };
const SIZES = [[50, 1], [52, 1], [54, 0], [56, 1], [58, 1], [60, 0]], MOST = 9, FIRST = "fluted", USUAL = 56;
const WORD = [{ text: "حلقه", at: .37, ring: .54 }, { text: "RING", letter: 1, gap: .07, at: .50, ring: .56 }];      // the big word: which letter wears the ring (none given: the highest), how high on it, width of the ring as part of the letter size
const TALE = [["طلا", "Gold"], ["نور", "Light"], ["شما", "You"]];      // words that the balls of gold build one after the other while the page is scrolled
const WORDS = {
  tale: TALE.reduce((a, w, i) => a.map((t, k) => t + (i ? ["، ", ", "][k] : "") + w[k]), ["", ""]),
  hero: GOODS[FIRST].text,
  brand: ["لئون گلد", "Leon Gold"], title: ["نمونهٔ فروشگاه: حلقه", "Shop sample: ring"], price: ["جای قیمت", "Price goes here"], other: ["EN", "فا"], toOther: ["Read in English", "خواندن به فارسی"],
  ring: ["حلقه", "Ring"], light: ["نور", "Light"], models: ["مدل‌ها", "Models"], size: ["اندازه", "Size"], basket: ["سبد خرید", "Basket"], back: ["برگشت به صفحهٔ اول", "Back to the first page"], nav: ["بخش‌های صفحه", "Parts of the page"],
  pick: ["انتخاب اندازه", "Choose a size"], near: ["از نزدیک", "Up close"], near1: ["چهل و چهار شیار، همه با یک زاویه", "Forty-four flutes, all at one angle"], near2: ["هر شیار یک آینهٔ باریک است", "Every flute is a narrow mirror"],
  pull: ["نور را روی طلا بکشید", "Pull the light across the gold"], metal: ["رنگ طلا", "Colour of the gold"], turn: ["با کشیدن بچرخانید", "Drag to turn it"], four: ["چهار حلقه", "Four rings"], place: ["جای نور", "Place of the light"],
  finger: ["اندازهٔ انگشت", "Your finger’s size"], mm: ["میلی‌متر، دور داخل حلقه", "mm around the inside"], stock: ["عدد، دور داخل حلقه به میلی‌متر است. موجودی‌ها نمونه‌اند.", "The number is the way around the inside, in millimetres. The stock is only a sample."],
  q1: ["اندازه‌ام را چطور بفهمم؟", "How do I find my size?"], a1: ["یک نوار باریک کاغذ را دور انگشت بپیچید و جایی را که به هم می‌رسد علامت بزنید. طول کاغذ تا علامت، به میلی‌متر، همان عدد اندازه است؛ مثلاً ۵۶.", "Wrap a narrow strip of paper around your finger and mark where it meets. The length up to the mark, in millimetres, is your size: 56, for example."],
  q2: ["چه وقتی اندازه بگیرم؟", "When should I measure?"], a2: ["وقتی دست گرم است، نه سرد. انگشت در سرما کمی باریک‌تر می‌شود. بند انگشت را هم در نظر بگیرید؛ حلقه باید از آن رد شود.", "When your hand is warm. A finger gets a little thinner in the cold. Mind the knuckle too: the ring has to pass over it."],
  q3: ["این صفحه واقعی است؟", "Is this page real?"], a3: ["نه، یک نمونه است. حلقه همین حالا در مرورگر شما کشیده می‌شود، قیمت و موجودی واقعی نیستند و سفارشی ثبت نمی‌شود.", "No, it is a sample. The ring is being drawn in your browser right now; price and stock are not real and no order is placed."],
  end: ["حلقهٔ {}، انتخاب اندازه", "{} ring, choose a size"], ringOf: ["حلقهٔ {}", "{} ring"], goldOf: ["طلای {}", "{} gold"], has: ["موجود", "In stock"], none: ["ناموجود", "Sold out"], count: ["تعداد", "How many"], more: ["یکی بیشتر", "One more"], less: ["یکی کمتر", "One less"],
  add: ["افزودن به سبد", "Add to basket"], added: ["به سبد اضافه شد", "Added to the basket"], first: ["اول یک اندازه انتخاب کنید", "Choose a size first"], full: ["از هر اندازه تا {} عدد؛ {} عدد در سبد هست", "Up to {} of each size; {} already in the basket"], lost: ["این مرورگر سبد را نگه نمی‌دارد", "This browser does not keep the basket"],
  empty: ["هنوز حلقه‌ای انتخاب نکرده‌اید.", "You have not chosen a ring yet."], see: ["دیدن حلقه‌ها", "See the rings"], order: ["ثبت سفارش", "Place the order"], sample: ["این یک نمونه است؛ سفارشی ثبت نشد", "This is a sample; no order was placed"], line: ["طلای {}، اندازهٔ {}، {} عدد", "{} gold, size {}, {} pc."], take: ["برداشتن", "Remove"], takeOf: ["برداشتن حلقهٔ {}", "Remove the {} ring"] };
