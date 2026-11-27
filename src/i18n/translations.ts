export type Lang = 'en' | 'vi';

const EN_TRANSLATIONS = {
  // Meta
  'meta.title': 'SOLIA — Extra Virgin Olive Oil',

  // Navbar & Search
  'nav.homeAria': 'SOLIA Home',
  'nav.shop': 'Shop',
  'nav.refills': 'Get Refills',
  'nav.about': 'About',
  'nav.glog': 'Journal',
  'nav.cart': 'Cart [{count}]',
  'nav.openCartAria': 'Open cart with {count} items',
  'nav.searchAria': 'Toggle search',
  'nav.accountAria': 'Account',
  'nav.menuAria': 'Toggle menu',
  'nav.langSwitchAria': 'Switch language',
  'nav.searchLabel': 'Search SOLIA oils and recipes',
  'nav.searchPlaceholder': 'Search Drizzle, Sizzle, chips, focaccia, sear...',
  'nav.clear': 'Clear',
  'nav.products': 'Products ({count})',
  'nav.recipes': 'Journal Recipes ({count})',
  'nav.noProducts': 'No bottles matched "{query}".',
  'nav.noRecipes': 'No recipes matched "{query}".',
  'nav.add': '+ Add',
  'nav.open': 'Open →',
  'nav.bestWithShort': 'Best with {oil}',

  // Hero & Harvest Ticker
  'hero.videoAria': 'Cooking with SOLIA Extra Virgin Olive Oil in a hot pan',
  'hero.headline': 'Extra Virgin Olive Oil makes everything better.',
  'hero.cta': 'SHOP NOW',
  'hero.playVideo': 'Play hero cooking video',
  'hero.pauseVideo': 'Pause hero cooking video',
  'hero.nowServing': 'Now Serving Olives from:',
  'hero.origin': 'Alentejo, Portugal',
  'hero.harvestSeason': 'Harvesting Season:',
  'hero.seasonDates': 'October – January',

  // Promo Carousel
  'promo.sectionAria': 'Featured offers',
  'promo.prev': 'Previous featured offer',
  'promo.next': 'Next featured offer',
  'promo.trio.badge': 'THE DO-IT-ALL SET',
  'promo.trio.title': 'Get The Trio',
  'promo.trio.description': 'Three oils for all your cooking, baking, frying, and dressing.',
  'promo.trio.cta': 'SHOP THE TRIO',
  'promo.chips.badge': 'BACK IN STOCK',
  'promo.chips.title': 'Get The Chips',
  'promo.chips.description':
    'Kettle-cooked exclusively in Sizzle Extra Virgin Olive Oil with Spanish sea salt.',
  'promo.chips.cta': 'GET THE CHIPS',
  'promo.duo.badge': 'FRESHNESS FIRST',
  'promo.duo.title': 'Drizzle & Sizzle',
  'promo.duo.description':
    'Harvested in Alentejo, Portugal and squeezed fresh right into your kitchen.',
  'promo.duo.cta': 'SHOP THE DUO',

  // Fresh Drop Story
  'story.headlineLeft': 'Olive oil so fresh,',
  'story.headlineRight': 'you can taste it.',
  'story.freshHeading': 'FRESH IS BEST',
  'story.freshBody':
    'Our olives are picked from a really big field — then bottled and shipped directly to your door.',
  'story.happyHeading': 'HAPPY OLIVES, HAPPY OIL',
  'story.happyBody':
    'The best olives make the best oil. We particularly love varietals with peppery, fruity tasting notes!',

  // Product Showcase
  'shop.subtitle': 'Olive oil the way it should be.',
  'shop.addToCart': '+ Add to Cart — ${price}',
  'shop.shopAll': 'Shop All →',
  'shop.showFewer': 'Show Fewer ↑',
  'shop.drizzle.tag': 'FINISHING OIL',
  'shop.drizzle.badge': 'PUNCHY',
  'shop.drizzle.subtitle': 'Extra Virgin Olive Oil',
  'shop.drizzle.tagline': 'Made for eating, never heating.',
  'shop.sizzle.tag': 'COOKING OIL',
  'shop.sizzle.badge': 'MELLOW',
  'shop.sizzle.subtitle': 'Extra Virgin Olive Oil',
  'shop.sizzle.tagline': 'Use it every day, in every way.',
  'shop.frizzle.tag': 'HIGH HEAT COOKING OIL',
  'shop.frizzle.badge': 'NEUTRAL',
  'shop.frizzle.subtitle': 'High Heat Cooking Oil',
  'shop.frizzle.tagline': 'Your new high heat kitchen hero.',
  'shop.trio.tag': 'THE DO-IT-ALL SET',
  'shop.trio.badge': 'BEST VALUE',
  'shop.trio.subtitle': 'Drizzle + Sizzle + Frizzle',
  'shop.trio.tagline': 'Three oils for every flame, pan, and plate.',
  'shop.chips.tag': 'PANTRY SNACK',
  'shop.chips.badge': 'BACK IN STOCK',
  'shop.chips.name': 'SOLIA Potato Chips (4-Pack)',
  'shop.chips.subtitle': 'Kettle-Cooked in Sizzle EVOO',
  'shop.chips.tagline': 'Shatteringly crisp with Spanish sea salt.',

  // Fun Facts
  'funFact.sectionAria': 'Olive oil fun facts',
  'funFact.prev': 'Previous fun fact',
  'funFact.next': 'Next fun fact',
  'funFact.0': 'Olives are actually a fruit, and olive oil is their juice. Fresh is best!',
  'funFact.1': "A chicken can live for MONTHS with its head cut off. Isn't that crazy??",
  'funFact.2':
    'Our Picual olives are harvested early in October when antioxidants and peppery flavor peak.',
  'funFact.3':
    "Squeeze bottles aren't just fun — they keep oxygen out so your olive oil stays fresh longer.",

  // Ways to SOLIA
  'ways.marquee': 'SO MANY WAYS TO SOLIA',
  'ways.chooseMethod': 'Choose a cooking method',
  'ways.moreRecipes': 'More Recipes On The Journal',
  'ways.recipePrefix': 'Recipe:',
  'ways.bestWith': 'Best with SOLIA {oil}',
  'ways.makeThisDish': 'MAKE THIS DISH →',
  'ways.verb.sear': 'Sear',
  'ways.verb.fry': 'Fry',
  'ways.verb.grill': 'Grill',
  'ways.verb.roast': 'Roast',
  'ways.verb.bake': 'Bake',
  'ways.verb.garnish': 'Garnish',
  'ways.verb.knead': 'Knead',
  'ways.title.sear': 'Vermouth Braised Beef with Herb Relish',
  'ways.title.fry': 'Crispy Halloumi & Shallot Pan-Fry',
  'ways.title.grill': 'Charred Summer Squash & Lemon Herb Skewers',
  'ways.title.roast': 'Jammy Tomato & Garlic Confit Roast',
  'ways.title.bake': 'Blood Orange & Rosemary Olive Oil Cake',
  'ways.title.garnish': 'Stracciatella, Peaches & Peppery Drizzle Plate',
  'ways.title.knead': 'Dimpled Rosemary & Sea Salt Focaccia',

  // Olive Grove
  'grove.sectionAria': 'Our olive grove story',
  'grove.badge': 'NOW SERVING OLIVES FROM',
  'grove.origin': 'Alentejo, Portugal',
  'grove.season': 'Harvesting Season: October – January',
  'grove.headline': 'Made by people who take olives very seriously.',
  'grove.cta': 'Learn More About Us',

  // Social Strip
  'social.sectionAria': 'Community kitchen gallery',
  'social.heading': "See what else we're cooking up:",
  'social.followUs': 'FOLLOW US',
  'social.caption.0': 'Sunday sear + vermouth braise finished with a heavy pour of Drizzle.',
  'social.caption.1': 'Baking with Sizzle makes every crumb taste like summer.',
  'social.caption.2': 'Pass the green bottles — dinner club at golden hour.',
  'social.caption.3': 'Olive oil pancakes + flaky salt. Trust the squeeze.',
  'social.caption.4': 'High-heat char meets bright Picual pepperiness.',
  'social.caption.5': 'One sheet pan, a generous squeeze, zero leftovers.',

  // Footer
  'footer.blurb': 'Friends let friends know about fresh products and content.',
  'footer.emailLabel': 'Your Email',
  'footer.emailPlaceholder': 'Your Email',
  'footer.submit': 'SUBMIT',
  'footer.subscribed':
    "You're on the list! Fresh harvests, pantry drops, and SOLIA Journal recipes headed your way.",
  'footer.invalidEmail':
    'Please enter a valid email address so we can send you the good stuff.',
  'footer.col.shop': 'Shop',
  'footer.col.about': 'About Us',
  'footer.col.social': 'Social',
  'footer.link.chips': 'SOLIA Potato Chips',
  'footer.link.refills': 'Refill Cans',
  'footer.link.ourStory': 'Our Story',
  'footer.link.harvestOrigin': 'Harvest & Origin',
  'footer.link.recipes': 'Journal (Recipes)',
  'footer.link.storeLocator': 'Store Locator',
  'footer.link.wholesale': 'Wholesale',
  'footer.link.faq': 'FAQ',
  'footer.privacy': 'Privacy Policy',
  'footer.terms': 'Terms of Use',
  'footer.copyright': '© SOLIA 2026',

  // Cart Drawer
  'cart.dialogAria': 'Shopping cart',
  'cart.bagLabel': 'YOUR PANTRY BAG',
  'cart.title': 'Cart ({count})',
  'cart.close': 'Close cart',
  'cart.freeShippingUnlocked': 'You unlocked FREE shipping!',
  'cart.freeShippingRemaining':
    'Add ${amount} more for free shipping (over ${threshold})',
  'cart.orderConfirmedBadge': '✦ ORDER CONFIRMED ✦',
  'cart.orderConfirmedTitle': 'Fresh oil is on the way.',
  'cart.orderConfirmedBody':
    'Thanks for squeezing with SOLIA! Your kitchen lineup is being packed fresh.',
  'cart.continueExploring': 'Continue Exploring',
  'cart.empty': 'Your cart is empty.',
  'cart.emptyBody':
    'Start with our full kitchen lineup and save on Drizzle, Sizzle, and Frizzle.',
  'cart.quickAdd': '+ Quick Add (${price})',
  'cart.decreaseQty': 'Decrease quantity of {name}',
  'cart.increaseQty': 'Increase quantity of {name}',
  'cart.quantity': 'Quantity',
  'cart.remove': 'Remove',
  'cart.subtotal': 'Subtotal',
  'cart.shippingNote': 'Shipping & taxes calculated at checkout.',
  'cart.checkout': 'Proceed to Checkout — ${subtotal}',

  // Recipe Modal
  'recipe.badge': '✦ SOLIA JOURNAL · {verb} ✦',
  'recipe.close': 'Close recipe modal',
  'recipe.bestWith': 'BEST WITH: SOLIA {oil}',
  'recipe.ingredients': 'INGREDIENTS',
  'recipe.steps': 'STEPS',
  'recipe.recommendedOil': 'RECOMMENDED OIL',
  'recipe.oilLine': 'SOLIA {name} — ${price}',
  'recipe.shopOil': 'Shop This Oil',

  // Account Modal
  'account.dialogAria': 'SOLIA Account',
  'account.badge': '✦ SOLIA CLUB ✦',
  'account.welcomeBack': 'Welcome back.',
  'account.yourPantry': 'Your Pantry.',
  'account.close': 'Close account modal',
  'account.signedInAs':
    'Signed in as {email}. Manage your squeeze refills and fresh harvest drops anytime.',
  'account.signOut': 'Sign Out',
  'account.signInPrompt':
    'Sign in with your email to track refills, manage subscriptions, and save recipes.',
  'account.emailLabel': 'Email address',
  'account.emailPlaceholder': 'you@kitchen.com',
  'account.continue': 'Continue',
} as const;

