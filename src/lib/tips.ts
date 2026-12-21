// Hand-written daily tips (no AI, nothing fetched). One per day, rotating.
import type { Lang } from "./strings";

export interface Tip {
  topic: string; // key into strings.tipTopics
  en: string;
  pa: string;
  hi: string;
}

export const TIPS: Tip[] = [
  { topic: "money", en: "Move your savings out the day your salary arrives, then spend. Saving comes first, not from what's left over.", pa: "Tankhwah aun de usse din bachat vakh karo, fer kharcho. Bachat 'jo bach gaya' naalon nahi, pehlan hundi hai.", hi: "Salary aate hi usi din bachat alag karo, phir kharch karo. Bachat 'jo bach gaya' se nahi, pehle hoti hai." },
  { topic: "money", en: "Leave things in your online cart for 24 hours. Half the time you won't want them anymore.", pa: "Online cart vich cheez paa ke 24 ghante udeeko. Adhiyan cheezan di lod hi nahi rehndi.", hi: "Online cart mein cheez daal ke 24 ghante ruko. Aadhi cheezon ki zaroorat hi nahi rehti." },
  { topic: "money", en: "At an expensive café you pay for the seat, the AC and the wifi too. Stay a while — read or work there.", pa: "Mehngi coffee shop vich tusi sirf coffee de nahi, baithan di jagah, AC ate wifi de vi paise dinde ho. Jaldi na utho.", hi: "Mehngi coffee shop mein aap sirf coffee ke nahi, baithne ki jagah, AC aur wifi ke bhi paise dete ho. Jaldi mat utho." },
  { topic: "health", en: "Have iron-rich food with lemon or amla, and keep tea or coffee an hour away from it.", pa: "Iron vale khane naal nimboo ya amla lao, ate chaah ya coffee 1 ghanta door rakho.", hi: "Iron wale khane ke saath nimbu ya amla lo, aur chai ya coffee 1 ghanta door rakho." },
  { topic: "health", en: "Take vitamin D with a meal that has some fat in it — it absorbs much better.", pa: "Vitamin D di dawai hamesha khane naal lao, jis vich thodi chikanai hove.", hi: "Vitamin D ki dawai hamesha khane ke saath lo, jismein thodi chiknai ho." },
  { topic: "health", en: "A 10-minute walk after meals helps blood sugar and belly fat more than almost anything else.", pa: "Khane ton baad 10 minute di walk blood sugar ate pet di charbi dovein layi bahut asardaar hai.", hi: "Khane ke baad 10 minute ki walk blood sugar aur pet ki charbi dono ke liye bahut asardaar hai." },
  { topic: "health", en: "10 minutes of morning sunlight resets your body clock and improves sleep.", pa: "Savere uth ke 10 minute dhoop: sareer di ghadi theek hundi hai ate neend changi aundi hai.", hi: "Subah uthkar 10 minute dhoop: body clock theek hoti hai aur neend acchi aati hai." },
  { topic: "sleep", en: "Phone away and lights low an hour before bed. Your body makes melatonin in the dark.", pa: "Sone ton 1 ghanta pehlan phone band ate kamra hanera. Melatonin hanere vich hi banda hai.", hi: "Sone se 1 ghanta pehle phone band aur kamra andhera. Melatonin andhere mein hi banta hai." },
  { topic: "skin", en: "Use two finger-lengths of sunscreen, including neck and ears. Too little turns SPF 50 into SPF 15.", pa: "Sunscreen 'do ungli' jinna lagao, gardan ate kanna samet. Ghatt lagaun naal SPF 50 vi SPF 15 varga reh janda hai.", hi: "Sunscreen 'do ungli' jitna lagao, gardan aur kaan samet. Kam lagane se SPF 50 bhi SPF 15 jaisa reh jaata hai." },
  { topic: "skin", en: "Don't touch or pop pimples. That's what leaves dark marks.", pa: "Pimple nu hath nahi launa, na phodna. Kaale daag isse naal bande ne.", hi: "Pimple ko haath mat lagao, na phodo. Kaale daag isi se bante hain." },
  { topic: "skin", en: "A skincare product needs 8–12 weeks to fully work. Don't keep switching.", pa: "Koi vi skincare product 8–12 hafte ton pehlan poora kam nahi karda. Baar-baar na badlo.", hi: "Koi bhi skincare product 8–12 hafte se pehle poora kaam nahi karta. Baar-baar mat badlo." },
  { topic: "skin", en: "Spray perfume on clothes, not your neck. Sun on perfumed skin can leave marks.", pa: "Perfume kapdeyan te lagao, gardan te nahi. Dhoop vich gardan te daag pai sakde ne.", hi: "Perfume kapdon par lagao, gardan par nahi. Dhoop mein gardan par daag pad sakte hain." },
  { topic: "hair", en: "Never sleep with wet hair, and use a wide-tooth comb on wet hair.", pa: "Geele vaalan naal kade na sauo, ate geele vaalan vich moti dandiyan vali kanghi varto.", hi: "Geele baalon ke saath kabhi mat so, aur geele baalon mein moti daant wali kanghi use karo." },
  { topic: "habits", en: "A new habit takes about 66 days on average, not 21. If it still feels hard, you're on the way.", pa: "Navein aadat nu average 66 din lagde ne, 21 nahi. Je hale aukha lagda hai, taan tusi raste vich ho.", hi: "Nayi aadat ko average 66 din lagte hain, 21 nahi. Agar abhi mushkil lagta hai, to aap raaste mein ho." },
  { topic: "habits", en: "Missing one day is fine. Just never miss two in a row.", pa: "Ik din chhutt jave taan koi gall nahi. Bas do din lagataar na chhaddo.", hi: "Ek din chhoot jaaye to koi baat nahi. Bas do din lagaataar mat chhodo." },
  { topic: "habits", en: "Two-minute rule: if it takes under two minutes, do it now.", pa: "2-minute rule: jo kam 2 minute vich ho sakda hai, hune karo.", hi: "2-minute rule: jo kaam 2 minute mein ho sakta hai, abhi karo." },
  { topic: "english", en: "Say one new line out loud three times today: \"Let me check and get back to you.\"", pa: "Ajj ik navein English line 3 vaar uchi awaaz vich bolo: \"Let me check and get back to you.\"", hi: "Aaj ek nayi English line 3 baar zor se bolo: \"Let me check and get back to you.\"" },
  { topic: "english", en: "The most graceful reply to 'thank you': \"My pleasure.\"", pa: "'Thank you' da sab ton classy jawab: \"My pleasure.\"", hi: "'Thank you' ka sabse classy jawab: \"My pleasure.\"" },
  { topic: "english", en: "Instead of 'sorry I'm late', say: \"Thank you for waiting.\"", pa: "Sorry late hon di jagah kaho: \"Thank you for waiting.\"", hi: "Sorry late hone ki jagah kaho: \"Thank you for waiting.\"" },
  { topic: "class", en: "Don't turn someone's good news into your story. Stay with theirs and ask questions.", pa: "Kise di khushi nu apni gall na banao. Ohdi gall te hi raho ate sawal puchho.", hi: "Kisi ki khushi ko apni baat mat banao. Unki baat par hi raho aur sawaal poochho." },
  { topic: "class", en: "Don't send just 'Hi' and wait. Write the whole message at once.", pa: "Sirf 'Hi' bhej ke jawab di udeek nahi. Poori gall ikko message vich likho.", hi: "Sirf 'Hi' bhej ke jawab ka intezaar nahi. Poori baat ek hi message mein likho." },
  { topic: "class", en: "Return what you borrow without being asked — ₹10 or ₹10,000.", pa: "Udhaar leya taan bina mange vaapas karo, bhaven ₹10 hove ya ₹10,000.", hi: "Udhaar liya to bina maange wapas karo, chahe ₹10 ho ya ₹10,000." },
  { topic: "class", en: "Never send a message in anger. Sleep on it and reply tomorrow.", pa: "Gusse vich koi message nahi. Ik raat sau ke jawab deo.", hi: "Gusse mein koi message nahi. Ek raat so ke jawab do." },
  { topic: "mind", en: "Observe, don't absorb: notice other people's moods without taking them in.", pa: "Observe, don't absorb: har kise da gussa ate drama dekho, par apne andar na lao.", hi: "Observe, don't absorb: sabka gussa aur drama dekho, par apne andar mat lo." },
  { topic: "mind", en: "Spend the first 10 minutes of the morning without your phone.", pa: "Savere uthde hi 10 minute bina phone. Khushi lai ke ghar ton niklo, labhan nahi.", hi: "Subah uthte hi 10 minute bina phone. Khushi lekar ghar se niklo, dhoondhne nahi." },
  { topic: "mind", en: "Write three things you're grateful for tonight. Your mind learns to look for good things.", pa: "Raat nu 3 gallan likho jinhan layi tusi shukarguzaar ho. Dimaag changi cheezan labhna sikhda hai.", hi: "Raat ko 3 baatein likho jinke liye aap shukraguzaar ho. Dimaag acchi cheezein dhoondhna seekhta hai." },
  { topic: "business", en: "A happy customer tells 3 people, an unhappy one tells 10. Service is the best marketing.", pa: "Ik khush customer 3 nu dassda hai, ik naraz 10 nu. Service hi sab ton vaddi marketing hai.", hi: "Ek khush customer 3 ko batata hai, ek naraz 10 ko. Service hi sabse badi marketing hai." },
  { topic: "business", en: "Under-promise, over-deliver: promise Friday, deliver Wednesday.", pa: "Ghatt vaada karo, vadh kam karo: Friday da vaada ate Wednesday nu delivery.", hi: "Kam vaada karo, zyada kaam karo: Friday ka vaada aur Wednesday ko delivery." },
  { topic: "home", en: "Don't make the bed right away. Fold the duvet back for 20–30 minutes to air it, then make it.", pa: "Uthde hi bed theek nahi karna: 20–30 minute kambal pichhe khol ke hawa lagan deo, fer theek karo.", hi: "Uthte hi bed theek mat karo: 20–30 minute kambal peeche khol ke hawa lagne do, phir theek karo." },
  { topic: "home", en: "Keep an unwrapped new soap bar in your wardrobe drawer. Clothes stay fresh for years.", pa: "Navein, bina varti soap di tikki almari de drawer vich rakho. Kapde saalan tak mehakde ne.", hi: "Nayi, bina use ki soap ki tikki almari ke drawer mein rakho. Kapde saalon tak mehakte hain." },
  { topic: "food", en: "Oats with milk or curd, pumpkin seeds and a fruit: protein, zinc and vitamin C in one bowl.", pa: "Oats naal doodh ya dahi, kaddu de beej ate ik phal: protein, zinc ate vitamin C ikatthe.", hi: "Oats ke saath doodh ya dahi, kaddu ke beej aur ek phal: protein, zinc aur vitamin C ek saath." },
];

export function tipForDay(d: Date, lang: Lang): { topic: string; text: string } {
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((d.getTime() - start.getTime()) / 86400000);
  const tip = TIPS[dayOfYear % TIPS.length];
  return { topic: tip.topic, text: tip[lang] };
}
