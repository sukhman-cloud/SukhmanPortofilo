// Platform playbooks for the Business section.
// Research date: December 2026. Rules and fees change often — har number de naal source check karo.
// Text is Roman Punjabi; English platform words kept as they are.

import type { Platform } from "./types";

export const PLATFORMS: Platform[] = [
  // ───────────────────────────── YOUTUBE ─────────────────────────────
  {
    id: "youtube",
    name: "YouTube (long videos + Shorts)",
    oneLine:
      "India da sab ton vadda video search engine — lambe videos naal trust te kamai dovein bande ne, Shorts naal reach. Ads da paisa tad milda hai jad tusi YPP vich aa jaande ho, par asli kamai aksar brand deals, affiliate te apne product ton hundi hai.",
    howPays: [
      "Ad revenue (AdSense): long videos te creator nu 55% share, Shorts te Shorts pool da 45% (views de hisaab naal) — sirf higher YPP tier (1,000 subs) te.",
      "YouTube Premium revenue: Premium members tuhada video dekhan te hissa — eh vi higher tier te.",
      "Fan funding: Channel Memberships, Super Thanks, Super Chat, Super Stickers — eh expanded YPP (500 subs) ton hi khul sakde ne.",
      "YouTube Shopping affiliate (India): Flipkart, Myntra, Nykaa, Purplle varge partners de products video vich tag karo, sale te commission. 2026 vich Amazon, AJIO, Meesho, Snapdeal, Tata CLiQ judan di announcement hoyi si.",
      "Brand deals / sponsorships: brand sidha tuhanu pay karda hai — India vich chhote niche channels lai sab ton vadda source.",
      "Apna product/service: course, ebook, consultation, physical product — video traffic nu apne link te bhejo.",
    ],
    rules: [
      { label: "Expanded YPP (fan funding + Shopping)", value: "500 subscribers + 3 public uploads pichhle 90 dina vich + (3,000 watch hours 12 mahine vich YA 3 million Shorts views 90 dina vich). India vich available." },
      { label: "Higher tier (ads + Premium share)", value: "1,000 subscribers + (4,000 watch hours 12 mahine vich YA 10 million Shorts views 90 dina vich). Shorts feed de watch hours long-form wale 4,000 vich nahi gine jaande." },
      { label: "1 Feb 2027 ton badlaav (Aug 2026 report)", value: "News reports anusaar navein applicants lai ads/Premium tier: 1,000 subs + 8,000 watch hours (365 din) YA 20 million Shorts views (90 din). Purane members lai Shorts ad share chalu rakhan nu 10 million Shorts views / 90 din. YouTube Help page te vi likhea hai ke 1 Feb 2027 ton YPP update aa reha hai te terms 31 Jan 2027 tak accept karne ne — exact numbers YouTube Studio vich check kar lao." },
      { label: "Hor shartan", value: "2-Step Verification on, ik active AdSense for YouTube account linked, monetization policies follow karo. Review aam taur te lagbhag 1 mahina; reject hon te 21 dina vich appeal." },
      { label: "Inauthentic content (15 July 2025)", value: "'Repetitious content' da naam badal ke 'inauthentic content' — mass-produced, ikko jehe template wale videos (e.g. same AI voice naal slideshow stories) YPP ton bahar ho sakde ne. AI tools allowed ne, par content original te value wala hona chahida." },
      { label: "US tax (India creators)", value: "AdSense vich US tax info bharo: India-US treaty naal sirf US viewers wali kamai te 15% withholding. Tax info na bharo taan 24% saari duniya di kamai ton kat sakda hai." },
      { label: "Payout", value: "AdSense ton Indian bank account vich INR. Minimum payout threshold AdSense vich dikhda hai — check kar lao. Indian income tax/GST lai CA naal gall karo (foreign income export of services ban sakdi hai)." },
    ],
    works: [
      "Shopping/review content: YouTube anusaar India vich July 2025 vich 200 million+ logged-in users ne shopping searches kitiyan te shopping watch time 250%+ vadhia (Feb 2024–Feb 2025). Affiliate tagging wale videos vadh rahe ne.",
      "Search-based long videos (how-to, comparison, 'best X under ₹Y', recipe, exam/skill tutorials) — saalan tak views dinde ne.",
      "Shorts nu discovery lai varto te har Short ton apne long video ya product link vall bhejo; sirf Shorts ad money te nirbhar na raho (bahut ghat RPM).",
      "Hindi/Punjabi regional language content — chhota competition, loyal audience.",
      "Face-less par apni awaaz te apni research wala content (screen recording, hands-only cooking/craft) — original hona chahida, template nahi.",
    ],
    avoid: [
      "Doosreyan de clips, movie scenes, songs re-upload karna — copyright strike te 'reused content' karke YPP reject.",
      "AI naal ikko jehe 50 videos bana ke upload karna — July 2025 policy de baad monetization jaa sakdi hai.",
      "Sub4sub, view kharidna, fake engagement — channel terminate ho sakda hai.",
      "Bachiyan (kids) nu target karke content bina 'made for kids' setting de — fine/limits.",
      "Pehle din equipment te ₹20,000+ kharach karna. Phone + saaf awaaz kaafi hai.",
      "Sirf ads di aas te channel chalana — Indian audience da ad RPM ghat hunda hai, isliye pehle din ton product/affiliate plan rakho.",
    ],
    plan30: [
      "Hafta 1: Ik niche chuno (e.g. Punjabi recipes, Canva tutorials, stitching). 20 search topics YouTube search bar de autocomplete ton likho. Channel banao, 2-Step Verification on karo.",
      "Hafta 2: 3 long videos (6-10 min) record karo — title vich search wala phrase, saaf thumbnail (3-4 shabad). Har long video ton 2 Shorts kaddo.",
      "Hafta 3: 2 hor long videos + 4 Shorts. YouTube Studio vich CTR te 'average view duration' dekho; jis video da retention changa, us topic te hor banao.",
      "Hafta 4: Description vich ik free cheez (WhatsApp channel/Telegram ya free PDF) da link pao taaki audience tuhadi apni bane. Affiliate (Amazon Associates ya EarnKaro) da link sahi disclosure naal jodo. 30 din baad: 5+ long, 10+ Shorts — hun analytics dekh ke agla mahina plan karo.",
    ],
    goodFor: ["Teaching/tutorials", "Recipes & home skills", "Product reviews + affiliate", "Coaching/course vechna", "Regional language creators"],
    sources: [
      { label: "YouTube Help: YPP overview & eligibility", url: "https://support.google.com/youtube/answer/72851?hl=en" },
      { label: "YouTube Help: Expanded YPP (500 subs tier, India)", url: "https://support.google.com/youtube/answer/13429240?hl=en" },
      { label: "YouTube Help: Shorts monetization (45% share)", url: "https://support.google.com/youtube/answer/12504220?hl=en" },
      { label: "YouTube Help: US tax for YouTube earnings", url: "https://support.google.com/youtube/answer/10391362?hl=en" },
      { label: "Google India blog: creator-led shopping (Oct 2025)", url: "https://blog.google/intl/en-in/products/platforms/fueling-the-next-era-of-creator-led-shopping-experiences-in-india/" },
    ],
  },

  // ───────────────────────────── INSTAGRAM ─────────────────────────────
  {
    id: "instagram",
    name: "Instagram (Reels, Stories, Broadcast)",
    oneLine:
      "India vich creators da sab ton vadda adda. Instagram aap tuhanu views da paisa lagbhag nahi dinda — kamai brand deals, collabs, affiliate te apne product/service vechan ton hundi hai. Reels reach dinde ne, DMs sale karde ne.",
    howPays: [
      "Brand deals / paid partnerships: brand sidha pay karda hai (paise, free product, ya dovein). 'Paid partnership' label lazmi.",
      "Partnership ads: brand tuhada Reel apne ads vich boost karda hai — extra fee mangi ja sakdi hai.",
      "Creator Marketplace: Feb 2024 ton India vich — brands tuhanu lab ke deal offer kar sakde ne.",
      "Gifts (Stars) on Reels: India vich May 2023 vich launch; fans Stars kharid ke gift karde, creator nu $0.01 prati Star monthly. Eligibility Professional Dashboard vich check kar lao.",
      "Subscriptions: Sept 2023 di Instagram list vich India shamil si; follower threshold Professional Dashboard vich dekh lao (sources vich 10,000 vs 5,000 da farak hai).",
      "Affiliate links (Stories/bio/DM), apna product (Topmate/Instamojo/Razorpay link), services (DM ton booking).",
    ],
    rules: [
      { label: "Age", value: "Subscriptions, Gifts te Creator Marketplace lai 18+ te Professional (Creator/Business) account lazmi." },
      { label: "Monetization tools da status", value: "Kehda tool tuhade account te on hai, eh sirf Professional Dashboard > Monetization vich pakka pata lagda hai — internet blogs de follower numbers aapas vich milde nahi, isliye check kar lao." },
      { label: "Originality rule (30 April 2026)", value: "Jo accounts zyadatar doosreyan da content repost karde ne (aggregators), ohna nu recommendations (Explore/Reels feed) vich dikhana band. Instagram mahine bhar de posts dekh ke faisla karda hai. Repost karna hai taan us nu 'significantly' badlo." },
      { label: "Branded content", value: "Har paid deal te 'Paid partnership' label lagao. India vich ASCI influencer guidelines vi #ad/disclosure mangdiyan ne." },
      { label: "Fees", value: "Brand deal te Instagram koi cut nahi lainda (sidhi deal). Gifts/Subscriptions de cut/payout method dashboard vich dekho — check kar lao." },
    ],
    works: [
      "Original Reels jinna vich pehle 1-2 second vich hook hove + on-screen text (bahut log bina awaaz dekhde ne).",
      "Carousels for saves: checklist, 'X galtiyan', recipe steps — saves te shares reach vadhaunde ne.",
      "'Comment karo KEYWORD, main DM karangi' — DM automation naal free guide bhejna te fir paid product offer karna (India vich creators bahut varat rahe ne).",
      "Nano/micro creators (1k-50k) lai local brands (boutique, salon, cafe, D2C) naal barter ton paid deals vall jaana.",
      "Broadcast channel: apne pakke followers nu offers/updates — sale lai vadhiya.",
    ],
    avoid: [
      "Doosreyan de viral Reels download karke repost — April 2026 ton recommendations band ho sakdiyan ne.",
      "Followers/likes kharidna ya engagement pods — brands tools naal fake followers pakad lainde ne, te reach dig jaandi hai.",
      "Watermark wale (dujje app de logo wale) videos post karna.",
      "Bina label de paid promotion — Instagram te ASCI dono da masla.",
      "Har trending audio te bina niche de video — followers aunde ne par kharidar nahi.",
      "Personal number/ghar da pata public karna — safety pehle (business email te alag number rakho).",
    ],
    plan30: [
      "Hafta 1: Professional (Creator) account banao. Bio: tusi kis di ki madad karde ho + ik link (free cheez). 3 content pillars chuno (e.g. tips, behind-the-scenes, results).",
      "Hafta 2: Rozana 1 Reel (15-30 sec) + 2 carousels hafte vich. Insights vich 'shares' te 'saves' note karo.",
      "Hafta 3: Ik free lead magnet banao (1-page PDF/checklist) te 'comment KEYWORD' wala Reel chalao. Broadcast channel shuru karo.",
      "Hafta 4: Ik chhota paid offer launch karo (₹99-499 da guide, ya ₹299 consultation) Topmate/Instamojo/Razorpay link naal. 5 local/D2C brands nu media kit (followers, reach, 3 best Reels) naal DM/email karo. Professional Dashboard vich Monetization tab check karo.",
    ],
    goodFor: ["Fashion/beauty/lifestyle", "Home business (food, crafts, boutique)", "Coaching & services", "Digital products", "Local business promotion"],
    sources: [
      { label: "Instagram Creators blog: Subscriptions expansion (India listed)", url: "https://creators.instagram.com/blog/bringing-subscriptions-to-more-creators-on-instagram" },
      { label: "Instagram Business blog: Creator Marketplace expansion (Feb 2024)", url: "https://business.instagram.com/blog/creatormarketplaceexpansion" },
      { label: "TechCrunch: Instagram restricts aggregators (30 Apr 2026)", url: "https://techcrunch.com/2026/04/30/instagram-restricts-reach-of-content-aggregators-in-new-crackdown/" },
      { label: "Business Today: Instagram Gifts in India (May 2023)", url: "https://businesstoday.in/technology/news/story/instagram-introduces-gifts-and-new-editing-features-for-reels-in-india-381702-2023-05-17" },
    ],
  },

  // ───────────────────────────── FACEBOOK ─────────────────────────────
  {
    id: "facebook",
    name: "Facebook (Page, Reels, Groups)",
    oneLine:
      "Punjab de pinda-shehra vich 30+ umar di audience hale vi Facebook te hai. Meta da Content Monetization program views te pay karda hai par invite-only hai — Groups te Page naal local sale vi chal sakdi hai.",
    howPays: [
      "Content Monetization: Reels, lambe videos, Stories, photo te text posts te qualified views de hisaab naal paisa (5 second ton ghat te repeat views nahi gine jaande).",
      "Creator Fast Track (March 2026): pehlan hi doosre platform te vadde creators nu 3 mahine guaranteed pay + Content Monetization access.",
      "Stars, subscriptions, brand deals (Brand Collabs), te Page/Group ton apna product ya service vechna.",
      "Facebook Marketplace + Groups: local product (suits, achaar, cakes) di sidhi sale.",
    ],
    rules: [
      { label: "Content Monetization access", value: "Meta (30 March 2026) anusaar invite-only. Professional Dashboard (mobile app) > Monetization tab vich 'express interest' kar sakde ho." },
      { label: "Creator Fast Track shartan", value: "Meta de Hindi page anusaar Reels 10 vakh-vakh dina te har mahine public upload karne; Indian reports 15 Reels / 30 din vi kehndiyan ne. Ehda follower minimum vadda hai — check kar lao." },
      { label: "Basic", value: "18+, Professional mode ya Page, Partner Monetization Policies follow karo. Payout setup te tax form dashboard vich — exact steps check kar lao." },
      { label: "Meta da kul payout", value: "Meta anusaar 2025 vich Facebook ne creators nu lagbhag $3 billion dite (35% vaadha)." },
    ],
    works: [
      "Original Reels Punjabi/Hindi vich — family, kitchen, farming, desi comedy, religious/cultural content nu Indian Facebook te changi reach.",
      "Local Groups vich value post + apni Page/WhatsApp vall bhejna (e.g. 'Ludhiana Home Bakers').",
      "Instagram Reels nu cross-post karna (Accounts Center) — ik video do jagah.",
    ],
    avoid: [
      "Doosreyan de videos te bas text paa ke repost — Meta unoriginal content te reach te monetization dovein kat-da hai.",
      "Engagement bait ('share karo nahi taan…', 'type Amen') — Meta penalty dinda hai.",
      "Groups vich roz spam link — group ton ban.",
      "Fake 'monetization approve karvaa deange' wale agents nu paisa dena — scam.",
    ],
    plan30: [
      "Hafta 1: Professional mode on karo ya Page banao, Instagram naal link karo. Apne area de 5 active Groups join karo.",
      "Hafta 2: 10 vakh-vakh dina te original Reels (Instagram wale hi) public post karo.",
      "Hafta 3: Groups vich 3 helpful posts (bina link) — log DM karan. Ik Marketplace listing test karo je product hai.",
      "Hafta 4: Professional Dashboard vich Monetization tab check karo te interest submit karo. Kehdi Reel vadh chali, ohi format 2 vaar hor banao.",
    ],
    goodFor: ["Local product sale", "30+ / pind audience", "Religious & cultural content", "Home bakers, boutiques, tuition"],
    sources: [
      { label: "Meta Newsroom: Creator Fast Track (Mar 2026)", url: "https://about.fb.com/news/2026/03/creator-fast-track-grow-your-audience-earn-money-on-/" },
      { label: "Facebook Creators: Content Monetization tool", url: "https://creators.facebook.com/tools/facebook-content-monetization" },
      { label: "Facebook Creators: Creator Fast Track (Hindi)", url: "https://creators.facebook.com/creator-fast-track/?locale=hi_IN" },
      { label: "Facebook Creators: How to make money", url: "https://creators.facebook.com/how-make-money-facebook" },
    ],
  },

  // ───────────────────────────── PINTEREST ─────────────────────────────
  {
    id: "pinterest",
    name: "Pinterest",
    oneLine:
      "Pinterest social media ghat, visual search engine zyada hai — ik pin mahineyan tak traffic dinda hai. India vich Pinterest views da paisa nahi dinda; kamai traffic nu affiliate, blog, printables ya Etsy vall bhej ke hundi hai.",
    howPays: [
      "Pinterest khud India vich creators nu pay nahi karda (Creator Rewards program 2022 vich band ho gaya si).",
      "Affiliate links: pin da link Amazon Associates/EarnKaro/brand affiliate te — disclosure naal.",
      "Traffic to own products: Etsy printables, Gumroad/Instamojo digital products, apna blog/website (ads + affiliate).",
      "Brand deals: home decor, fashion, wedding niches vich brands Pinterest creators nu vi lainde ne.",
    ],
    rules: [
      { label: "Account", value: "Free Business account banao (analytics milde ne). Website 'claim' karo je hai." },
      { label: "Affiliate links", value: "Allowed, par spam/redirect links nahi. Paid/affiliate hon te disclose karo (Pinterest paid partnership tool ya #affiliate)." },
      { label: "Idea Pins", value: "Idea Pins hun alag format nahi — standard Pins hi video/multi-image support karde ne te link la sakde ne. Pinterest UI vich current format check kar lao." },
      { label: "Scale", value: "Pinterest anusaar Q3 2026 vich 661 million global monthly users; India vich users da 53% Gen Z (Campaign India)." },
    ],
    works: [
      "Vertical 2:3 pins, vadde clear text overlay naal ('20 Suit Neck Designs 2026', 'Free Kids Worksheet PDF').",
      "Seasonal planning 45-60 din pehlan: Diwali, Karva Chauth, Lohri, wedding season, exam season.",
      "Ik blog post/product lai 5-10 vakh-vakh pin designs (Canva) — fresh pins nu algorithm pasand karda hai.",
      "Printables/planners/worksheets di international demand — Pinterest + Etsy combo.",
    ],
    avoid: [
      "Ikko link roz 20 vaar pin karna — spam flag.",
      "Doosreyan diyan photos apne affiliate link naal — copyright + spam.",
      "Link shorteners/redirects varatna — Pinterest block kar sakda hai.",
      "Pehle mahine kamai di aas — Pinterest 3-6 mahine lainda hai par fir chalda rehnda hai.",
    ],
    plan30: [
      "Hafta 1: Business account, 5 boards niche keywords naal (e.g. 'Punjabi Suit Designs', 'Kids Worksheets Hindi'). Pinterest search de suggestions ton 30 keywords likho.",
      "Hafta 2: Ik 'destination' banao — Etsy listing, free PDF (Google Drive), ya Instamojo product. Canva vich 10 pins.",
      "Hafta 3: Roz 2-3 fresh pins. Har pin di title/description vich keyword.",
      "Hafta 4: Analytics vich outbound clicks dekho — jo pin click lainda, us de 5 naye versions banao. Affiliate account (Amazon Associates ya EarnKaro) jod lao.",
    ],
    goodFor: ["Printables & digital products", "Home decor, fashion, recipes", "Blog/affiliate", "Etsy sellers"],
    sources: [
      { label: "Pinterest Help: Business account & guidelines", url: "https://help.pinterest.com/en/business" },
      { label: "Pinterest Community: affiliate partnerships announcement", url: "https://community.pinterest.biz/t/announcing-product-tagging-and-affiliate-partnerships-on-pinterest/563" },
      { label: "Campaign India: Pinterest India vision (Gen Z data)", url: "https://www.campaignindia.in/article/pinterests-india-vision-board-spotlights-gen-z-intent-discovery-and-festive-mom/504843" },
    ],
  },

  // ───────────────────────────── LINKEDIN ─────────────────────────────
  {
    id: "linkedin",
    name: "LinkedIn",
    oneLine:
      "Eh followers da nahi, clients da platform hai. Je tusi koi skill (writing, design, Excel, social media management, VA) vechna chahunde ho taan LinkedIn ton ik client hi ₹10,000-50,000 mahina de sakda hai — views di lod nahi.",
    howPays: [
      "Services/B2B clients: profile + posts naal business owners/recruiters sidha contact karde ne.",
      "Jobs te freelance projects (Open to work / Services page).",
      "Newsletter: audience banan lai (LinkedIn newsletter aap paisa nahi dinda) — fir apne course/service vall.",
      "BrandLink / In-Stream Ads (2025 ton): LinkedIn creators nu video ads da hissa dena shuru kita — par shuru vich chune hoye/US creators lai; India availability check kar lao.",
      "Advice Sessions (1:1 paid consultation, 2026): pehlan US hosts lai — India vich check kar lao.",
    ],
    rules: [
      { label: "Fees", value: "Account free. Premium zaroori nahi shuru vich." },
      { label: "Newsletter", value: "Creator mode/profile te newsletter shuru kar sakde ho; subscribers nu notification jaanda hai. Exact eligibility (followers/activity) app vich check kar lao." },
      { label: "Creator monetization", value: "May 2025 (Bloomberg): LinkedIn ne pehli vaar ad revenue share shuru kita (BrandLink). Share % te calculation LinkedIn ne public nahi kite." },
      { label: "Policy", value: "Asli naam/photo, fake profile ya automation tools (auto-connect bots) naal account restrict ho sakda hai." },
    ],
    works: [
      "'Main eh kiven kita' posts: client result, before/after, chhota case study.",
      "Document (PDF carousel) posts te chhote videos — LinkedIn anusaar video ads 2026 Q1 vich ~30% vadhe.",
      "Rozana 10 thoughtful comments apne target clients (Indian D2C founders, coaches) di posts te.",
      "Profile headline vich clear offer: 'Canva + Instagram content for home brands | Punjabi & Hindi'.",
    ],
    avoid: [
      "Bina gall-baat de har kisi nu sales DM bhejna.",
      "Auto-connect/auto-comment tools — restriction.",
      "AI naal likhiyan generic posts — log turant pehchaan lainde ne, trust ghat-da hai.",
      "Profile adhoora chhadna (photo, headline, featured section bina).",
    ],
    plan30: [
      "Hafta 1: Profile poora: photo, headline (kis lai ki karde ho), About, Featured vich 3 work samples. Services page on karo.",
      "Hafta 2: Hafte vich 3 posts (sikhia, process, ik mini case study). 50 targeted connections (apne niche de founders).",
      "Hafta 3: Rozana 10 comments. Ik PDF carousel post. Newsletter shuru karo (pehla issue).",
      "Hafta 4: 10 warm connections nu personal message — ik free audit/sample offer naal. Ik paid project da target rakho.",
    ],
    goodFor: ["Freelance services", "B2B (content, design, VA, Excel)", "Coaching for professionals", "Job + side income"],
    sources: [
      { label: "LinkedIn Help: Newsletters", url: "https://www.linkedin.com/help/linkedin/answer/a517606" },
      { label: "LinkedIn News: creators & video for B2B (2026)", url: "https://news.linkedin.com/2026/how-linkedin-is-helping-b2b-marketers-reach-audiences-at-scale-w" },
      { label: "Tubefilter: LinkedIn BrandLink revenue sharing (May 2025)", url: "https://www.tubefilter.com/2025/05/01/linkedin-brand-link-creator-economy-revenue-sharing-program/amp/" },
      { label: "Tubefilter: LinkedIn Advice Sessions (Oct 2026)", url: "https://www.tubefilter.com/2026/10/16/linkedin-creator-monetization-update-advice-sessions-consulting/" },
    ],
  },

  // ───────────────────────────── WHATSAPP ─────────────────────────────
  {
    id: "whatsapp",
    name: "WhatsApp Business + Channels + Catalog",
    oneLine:
      "India vich sale aakhir WhatsApp te hi band hundi hai. Instagram/YouTube traffic lainde ne, WhatsApp Business te customer naal gall, catalog, order te UPI payment — free te sab ton taakatwar sales tool.",
    howPays: [
      "Direct sale: Catalog vich products, customer chat te order kare, UPI/payment link naal paisa.",
      "Channels: free broadcast audience — offers, naven products, content. Ads/promoted channels te paid channel subscriptions Meta ne June 2025 vich announce kite (gradual rollout) — India vich tuhade channel te on hai ja nahi, app vich check kar lao.",
      "Services booking: tuition, mehndi, stitching, consultation — quick replies te labels naal.",
      "Repeat customers: Status updates te broadcast lists naal dobara sale.",
    ],
    rules: [
      { label: "App", value: "WhatsApp Business app free hai. Business profile (address/hours/catalog) bharo. Personal number ton alag number vadhiya." },
      { label: "Broadcast lists", value: "Sirf ohna nu message pahunchda jinna ne tuhada number save kita — isliye pehlan permission/opt-in lao." },
      { label: "WhatsApp Business Platform (API)", value: "Bulk/automated messages lai Meta per-message charge karda hai (BSP raahin) — shuru vich zaroorat nahi. Current rates Meta pricing page te check kar lao." },
      { label: "Commerce policy", value: "Kujh cheezan (medicines, alcohol, fake/replica goods, adult) WhatsApp Commerce Policy vich mana ne — catalog ban ho sakda hai." },
      { label: "Payments/tax", value: "UPI naal paisa lavo; saal di sale vadhan te GST threshold dekho (goods/services de vakh-vakh limits) — CA naal check karo." },
    ],
    works: [
      "Instagram/Reels → 'WhatsApp karo' button → catalog → UPI. Chhote home businesses da sab ton common funnel.",
      "Channel te rozana 1 useful update + hafte vich 1 offer.",
      "Quick replies (/price, /delivery) te labels (New order, Paid, Delivered) naal time bachao.",
      "Customer reviews de screenshots (permission naal) Status te.",
    ],
    avoid: [
      "Bina permission ajnabi numbers nu bulk messages — number ban ho janda hai.",
      "Unofficial 'WhatsApp bulk sender' tools/mod apps (GB WhatsApp) — permanent ban.",
      "COD bina advance de door de ajnabi orders — fake orders da nuksaan.",
      "Personal te business chat mix karna — professional nahi lagda, safety vi ghat.",
    ],
    plan30: [
      "Hafta 1: WhatsApp Business install, profile poora, 10-20 products/services catalog vich photo + price naal.",
      "Hafta 2: Quick replies te greeting message set karo. Instagram/Facebook bio vich WhatsApp link.",
      "Hafta 3: WhatsApp Channel shuru karo; jaan-pachaan te existing customers nu invite (permission naal). Roz 1 post.",
      "Hafta 4: Ik limited offer chalao (e.g. Lohri combo). Labels naal track karo kinne chat → kinne order. Conversion % note karo.",
    ],
    goodFor: ["Home food & bakery", "Boutique/suits", "Tuition & classes", "Local services", "Kisi vi platform da sales closing"],
    sources: [
      { label: "WhatsApp Business (official)", url: "https://business.whatsapp.com/products/business-app" },
      { label: "Meta: Ads, promoted channels & channel subscriptions (June 2025)", url: "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/" },
      { label: "WhatsApp Commerce Policy", url: "https://business.whatsapp.com/policy" },
      { label: "WhatsApp Channel Subscriptions terms", url: "https://www.whatsapp.com/legal/channels-subscription" },
    ],
  },

  // ───────────────────────────── TELEGRAM ─────────────────────────────
  {
    id: "telegram",
    name: "Telegram Channels",
    oneLine:
      "Study, jobs, deals te finance niche vich Telegram India vich hale vi chalda hai. Asli kamai paid groups/courses te affiliate deals ton — Telegram da apna ad revenue crypto (TON) vich hai, jo India vich tax te risk wali cheez hai.",
    howPays: [
      "Telegram ad revenue share: public channel 1,000+ subscribers te ads da 50% — Toncoin (crypto) vich, Fragment raahin withdraw.",
      "Paid content/subscriptions via Telegram Stars — eh vi aakhir crypto/Fragment naal judia; India vich tax 30% + 1% TDS (crypto rules) lag sakda hai — CA naal check karo.",
      "Affiliate deals channels (Amazon/Flipkart/EarnKaro links).",
      "Paid private group/notes: UPI/Razorpay/Topmate ton payment, fir invite link (sab ton safe Indian route).",
    ],
    rules: [
      { label: "Ad revenue", value: "Telegram blog: public channel, kam ton kam 1,000 subscribers, ads revenue da 50%, TON vich payout. Country/exact criteria Telegram ne poore public nahi kite — check kar lao." },
      { label: "India crypto tax", value: "Virtual digital assets (crypto) te India vich 30% tax + 1% TDS — TON vich kamai lain ton pehlan CA naal gall karo." },
      { label: "Copyright", value: "Paid courses/books di PDF share karna (piracy) India vich Telegram channels te court orders naal ban hunde rehnde ne — kade na karo." },
    ],
    works: [
      "Exam prep (PSSSB, Punjab Police, PSTET) notes/daily quiz channels — free channel + paid mock-test group.",
      "Deals/loot channels affiliate links naal — competition bahut, par niche (e.g. kids products deals) chal sakda.",
      "Course creators da community/support group.",
    ],
    avoid: [
      "Pirated PDFs/courses — channel delete + legal case.",
      "'Guaranteed trading tips' ya investment calls — SEBI rules; vadda kanooni khatra.",
      "Subscribers kharidna — ads earning lai Telegram fake subs pakadda hai.",
      "Crypto withdrawal bina tax samjhe.",
    ],
    plan30: [
      "Hafta 1: Niche chuno (e.g. Punjab govt exam daily GK Punjabi vich). Public channel banao, saaf naam te photo.",
      "Hafta 2: Roz 2-3 posts fixed time te. YouTube/Instagram ton channel link.",
      "Hafta 3: Weekly free quiz/PDF (apni banai hoyi). Subscribers nu feedback poll.",
      "Hafta 4: Ik paid cheez (₹99-199 mock test set) Razorpay/Topmate link naal; payment baad private group invite.",
    ],
    goodFor: ["Exam prep & education", "Deals/affiliate", "Course communities", "Job alerts"],
    sources: [
      { label: "Telegram blog: Sharing revenue with channel owners", url: "https://telegram.org/blog/monetization-for-channels?setln=en" },
      { label: "Income Tax India: VDA (crypto) tax", url: "https://www.incometaxindia.gov.in/" },
    ],
  },

  // ───────────────────────────── ETSY ─────────────────────────────
  {
    id: "etsy",
    name: "Etsy (handmade, vintage, digital — international)",
    oneLine:
      "Duniya de kharidar handmade te digital cheezan lai Etsy te aunde ne. India ton Etsy shop sirf international buyers nu vechdi hai (domestic sale band) — printables/digital products shuru karan da sab ton aasan rasta.",
    howPays: [
      "Physical handmade (jewellery, phulkari, embroidery, block print) international shipping naal.",
      "Digital downloads: planners, wall art, worksheets, invitations, Canva templates — ik vaar banao, vaar-vaar vecho.",
      "Personalised/custom orders.",
    ],
    rules: [
      { label: "Listing fee", value: "US$0.20 har listing (4 mahine ya sale tak)." },
      { label: "Transaction fee", value: "6.5% (item price + shipping + gift wrap te)." },
      { label: "Payment processing (India)", value: "Etsy Help table: 5% + ₹25 prati order. (Purana 3% + ₹10 wala Razorpay system 2024 vich band.)" },
      { label: "Hor fees", value: "Currency conversion 2.5% je listing currency te payment account currency vakh hove. Offsite Ads 12-15% (je Etsy de ads ton sale aave) — check kar lao. India lai 0.29% regulatory operating fee 1 April 2026 ton report hoyi — Etsy fee page te check kar lao." },
      { label: "India restrictions", value: "Etsy Help: India de Etsy Payments shops domestic (India) sale accept nahi kar sakde. Payout Payoneer raahin (USD/INR) — Payoneer di fee vakh." },
      { label: "Tax", value: "Export of goods/digital service — GST/LUT di zaroorat ho sakdi hai; reports anusaar kujh cases vich GSTIN mangea janda hai. CA naal check karo." },
    ],
    works: [
      "Indian design wale digital products international buyers lai: Mehndi/Henna design printables, Diwali/Rangoli coloring pages, Indian wedding invitation templates.",
      "Niche planners (teacher planner, budget planner) — keyword-rich titles naal.",
      "10+ listings ik niche vich (shop nu 'theme' dikhe) — ik-ik vakh cheez nahi.",
      "Mockups (Canva) naal pro photos.",
    ],
    avoid: [
      "Copyright/trademark (Disney characters, brand logos) wale designs — shop suspend.",
      "Doosreyan de designs copy karke vechna.",
      "Pehli vaar 100 listings ikko dam — fees vadhdiyan, quality ghat-di.",
      "Physical items bina shipping cost calculate kite — international shipping mehngi, nuksaan.",
      "Etsy 'shop setup' ya 'sales guarantee' wale agents/courses te paisa.",
    ],
    plan30: [
      "Hafta 1: Etsy te 20 best-seller digital products dekho apne idea wale niche vich (reviews count). Payoneer account banao. Shop setup.",
      "Hafta 2: Canva vich 5 digital products + mockups. Title vich keywords (Etsy search bar autocomplete).",
      "Hafta 3: 5 hor listings. Pinterest te har listing de 3 pins.",
      "Hafta 4: Stats dekho (views, favourites). Jis listing nu views par sale nahi — photo/price badlo. Jis nu sale — us de variations banao.",
    ],
    goodFor: ["Digital printables", "Handmade crafts (phulkari, jewellery)", "Canva templates", "International buyers"],
    sources: [
      { label: "Etsy: Fees & Payments Policy", url: "https://www.etsy.com/legal/fees/" },
      { label: "Etsy Help: Payment processing fees by country", url: "https://help.etsy.com/hc/articles/115015628847" },
      { label: "Etsy Help: Accepting payments as a seller in India", url: "https://help.etsy.com/hc/articles/6742925359255" },
      { label: "Etsy Help: Beginner's guide to Etsy fees", url: "https://help.etsy.com/hc/en-gb/articles/360035902374-Beginner-s-Guide-to-Etsy-Fees" },
    ],
  },

  // ───────────────────────────── MARKETPLACES ─────────────────────────────
  {
    id: "indian-marketplaces",
    name: "Amazon / Flipkart / Meesho seller",
    oneLine:
      "Crores Indian kharidar ithe pehlan hi ne. 2025-26 vich teeno ne chhote sellers lai commission ghataayi ya zero kiti — par 'zero commission' da matlab zero kharcha nahi: shipping, returns te ads asli kharche ne.",
    howPays: [
      "Physical products di sale — paisa marketplace settlement cycle naal bank vich (fees/TDS kat ke).",
      "Private label / apna brand (suits, dupatte, home decor, achaar — food lai FSSAI license zaroori).",
      "Reselling (wholesale ton kharid ke) — margin ghat, competition vadh.",
    ],
    rules: [
      { label: "Meesho", value: "0% commission. Oct 2023 ton bina GST (Enrolment ID naal) sellers vi join kar sakde ne. Par shipping te 18% GST lagda hai te returns da kharcha tuhada — eh hi asli cost." },
      { label: "Bina GST seller di limit", value: "GST Enrolment ID wale (unregistered) sellers sirf apne state (Punjab) andar hi vech sakde ne — doosre state nu ship karan lai GST registration chahida. Turnover limit (goods ₹40 lakh normal states) — CA naal check karo." },
      { label: "Flipkart", value: "14 Nov 2025 ton ₹1,000 ton ghat products te zero commission; Shopsy te saare products zero commission. 8 July 2026 ton fashion vich har price te zero commission. Hor fees (shipping, collection, fixed fee) rate-card vich check kar lao." },
      { label: "Amazon.in", value: "16 March 2026 ton ₹1,000 ton ghat products te zero referral fee (1,800+ categories, 12.5 crore products). ₹1,000 ton upar referral fee vi ghatayi gayi. Closing fee, shipping (Easy Ship/FBA) vakh — sell.amazon.in fee calculator varto." },
      { label: "TDS 194-O", value: "Marketplace tuhadi sale te 0.1% TDS katda hai (1 Oct 2024 ton, pehlan 1%). PAN/Aadhaar na dittan te 5%. Eh ITR vich credit mil janda hai." },
      { label: "Documents", value: "PAN, bank account, GSTIN (ja Meesho/Flipkart lai Enrolment ID), pickup address. Food products lai FSSAI." },
    ],
    works: [
      "Meesho te ₹200-600 range de fashion/home items, Tier-2/3 buyers — ghat kharche naal shuruat.",
      "Ik category, 10-20 SKUs, vadhiya photos (white background + model/use photo).",
      "Return-proof products: saaf size chart, real photos, saaf description — returns hi profit khaande ne.",
      "Local sourcing (Ludhiana hosiery, Amritsar phulkari/papad-wadiyan, Jalandhar sports) = asli advantage.",
    ],
    avoid: [
      "Bina hisaab de pricing — shipping + return + packaging + ads jod ke margin kaddo.",
      "Branded/copy products (fake Nike etc.) — account block + legal case.",
      "Pehle mahine marketplace ads te vadda kharcha.",
      "'Account management' agencies nu advance paisa jo guaranteed sale kehn.",
      "Ghar vich bahut stock bharna pehli sale ton pehlan.",
    ],
    plan30: [
      "Hafta 1: 1 category chuno. Meesho/Flipkart te top 20 listings da price, reviews te complaints padho. PAN, bank, GST/Enrolment ID tayyar.",
      "Hafta 2: Supplier lab ke 3-5 samples mangao, quality check. Cost sheet banao: product + packing + shipping + 20-30% returns buffer.",
      "Hafta 3: Meesho (ya Flipkart) te 10 listings. Ghar vich saaf photos (din di roshni).",
      "Hafta 4: Pehle orders time te dispatch karo (late = penalty/rating ghat). Return reasons note karo te listings sudhaaro. Fir Amazon te expand sochiye.",
    ],
    goodFor: ["Fashion & suits", "Home decor", "Local Punjab products", "Low-cost physical goods"],
    sources: [
      { label: "Amazon India: zero referral fee expansion (Mar 2026)", url: "https://press.aboutamazon.com/in/2026/3/amazon-announces-zero-referral-fees-on-over-12-5-crore-products-sellers-to-save-up-to-70-in-fees" },
      { label: "Flipkart Stories: zero commission across fashion (Jul 2026)", url: "https://stories.flipkart.com/announcement/flipkart-expands-zero-commission-across-fashion-empowering-sellers-and-accelerating-the-growth-of-india-s-fashion-ecosystem" },
      { label: "Meesho Supplier Hub", url: "https://supplier.meesho.com/" },
      { label: "Income Tax India: Section 194-O", url: "https://www.incometaxindia.gov.in/w/section-194-o-5" },
      { label: "YourStory: Meesho opens to non-GST sellers (Oct 2023)", url: "https://yourstory.com/2023/10/meesho-welcomes-non-gst-sellers" },
    ],
  },

  // ───────────────────────────── DIGITAL PRODUCTS ─────────────────────────────
  {
    id: "digital-products",
    name: "Digital products: Gumroad, Topmate, Instamojo, Razorpay",
    oneLine:
      "Ik vaar bana ke vaar-vaar vecho — ebook, template, course, 1:1 call. Indian buyers lai UPI wala checkout (Topmate/Instamojo/Razorpay), international buyers lai Gumroad. Platform da kaam sirf payment te delivery hai; buyers tuhanu aap laaune painde ne.",
    howPays: [
      "Digital downloads (PDF guides, Canva templates, Excel sheets, recipe ebooks).",
      "1:1 consultation/mentorship calls (Topmate) — pre-paid booking.",
      "Cohort/recorded courses, webinars, paid communities.",
      "Payment links/pages (Razorpay Payment Pages, Instamojo) apne Instagram/WhatsApp te.",
    ],
    rules: [
      { label: "Topmate", value: "Topmate fees page (Nov 2026): apne link ton sale te 10%, Topmate marketplace ton aaye buyer te 20%, upar 2% transaction charge. Koi monthly fee nahi. Indian buyer ton vakhra ₹0-10 platform fee." },
      { label: "Gumroad", value: "Direct sale te 10% + $0.50 (Discover marketplace ton 30%) + card processing. 1 Jan 2025 ton Gumroad merchant of record (sales tax/VAT aap bharda). India payout Indian bank vich INR, PayPal option nahi. Minimum payout te schedule — check kar lao (reports $100 kehndiyan ne)." },
      { label: "Razorpay", value: "Standard plan: zyadatar domestic payments te 2% + 18% GST (= 2.36%); international cards 3% + GST. Setup fee/AMC nahi. UPI rate pricing page te check kar lao. KYC (PAN, bank) lazmi." },
      { label: "Instamojo", value: "Ik third-party source: 2% + ₹3 prati transaction + GST — purana ho sakda, instamojo.com/pricing te check kar lao." },
      { label: "Tax", value: "Digital product di Indian sale vi income hai — ITR vich dikhao. Services ₹20 lakh/saal (normal state) ton upar GST registration. CA naal confirm karo." },
    ],
    works: [
      "Chhota, specific te sasta pehla product (₹99-499): 'Punjabi Wedding Shopping Checklist', '30 Canva Reel Templates', 'Class 10 Punjabi notes'.",
      "Topmate te '15 min call ₹199' — shuru vich trust banauna te feedback lain lai vadhiya.",
      "Free → paid ladder: free PDF Instagram 'comment KEYWORD' naal, fir ₹299 product.",
      "Bundle + limited-time price (festivals te).",
    ],
    avoid: [
      "Pehla product bahut vadda (6 mahine da course) — pehlan chhota test karo.",
      "Doosreyan da course/ebook 'PLR' naam te dubara vechna — copyright te reputation.",
      "'Guaranteed income' wale claims — consumer complaint te platform ban.",
      "Ik hi platform te saara data — buyers de email/WhatsApp (permission naal) apne kol rakho.",
    ],
    plan30: [
      "Hafta 1: Apni audience ton 10 sawal ikathe karo (DMs/comments). Sab ton common sawal da jawab = pehla product.",
      "Hafta 2: Product banao (10-20 page PDF ya 20 templates). Topmate ya Instamojo/Razorpay page banao, KYC poora.",
      "Hafta 3: 3 Reels/Shorts jo problem dikhaunde ne + link. 10 logan nu free copy feedback lai.",
      "Hafta 4: Launch price naal sell karo, testimonials ikathe karo. 30 din baad: kinne visits → kinni sales (conversion %) note karo.",
    ],
    goodFor: ["Teachers & tutors", "Designers (Canva templates)", "Coaches/consultants", "Recipe & home skills creators"],
    sources: [
      { label: "Topmate: Fees", url: "https://topmate.io/fees" },
      { label: "Gumroad Help: Getting paid", url: "https://gumroad.com/help/article/13-getting-paid" },
      { label: "Razorpay: Pricing", url: "https://razorpay.com/pricing" },
      { label: "Instamojo: Pricing", url: "https://www.instamojo.com/pricing/" },
    ],
  },

  // ───────────────────────────── FREELANCING ─────────────────────────────
  {
    id: "freelancing",
    name: "Freelancing: Upwork, Fiverr, Contra",
    oneLine:
      "Apni skill (writing, design, video editing, VA, data entry, social media) dollar vich vecho. Shuru vich pehla client milna sab ton aukha hai — chhote, specific gig te shaandaar samples naal.",
    howPays: [
      "Fixed-price projects te hourly contracts (Upwork).",
      "Gigs/packages (Fiverr): buyer tuhada package kharidda hai.",
      "Direct clients (Contra): commission-free invoicing/portfolio.",
      "Repeat clients te monthly retainers — asli stable income.",
    ],
    rules: [
      { label: "Upwork service fee", value: "1 May 2025 ton variable fee 0-15% har contract te (pehlan flat 10%). Fee contract shuru hon te fix ho jaandi hai — offer te dikhdi hai." },
      { label: "Upwork Connects", value: "Proposal bhejan lai Connects lagde ne: $0.15 prati Connect. Basic (free) account nu 10 free Connects/mahina. Freelancer Plus di keemat account vich dikhdi hai (reports $14.99-19.99) — check kar lao." },
      { label: "Fiverr", value: "Seller kol har order da 80% (20% fee). Paisa order complete hon ton 14 din baad available (Seller Plus/Top Rated/Pro lai 7 din). Early Payout 1% fee." },
      { label: "Fiverr payout India", value: "Sirf PayPal ya Payoneer (bank transfer vi Payoneer raahin). Minimum: $20 bank transfer, $10 Payoneer account. Withdrawal fee $1-3 — Fiverr payout settings vich check kar lao." },
      { label: "Contra", value: "Freelancer ton commission nahi. Free plan te client nu fee (max $29/transaction); Contra Pro $29/mahina ya $199/saal. Fast payout 2% (free plan)." },
      { label: "India tax", value: "Foreign clients nu service = export of services (GST zero-rated, LUT naal — GSTIN chahida). Services threshold ₹20 lakh (normal states). Foreign remittance de FIRA/FIRC rakho. Sources aapas vich vakh ne — CA naal confirm karo." },
    ],
    works: [
      "Narrow gig: 'Hindi/Punjabi subtitles for YouTube', 'Canva Instagram posts for coaches', 'Shopify product listing upload' — general 'graphic design' nahi.",
      "Upwork te navein posted jobs (pehle 1-2 ghante) te chhota, personal proposal — sample link naal.",
      "AI-assisted par human-checked kam (editing, translation QC, data cleaning) — demand vadh rahi.",
      "Contra/LinkedIn portfolio naal direct clients, fir platform fee bachao.",
    ],
    avoid: [
      "Platform ton bahar payment mangna (off-platform) jad client platform ton aaya — Upwork/Fiverr account ban.",
      "Fake reviews ya kise doosre da account varatna/kharidna — permanent ban.",
      "'Connects' saare ik din vich generic proposals te kharach karna.",
      "'Pehlan registration fee do, kam deange' — eh scam hai, asli platform kade advance nahi mangda.",
      "Bahut sasta rate — galat clients aunde ne; pehle 3 projects baad rate vadhao.",
    ],
    plan30: [
      "Hafta 1: Ik skill chuno. 3 sample projects aap banao (fake client lai). Payoneer + PayPal account.",
      "Hafta 2: Fiverr te 2 gigs (saaf title, 3 packages) te Upwork profile (specific headline, portfolio).",
      "Hafta 3: Upwork te roz 2-3 targeted proposals (pehli line vich client di problem). Contra/LinkedIn te vi portfolio.",
      "Hafta 4: Pehle client nu over-deliver karo, review mangao. Kehdi proposal te reply aaya — ohi pattern dohraao.",
    ],
    goodFor: ["Writing & translation (Punjabi/Hindi/English)", "Canva/graphic design", "Video editing", "Virtual assistant", "Data entry & Excel"],
    sources: [
      { label: "Upwork Help: Freelancer service fees", url: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees" },
      { label: "Upwork: Is Upwork free? (2026 pricing)", url: "https://www.upwork.com/resources/is-upwork-free" },
      { label: "Fiverr Help: Withdrawing earnings & payout methods", url: "https://help.fiverr.com/hc/en-us/articles/360010530058-Getting-Paid" },
      { label: "Fiverr Help: Early Payout", url: "https://help.fiverr.com/hc/en-us/articles/4402267122449-Early-Payout" },
      { label: "Contra: Commission-free", url: "https://contra.com/commission-free" },
    ],
  },

  // ───────────────────────────── NEWSLETTERS ─────────────────────────────
  {
    id: "newsletters",
    name: "Newsletters: Substack / Beehiiv",
    oneLine:
      "Email list tuhadi apni audience hai — algorithm badle taan vi kol rehndi hai. India ton paid newsletter abhi aukha (Stripe invite-only), isliye newsletter nu trust banaun te apne product/service vechan lai varto.",
    howPays: [
      "Paid subscriptions (Substack/Beehiiv) — Stripe zaroori.",
      "Sponsorships: niche brand sidha tuhade newsletter vich ad.",
      "Beehiiv Ad Network / Boosts — Stripe Express zaroori.",
      "Apna product/course/service list nu vechna — India vich sab ton practical.",
    ],
    rules: [
      { label: "Substack India", value: "Free newsletter open. Paid lai Stripe chahida — May 2024 ton India ton Substack andar naya Stripe account nahi ban-da, Stripe ton invite mangna painda. Indian creators ton Substack di 10% fee abhi nahi (beta) par baad vich lagu hovegi. Payout INR vich." },
      { label: "Beehiiv India", value: "Beehiiv Help (2026): India vich Stripe invite-only. Ad Network te Boosts lai Stripe Express lazmi; PayPal/Wise varge alternatives support nahi. Ad Network Scale plan ja upar." },
      { label: "Stripe India", value: "Reports anusaar registered business (proprietorship/LLP/company) chahida, individual nahi — Stripe te check kar lao." },
      { label: "Spam laws", value: "Sirf opt-in subscribers nu email. Kharide hoye email lists varatna mana." },
    ],
    works: [
      "Free weekly newsletter + Instagram/YouTube ton signup.",
      "Niche curation: 'Punjab govt jobs weekly', 'Budget home decor finds', 'Freelance gigs for beginners'.",
      "Newsletter vich apne Topmate/Gumroad product da soft promotion.",
    ],
    avoid: [
      "Shuru vich paid newsletter te zor — Indian readers INR subscription ghat karde ne te Stripe masla.",
      "Irregular sending — 1 vaar hafte vich fix din rakho.",
      "Kharide hoye email lists — deliverability tabah.",
    ],
    plan30: [
      "Hafta 1: Substack (ya Beehiiv free plan) te newsletter banao, niche te naam fix.",
      "Hafta 2: Pehle 2 issues likho (ik useful list + ik personal story). Social bio vich signup link.",
      "Hafta 3: Ik free 'lead magnet' signup te. 25 subscribers target.",
      "Hafta 4: 4th issue vich apna chhota product/service offer. Open rate te clicks dekho.",
    ],
    goodFor: ["Writers", "Curators (jobs, deals, resources)", "Coaches", "Course creators"],
    sources: [
      { label: "Substack: available for writers (India announcement)", url: "https://on.substack.com/p/substack-is-now-available-for-writers" },
      { label: "Beehiiv Help: Stripe Express for monetization", url: "https://www.beehiiv.com/support/article/30065237532823-how-to-set-up-a-stripe-express-account-for-monetization" },
      { label: "Beehiiv Help: Ad Network FAQ", url: "https://www.beehiiv.com/support/article/17507491038231-Ad-Network-FAQ" },
    ],
  },

  // ───────────────────────────── OWN STORE ─────────────────────────────
  {
    id: "own-store",
    name: "Apni website / Shopify / Dukaan",
    oneLine:
      "Apni dukaan internet te — koi commission nahi, brand tuhada, customer data tuhada. Par traffic aap laauna painda hai. Pehlan Instagram/WhatsApp/Meesho te demand prove karo, fir website.",
    howPays: [
      "Direct sale (Razorpay/Cashfree/PhonePe payment gateway ja COD).",
      "Digital products direct sale.",
      "Blog + affiliate + ads (AdSense) je content website hai.",
    ],
    rules: [
      { label: "Shopify India", value: "Basic plan lagbhag ₹1,499/mahina (annual billing) ja ₹1,994 (monthly) + 18% GST — shopify.com/in/pricing te check kar lao. Third-party payment gateway varto taan Shopify di extra transaction fee vi lag sakdi hai — check kar lao." },
      { label: "Dukaan", value: "2023 vich vaddi layoffs di reports; 2025-26 da status pakka nahi mileya — shuru karan ton pehlan app/website chal rahi hai te support milda hai, check kar lao." },
      { label: "Payment gateway", value: "Razorpay ~2% + GST domestic. KYC lazmi." },
      { label: "Legal", value: "Website te Privacy Policy, Refund/Return Policy, Terms, Contact — payment gateway approval lai zaroori. GST threshold te food lai FSSAI." },
    ],
    works: [
      "Instagram/WhatsApp ton repeat customers nu website te bhejna (COD + prepaid discount).",
      "Ghat products (10-30), saaf photos, fast checkout.",
      "Free alternatives pehlan: WhatsApp Catalog, Instagram shop link, Razorpay Payment Page — jad tak mahine de 30+ orders na hon.",
    ],
    avoid: [
      "Pehle din ₹20,000-50,000 di custom website banvauna.",
      "Paid themes/apps te bina sale de kharcha.",
      "Bina refund policy de website — gateway reject.",
      "Sirf website bana ke wait karna — traffic plan bina website khaali dukaan hai.",
    ],
    plan30: [
      "Hafta 1: Faisla: kee mahine de 20-30 orders Instagram/WhatsApp ton aa rahe ne? Je nahi, website rok ke pehlan demand banao.",
      "Hafta 2: Je haan — Shopify free trial ja simple Razorpay payment pages naal 10 products.",
      "Hafta 3: Policies pages, gateway KYC, test order (₹1).",
      "Hafta 4: Existing customers nu website link + pehle order te chhota discount. Conversion rate note karo.",
    ],
    goodFor: ["Brand banaun wale sellers", "Repeat customers wale (food, skincare)", "Digital products at scale"],
    sources: [
      { label: "Shopify India: Pricing", url: "https://www.shopify.com/in/pricing" },
      { label: "Razorpay: Pricing", url: "https://razorpay.com/pricing" },
      { label: "Inc42: Dukaan layoffs", url: "https://inc42.com/buzz/exclusive-lightspeed-backed-dukaan-lays-off-30-workforce" },
    ],
  },

  // ───────────────────────────── DESI SHORT VIDEO ─────────────────────────────
  {
    id: "desi-short-video",
    name: "Moj / ShareChat / Josh (te TikTok India vich ban)",
    oneLine:
      "TikTok 2020 ton India vich ban hai te 2026 vich vi app stores te nahi. Moj/ShareChat hale chal rahe ne par focus microdramas vall shift ho gaya; Josh lagbhag fade. Shuruaat lai YouTube Shorts te Instagram Reels behtar — eh sirf extra platform.",
    howPays: [
      "Moj/ShareChat: virtual gifting, creator programs, commerce earnings (company anusaar) — par independent payout data nahi.",
      "Microdrama acting/writing: ShareChat parent (Mohalla Tech) microdramas te ₹100 crore laa riha (Aug 2026) — studios/actors lai mauke.",
      "Josh: 2026 da koi pakka creator monetization data nahi mileya.",
      "TikTok: India vich ban — koi kamai rasta nahi; VPN naal varatna kanooni te account dovein risk.",
    ],
    rules: [
      { label: "TikTok status", value: "29 June 2020 ton IT Act Section 69A tahat ban. Aug 2025 vich sarkar ne saaf kita ke koi unblocking order nahi." },
      { label: "Moj/ShareChat", value: "FY26 vich parent da loss ₹1,978 crore (Inc42); revenue da vadda hissa subscriptions (QuickTV/Moj+) — creator payouts de rules app vich check kar lao." },
      { label: "Josh", value: "Inc42 anusaar baaki Indian short-video apps (Josh, MX TakaTak, Roposo) lagbhag fade ho gaye — 2026 status check kar lao." },
    ],
    works: [
      "Apne Reels/Shorts Moj te vi cross-post (extra reach, Punjabi/Hindi audience).",
      "Microdrama acting/script writing de auditions/challenges je acting/writing vich interest hai.",
    ],
    avoid: [
      "Ehna nu main platform banauna — kamai da data kamzor.",
      "TikTok VPN/mod apps.",
      "'Moj te paise guarantee' wale paid agents.",
    ],
    plan30: [
      "Main focus YouTube Shorts + Instagram Reels te rakho (oh plans dekho).",
      "Je time hove: hafte vich 3 cross-posts Moj te, 30 din baad dekho kithe engagement vadh hai.",
    ],
    goodFor: ["Regional language entertainment", "Microdrama acting/writing", "Extra reach (secondary)"],
    sources: [
      { label: "TechCrunch: TikTok denies India comeback (Aug 2025)", url: "https://techcrunch.com/2025/08/22/tiktok-denies-india-comeback-after-reports-of-website-going-live" },
      { label: "News on AIR: No order to lift TikTok ban", url: "https://www.newsonair.gov.in/no-order-issued-to-lift-ban-on-tiktok-in-india-govt" },
      { label: "Inc42: ShareChat microdrama bet", url: "https://inc42.com/features/can-sharechats-microdrama-fuelled-revival-keep-going/" },
      { label: "Business Standard: ShareChat ₹100 cr AI microdrama (Aug 2026)", url: "https://www.business-standard.com/companies/news/sharechat-parent-bets-100-crore-on-ai-to-scale-microdrama-content-126080501665_1.html" },
    ],
  },
];