export type TranslationKey = keyof typeof EN_TRANSLATIONS;

const VI_TRANSLATIONS: Record<TranslationKey, string> = {
  // Meta
  'meta.title': 'SOLIA — Dầu Ô-liu Nguyên Chất Ép Lạnh',

  // Navbar & Search
  'nav.homeAria': 'Trang chủ SOLIA',
  'nav.shop': 'Cửa hàng',
  'nav.refills': 'Nạp đầy chai',
  'nav.about': 'Về SOLIA',
  'nav.glog': 'Công thức',
  'nav.cart': 'Giỏ [{count}]',
  'nav.openCartAria': 'Mở giỏ hàng có {count} sản phẩm',
  'nav.searchAria': 'Bật/tắt tìm kiếm',
  'nav.accountAria': 'Tài khoản',
  'nav.menuAria': 'Bật/tắt menu',
  'nav.langSwitchAria': 'Đổi ngôn ngữ',
  'nav.searchLabel': 'Tìm kiếm dầu SOLIA và công thức nấu ăn',
  'nav.searchPlaceholder': 'Tìm Drizzle, Sizzle, khoai tây chiên, focaccia, áp chảo...',
  'nav.clear': 'Xoá',
  'nav.products': 'Sản phẩm ({count})',
  'nav.recipes': 'Công thức bếp ({count})',
  'nav.noProducts': 'Không tìm thấy sản phẩm cho "{query}".',
  'nav.noRecipes': 'Không tìm thấy công thức cho "{query}".',
  'nav.add': '+ Thêm',
  'nav.open': 'Mở →',
  'nav.bestWithShort': 'Hợp nhất với {oil}',

  // Hero & Harvest Ticker
  'hero.videoAria': 'Nấu ăn với dầu ô-liu nguyên chất SOLIA trên chảo nóng',
  'hero.headline': 'Dầu ô-liu nguyên chất làm mọi món ăn ngon hơn.',
  'hero.cta': 'MUA NGAY',
  'hero.playVideo': 'Phát video nấu ăn',
  'hero.pauseVideo': 'Tạm dừng video nấu ăn',
  'hero.nowServing': 'Vụ ô-liu hiện tại từ:',
  'hero.origin': 'Alentejo, Bồ Đào Nha',
  'hero.harvestSeason': 'Mùa thu hoạch:',
  'hero.seasonDates': 'Tháng 10 – Tháng 1',

  // Promo Carousel
  'promo.sectionAria': 'Ưu đãi nổi bật',
  'promo.prev': 'Ưu đãi trước',
  'promo.next': 'Ưu đãi tiếp theo',
  'promo.trio.badge': 'BỘ BA ĐA NĂNG',
  'promo.trio.title': 'Chọn Bộ Ba Trio',
  'promo.trio.description': 'Ba chai dầu cho mọi kiểu nấu, nướng, chiên và trộn gỏi mỗi ngày.',
  'promo.trio.cta': 'MUA BỘ BA TRIO',
  'promo.chips.badge': 'VỪA VỀ HÀNG',
  'promo.chips.title': 'Khoai Tây Chiên',
  'promo.chips.description':
    'Chiên thủ công hoàn toàn trong dầu ô-liu nguyên chất Sizzle cùng muối biển Tây Ban Nha.',
  'promo.chips.cta': 'MUA KHOAI TÂY CHIÊN',
  'promo.duo.badge': 'TƯƠI MỚI HÀNG ĐẦU',
  'promo.duo.title': 'Drizzle & Sizzle',
  'promo.duo.description':
    'Thu hoạch tại Alentejo, Bồ Đào Nha và đóng chai tươi gửi thẳng đến gian bếp nhà bạn.',
  'promo.duo.cta': 'MUA CẶP ĐÔI',

  // Fresh Drop Story
  'story.headlineLeft': 'Dầu ô-liu tươi mới,',
  'story.headlineRight': 'chạm vị ngay đầu lưỡi.',
  'story.freshHeading': 'TƯƠI NHẤT MỚI NGON',
  'story.freshBody':
    'Trái ô-liu của chúng tôi được hái từ cánh đồng rộng lớn — ép tươi, đóng chai và giao thẳng đến tận nhà bạn.',
  'story.happyHeading': 'Ô-LIU HẠNH PHÚC, DẦU TUYỆT HẢO',
  'story.happyBody':
    'Những trái ô-liu ngon nhất tạo nên chai dầu ngon nhất. Chúng tôi đặc biệt mê giống Picual có hậu cay nhẹ và hương trái cây tươi!',

  // Product Showcase
  'shop.subtitle': 'Dầu ô-liu đúng chuẩn phải như thế.',
  'shop.addToCart': '+ Thêm vào giỏ — ${price}',
  'shop.shopAll': 'Xem tất cả →',
  'shop.showFewer': 'Thu gọn ↑',
  'shop.drizzle.tag': 'DẦU RƯỚI HOÀN THIỆN',
  'shop.drizzle.badge': 'ĐẬM VỊ',
  'shop.drizzle.subtitle': 'Dầu Ô-liu Nguyên Chất',
  'shop.drizzle.tagline': 'Dành để thưởng thức trực tiếp, không đun nóng.',
  'shop.sizzle.tag': 'DẦU NẤU MỖI NGÀY',
  'shop.sizzle.badge': 'ÊM DỊU',
  'shop.sizzle.subtitle': 'Dầu Ô-liu Nguyên Chất',
  'shop.sizzle.tagline': 'Dùng mỗi ngày, hợp mọi kiểu chế biến.',
  'shop.frizzle.tag': 'DẦU NẤU NHIỆT CAO',
  'shop.frizzle.badge': 'TRUNG TÍNH',
  'shop.frizzle.subtitle': 'Dầu Ô-liu Chịu Nhiệt Cao',
  'shop.frizzle.tagline': 'Trợ thủ đắc lực cho món áp chảo và chiên giòn.',
  'shop.trio.tag': 'BỘ BA ĐA NĂNG',
  'shop.trio.badge': 'TIẾT KIỆM NHẤT',
  'shop.trio.subtitle': 'Drizzle + Sizzle + Frizzle',
  'shop.trio.tagline': 'Ba chai dầu cho mọi ngọn lửa, chiếc chảo và đĩa ăn.',
  'shop.chips.tag': 'MÓN ĂN VẶT BẾP NHÀ',
  'shop.chips.badge': 'VỪA VỀ HÀNG',
  'shop.chips.name': 'Khoai Tây Chiên SOLIA (Lốc 4 gói)',
  'shop.chips.subtitle': 'Chiên bằng dầu Sizzle EVOO',
  'shop.chips.tagline': 'Giòn rụm cùng muối biển Tây Ban Nha.',

  // Fun Facts
  'funFact.sectionAria': 'Sự thật thú vị về dầu ô-liu',
  'funFact.prev': 'Sự thật trước',
  'funFact.next': 'Sự thật tiếp theo',
  'funFact.0': 'Ô-liu thực ra là một loại trái cây, và dầu ô-liu chính là nước ép tươi của nó!',
  'funFact.1': 'Một con gà có thể sống hàng THÁNG dù mất đầu. Nghe có điên rồ không cơ chứ??',
  'funFact.2':
    'Trái ô-liu Picual được thu hoạch sớm vào tháng 10 khi chất chống oxy hóa và vị cay thơm đạt đỉnh.',
  'funFact.3':
    'Chai bóp không chỉ vui tay — nó còn ngăn oxy lọt vào giúp dầu ô-liu giữ trọn vị tươi lâu hơn.',

  // Ways to SOLIA
  'ways.marquee': 'MUÔN VÀN CÁCH DÙNG SOLIA',
  'ways.chooseMethod': 'Chọn phương pháp nấu',
  'ways.moreRecipes': 'Xem thêm công thức bếp',
  'ways.recipePrefix': 'Công thức:',
  'ways.bestWith': 'Ngon nhất với SOLIA {oil}',
  'ways.makeThisDish': 'LÀM MÓN NÀY →',
  'ways.verb.sear': 'Áp chảo',
  'ways.verb.fry': 'Chiên giòn',
  'ways.verb.grill': 'Nướng lửa',
  'ways.verb.roast': 'Nướng lò',
  'ways.verb.bake': 'Làm bánh',
  'ways.verb.garnish': 'Rưới tươi',
  'ways.verb.knead': 'Nhào bột',
  'ways.title.sear': 'Bò Hầm Rượu Vermouth & Xốt Thảo Mộc',
  'ways.title.fry': 'Phô Mai Halloumi & Hành Tím Áp Chảo Giòn',
  'ways.title.grill': 'Xiên Bí Ngòi Nướng Chanh & Thảo Mộc',
  'ways.title.roast': 'Cà Chua Bi & Tỏi Nướng Dầu Ô-liu Mềm Tan',
  'ways.title.bake': 'Bánh Bông Lan Cam Đỏ & Hương Thảo Dầu Ô-liu',
  'ways.title.garnish': 'Phô Mai Stracciatella, Đào Chín & Rưới Drizzle',
  'ways.title.knead': 'Bánh Mì Focaccia Hương Thảo & Muối Biển',

  // Olive Grove
  'grove.sectionAria': 'Câu chuyện vườn ô-liu của chúng tôi',
  'grove.badge': 'VỤ Ô-LIU HIỆN TẠI TỪ',
  'grove.origin': 'Alentejo, Bồ Đào Nha',
  'grove.season': 'Mùa thu hoạch: Tháng 10 – Tháng 1',
  'grove.headline': 'Làm nên bởi những người cực kỳ nghiêm túc với trái ô-liu.',
  'grove.cta': 'Tìm hiểu thêm về SOLIA',

  // Social Strip
  'social.sectionAria': 'Thư viện gian bếp cộng đồng',
  'social.heading': 'Xem tụi mình đang nấu gì tiếp theo:',
  'social.followUs': 'THEO DÕI NGAY',
  'social.caption.0': 'Bò áp chảo hầm vermouth cuối tuần, rưới đẫm Drizzle thơm lừng.',
  'social.caption.1': 'Nướng bánh bằng Sizzle cho cốt bánh ẩm mượt như nắng hè.',
  'social.caption.2': 'Chuyền tay nhau chai xanh — tiệc tối giờ vàng thật chill.',
  'social.caption.3': 'Bánh kếp dầu ô-liu + muối vảy. Tin vào cú bóp tay đi.',
  'social.caption.4': 'Vị nướng xém lửa hòa quyện hậu cay tươi của giống Picual.',
  'social.caption.5': 'Một khay rau củ nướng, một lượt dầu tươi, sạch bóng không dư.',

  // Footer
  'footer.blurb': 'Bạn bè tốt luôn mách nhau sản phẩm mới và công thức ngon.',
  'footer.emailLabel': 'Email của bạn',
  'footer.emailPlaceholder': 'Email của bạn',
  'footer.submit': 'ĐĂNG KÝ',
  'footer.subscribed':
    'Bạn đã vào danh sách! Vụ thu hoạch mới, quà bếp và công thức SOLIA đang trên đường đến.',
  'footer.invalidEmail': 'Vui lòng nhập địa chỉ email hợp lệ để nhận tin tức tươi mới nhất.',
  'footer.col.shop': 'Cửa hàng',
  'footer.col.about': 'Về SOLIA',
  'footer.col.social': 'Mạng xã hội',
  'footer.link.chips': 'Khoai Tây Chiên SOLIA',
  'footer.link.refills': 'Lon Nạp Đầy',
  'footer.link.ourStory': 'Câu chuyện thương hiệu',
  'footer.link.harvestOrigin': 'Thu hoạch & Nguồn gốc',
  'footer.link.recipes': 'Sổ Tay Công Thức',
  'footer.link.storeLocator': 'Điểm bán hàng',
  'footer.link.wholesale': 'Hợp tác phân phối',
  'footer.link.faq': 'Câu hỏi thường gặp',
  'footer.privacy': 'Chính sách bảo mật',
  'footer.terms': 'Điều khoản sử dụng',
  'footer.copyright': '© SOLIA 2026',

  // Cart Drawer
  'cart.dialogAria': 'Giỏ hàng',
  'cart.bagLabel': 'TÚI BẾP CỦA BẠN',
  'cart.title': 'Giỏ hàng ({count})',
  'cart.close': 'Đóng giỏ hàng',
  'cart.freeShippingUnlocked': 'Bạn đã mở khóa MIỄN PHÍ vận chuyển!',
  'cart.freeShippingRemaining':
    'Thêm ${amount} nữa để được miễn phí giao hàng (đơn trên ${threshold})',
  'cart.orderConfirmedBadge': '✦ ĐÃ XÁC NHẬN ĐƠN HÀNG ✦',
  'cart.orderConfirmedTitle': 'Dầu tươi đang trên đường đến.',
  'cart.orderConfirmedBody':
    'Cảm ơn bạn đã chọn SOLIA! Bộ sản phẩm gian bếp của bạn đang được đóng gói tươi mới.',
  'cart.continueExploring': 'Tiếp tục khám phá',
  'cart.empty': 'Giỏ hàng đang trống.',
  'cart.emptyBody':
    'Bắt đầu với trọn bộ gia vị bếp và tiết kiệm với Drizzle, Sizzle và Frizzle.',
  'cart.quickAdd': '+ Thêm nhanh (${price})',
  'cart.decreaseQty': 'Giảm số lượng {name}',
  'cart.increaseQty': 'Tăng số lượng {name}',
  'cart.quantity': 'Số lượng',
  'cart.remove': 'Xoá',
  'cart.subtotal': 'Tạm tính',
  'cart.shippingNote': 'Phí giao hàng và thuế được tính ở bước thanh toán.',
  'cart.checkout': 'Tiến hành thanh toán — ${subtotal}',

  // Recipe Modal
  'recipe.badge': '✦ SỔ TAY SOLIA · {verb} ✦',
  'recipe.close': 'Đóng công thức',
  'recipe.bestWith': 'HỢP NHẤT: SOLIA {oil}',
  'recipe.ingredients': 'NGUYÊN LIỆU',
  'recipe.steps': 'CÁCH LÀM',
  'recipe.recommendedOil': 'DẦU KHUYÊN DÙNG',
  'recipe.oilLine': 'SOLIA {name} — ${price}',
  'recipe.shopOil': 'Mua chai dầu này',

  // Account Modal
  'account.dialogAria': 'Tài khoản SOLIA',
  'account.badge': '✦ CÂU LẠC BỘ SOLIA ✦',
  'account.welcomeBack': 'Chào mừng trở lại.',
  'account.yourPantry': 'Gian bếp của bạn.',
  'account.close': 'Đóng cửa sổ tài khoản',
  'account.signedInAs':
    'Đã đăng nhập với {email}. Quản lý lịch nạp dầu và các đợt thu hoạch mới bất cứ lúc nào.',
  'account.signOut': 'Đăng xuất',
  'account.signInPrompt':
    'Đăng nhập bằng email để theo dõi đơn hàng, quản lý gói nạp dầu và lưu công thức yêu thích.',
  'account.emailLabel': 'Địa chỉ email',
  'account.emailPlaceholder': 'ban@gianbep.com',
  'account.continue': 'Tiếp tục',
};

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: EN_TRANSLATIONS,
  vi: VI_TRANSLATIONS,
};
