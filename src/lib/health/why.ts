// "Understand why" — the contextual explanations.
//
// These are NOT chapters. Nothing here is a lesson with a number, a percentage or a next
// page. Each entry exists only to sit underneath one recommendation and answer "why are you
// telling me this?", folded away until she taps.
//
// Each one says three things, in this order, because the brief asked for exactly this:
//   1. what it does inside the body,
//   2. what to actually eat or do about it in a Punjabi vegetarian kitchen,
//   3. what this explanation cannot tell her — the limit.
//
// Written by hand from the sources listed. Nothing here is generated, and no part of this
// app sends anything anywhere.

import type { Source, Strength } from "./types";

export const SRC = {
  rda: { label: "ICMR-NIN, Nutrient Requirements for Indians (RDA/EAR) 2020", url: "https://www.nin.res.in/RDA_Full_Report_2024.html" },
  guide: { label: "ICMR-NIN, Dietary Guidelines for Indians 2024", url: "https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI07052024P.pdf" },
  odsIron: { label: "NIH Office of Dietary Supplements — Iron", url: "https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/" },
  odsB12: { label: "NIH Office of Dietary Supplements — Vitamin B12", url: "https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/" },
  odsD: { label: "NIH Office of Dietary Supplements — Vitamin D", url: "https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/" },
  odsCal: { label: "NIH Office of Dietary Supplements — Calcium", url: "https://ods.od.nih.gov/factsheets/Calcium-HealthProfessional/" },
  issn: { label: "ISSN position stand: protein and exercise (2017)", url: "https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0177-8" },
  sleep: { label: "AASM & Sleep Research Society consensus on sleep duration (2015)", url: "https://pubmed.ncbi.nlm.nih.gov/26039963/" },
  whoAct: { label: "WHO guidelines on physical activity and sedentary behaviour (2020)", url: "https://www.who.int/publications/i/item/9789240015128" },
  dysmen: { label: "Cochrane review: exercise for primary dysmenorrhoea (2019)", url: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD004142.pub4/full" },
  anaemia: { label: "WHO: anaemia — haemoglobin thresholds and causes", url: "https://www.who.int/news-room/fact-sheets/detail/anaemia" },
  water: { label: "EFSA scientific opinion on dietary reference values for water (2010)", url: "https://www.efsa.europa.eu/en/efsajournal/pub/1459" },
  fibre: { label: "WHO/FAO and ICMR-NIN guidance on dietary fibre", url: "https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI07052024P.pdf" },
  hair: { label: "AAD: hair loss — causes and when to see a dermatologist", url: "https://www.aad.org/public/diseases/hair-loss" },
  acne: { label: "AAD: acne — causes and treatment", url: "https://www.aad.org/public/diseases/acne" },
  pcos: { label: "International Evidence-Based Guideline for PCOS (2023)", url: "https://www.monash.edu/medicine/mchri/pcos/guideline" },
  weight: { label: "NICE / WHO guidance on rate of weight loss", url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" },
} satisfies Record<string, Source>;

export interface Why {
  /** What it does in the body. */
  body: string;
  /** What to do about it, in her kitchen and her day. */
  doIt: string[];
  /** What this cannot tell her. Always rendered — this is the honesty of the whole section. */
  limit: string;
  strength: Strength;
  sources: Source[];
}

export const WHY: Record<string, Why> = {
  protein: {
    body:
      "Protein tutt-putt hoye muscle fibre nu dobara banaunda hai, te enzymes te hormones vi ohe ton bande ne. Workout muscle nu tordda hai; protein ohnu joddda hai. Ghatt protein naal weight ghatda ta hai, par naal naal muscle vi jandi hai — fir body dhili lagdi hai, tight nahin.",
    doIt: [
      "Har khane naal ik protein cheez: dal, rajma, chole, paneer, dahi, soya, mungi di dal.",
      "Roti naal dal — dove milke poora protein de dinde ne, kise ik naalon behtar.",
      "Sasta tareeka: chana (bhigoye hoye), moongfali, sattu, dahi. Protein powder di lodd nahin.",
      "Workout wale din thodda vaddh — bhukh waang nahin, plate waang: ik vaddhi katori dal ja dahi.",
    ],
    limit:
      "Eh number tuhade logged khane ton banda hai. Je tusi sab kuch log nahin kita, ta eh ghatt dikhega — eh deficiency nahin, record di kami hai.",
    strength: "evidence",
    sources: [SRC.issn, SRC.rda],
  },

  iron: {
    body:
      "Iron haemoglobin banaunda hai — ohi khoon vich oxygen nu har muscle te dimaag tak pahunchaunda hai. Iron ghatt hove ta thakan, saah chaddhna te chakkar aa sakde ne, kyunki oxygen poori nahin pahunch rahi. Aurtan vich period de khoon naal har maheene kuchh iron jaanda hai, isey layi lodd mardan naalon vaddhi hai (ICMR: 29 mg roz).",
    doIt: [
      "Palak, methi, bathua, gurr, chana, rajma, til, moongfali, poha.",
      "Iron naal vitamin C — nimbu, amla, tamatar, shimla mirch. Eh plant-wala iron kai gunna vaddh chusda hai.",
      "Khane de naal chaah/coffee na — ohde vich tannin iron rok dinde ne. Ik ghanta pehlan ja baad.",
      "Lohe di kadhai vich khatta khana (tamatar wala) pakauna — thodda iron khane vich aa jaanda hai.",
    ],
    limit:
      "Khane da record kadi vi iron di kami nahin daas sakda. Oh sirf khoon di jaanch — haemoglobin te ferritin — daasdi hai. Je thakan lagatar hai ta test karwao, app te bharosa na karo.",
    strength: "evidence",
    sources: [SRC.odsIron, SRC.rda, SRC.anaemia],
  },

  b12: {
    body:
      "B12 nerve de upar wali tah te khoon de nave cell banaun vich lagda hai. Eh sirf jaanvaran ton aaundi cheezan vich hundi hai — dahi, doodh, paneer. Pooran shakahari khane vich sab ton zyada ehi ghatt rehndi hai, te ehdi kami kai mahine baad dikhdi hai: hath-pairan vich jhunjhuni, thakan, bhulakkadpan.",
    doIt: [
      "Roz doodh, dahi ja paneer — thodda thodda, roz.",
      "Fortified cheezan (jin de packet te 'B12 added' likhya hove).",
      "Je doodh-dahi bilkul nahin khande, ta doctor naal gall karo — eh oh cheez hai jithe test asal vich kamm aaunda hai.",
    ],
    limit:
      "B12 di kami da andaaza khane ton nahin lagda. Te app kadi vi high-dose supplement nahin daasega — oh doctor da kamm hai.",
    strength: "evidence",
    sources: [SRC.odsB12, SRC.rda],
  },

  calcium: {
    body:
      "Calcium haddi te dandan vich jamda hai, par ohda kamm sirf dhancha nahin — muscle da sukkarna te nerve da signal vi ehde te chalda hai. Khoon vich calcium hamesha barabar rakhiya jaanda hai; je khane ton nahin milda ta body haddi vichon kaddh laindi hai. Isey layi kami saalan tak chupi rehndi hai.",
    doIt: [
      "Dahi, doodh, paneer, til (til de laddu), ragi, sarson da saag, bhindi.",
      "Vitamin D naal milke hi calcium theek chusda hai — dhup vich 15-20 minute.",
    ],
    limit: "Haddi di mazbooti da pata app nahin laa sakdi; oh scan te hi dikhdi hai.",
    strength: "guideline",
    sources: [SRC.odsCal, SRC.rda],
  },

  vitD: {
    body:
      "Vitamin D calcium nu chusan vich lagdi hai te muscle di taqat naal vi juddi hai. Khane vich bahut ghatt hundi hai — asli source dhup hai, jadon chamdi te sidhi painde.",
    doIt: [
      "Subah ja shaam di dhup, 15-20 minute, baahan te lattan khulliyan.",
      "Fortified doodh te dahi.",
    ],
    limit:
      "Bharat vich kami aam hai, par 'aam hai' da matlab eh nahin ki tuhanu hai. Sirf khoon di jaanch daasdi hai, te dose doctor dinda hai — app nahin.",
    strength: "evidence",
    sources: [SRC.odsD],
  },

  fibre: {
    body:
      "Fibre hazam nahin hunda — ohi ohda kamm hai. Oh paani khich ke tatti nu narm te bhaari banaunda hai, pet de changge bacteria da khana banda hai, te khane nu hauli hauli chhaddda hai, jis naal bhukh jaldi wapas nahin aaundi.",
    doIt: [
      "Chhilka wali dal, chana, rajma, sabziyan, phal (juice nahin — poora phal), oats, daliya.",
      "Fibre vadhao ta paani vi vadhao — nahin ta pet hor bhaari lagega.",
    ],
    limit: "Pet di har takleef fibre naal theek nahin hundi. Lagatar dard, khoon ja wazan ghatna — eh doctor layi hai.",
    strength: "guideline",
    sources: [SRC.fibre, SRC.guide],
  },

  water: {
    body:
      "Paani khoon da volume, body da taapmaan te gurdeyan di safai sambhalda hai. Thodda ghatt hove ta pehle sir dard, thakan te dhyaan da tuttna dikhda hai — pyaas kai vaari baad vich aaundi hai.",
    doIt: [
      "Har khane naal ik gilas — yaad rakhna sauka ho jaanda hai.",
      "Workout wale din 2-3 gilas vaddh.",
      "Peshab da rang halka peela — ehi sab ton sauka ishara hai.",
    ],
    limit:
      "Paani da koi ik jaadui number nahin. Jo gintee app dikhaundi hai oh wazan te activity ton banaya andaza hai, pakka hukam nahin.",
    strength: "guideline",
    sources: [SRC.water, SRC.guide],
  },

  sleep: {
    body:
      "Neend vich hi muscle di marammat, hormone da santulan te yaad da pakka hona hunda hai. Bade logan layi 7 ghante ton ghatt neend regularly sehat layi theek nahin mani jandi. Neend poori na hove ta agle din bhukh vaddh lagdi hai te training bhaari lagdi hai — eh himmat di kami nahin, body di chemistry hai.",
    doIt: [
      "Sauan te uthan da waqt ik hi rakho — chhutti wale din vi.",
      "Soan ton 2 ghante pehlan chaah/coffee nahin.",
      "Kamra hanera te thanda; phone bistar ton door.",
    ],
    limit:
      "App tuhadi neend nahin maapdi — jo tusi likhya, ohi ginda hai. Je raat bhar neend hi nahin aandi ja saah rukda hai, ta oh doctor naal gall karan wali gall hai.",
    strength: "evidence",
    sources: [SRC.sleep],
  },

  activity: {
    body:
      "WHO bade logan layi hafte vich 150-300 minute darmiyani kasrat te hafte vich do din muscle wali kasrat kehnda hai. Chalna sab ton sasti te sab ton pakki kasrat hai: dil, shakkar da santulan te mood — teenan te asar.",
    doIt: [
      "Roz di sair nu kamm naal joddo — sabzi lain paidal.",
      "Hafte vich do din muscle wala kamm: squat, push, pull, carry.",
      "Baithan de vichkaar har ghante khadde hona.",
    ],
    limit: "Minute ginne naal sehat nahin bandi; eh sirf dikhaunda hai ki tusi kinna hille.",
    strength: "evidence",
    sources: [SRC.whoAct],
  },

  weightTrend: {
    body:
      "Wazan roz badalda hai — paani, namak, tatti, period, sab ohnu hilaunde ne. Isey layi ik din da number kuch nahin kehnda; sirf kai haftiyan di dhaara (trend) kuch kehndi hai. Hafte vich lagbhag 0.25-0.5 kg ghatna sambhalan yog raftaar mani jandi hai.",
    doIt: [
      "Hafte vich ik ja do vaari hi wazan, ohi waqt, subah, bathroom ton baad.",
      "Hafte di average vekho, roz da number nahin.",
      "Naal naal kamar da naap — kai vaari wazan rukda hai te naap ghatda rehnda hai.",
    ],
    limit:
      "Tez wazan ghatna changga nahin — ohde naal muscle te neend dove jaande ne, te wapas aaun da khatra vaddhda hai. Jekar wazan bina koshish de ghat reha hai, ta oh doctor da sawaal hai.",
    strength: "guideline",
    sources: [SRC.weight],
  },

  cyclePhase: {
    body:
      "Cycle de alag hisseyan vich hormone badalde ne, te ohde naal energy, neend te mood vi. Period ton pehlan wale dinan vich thakan te chidchidapan aam hai; period de dinan vich dard te khoon de naal iron vi jaanda hai. Kasrat band karna zaroori nahin — Cochrane de review mutabik halki-darmiyani kasrat period de dard nu ghatan vich madad kar sakdi hai.",
    doIt: [
      "Dard wale dinan vich hauli kamm: sair, stretching, yoga-wangu harkat.",
      "Period de baad de dinan vich taqat wala kamm sab ton changga lagda hai — jadon energy wapas aaundi hai.",
      "Period de dinan vich iron wali cheezan vaddh (palak, gurr, chana) te naal nimbu.",
    ],
    limit:
      "App hormone nahin maapdi. Period di gintee ton PCOS ja koi hormone di bimari nahin daasi ja sakdi — bahut bhaari khoon, bahut dard ja 90 din ton period na auna, eh doctor layi hai.",
    strength: "evidence",
    sources: [SRC.dysmen, SRC.pcos],
  },

  fatigue: {
    body:
      "Thakan de bahut saare kaaran hunde ne te sab ton aam kaaran vitamin di kami nahin hundi. Pehle eh vekho: neend kinni, khana kinna, paani kinna, period de kehde din, te stress. Iron ja B12 di kami vi kaaran ho sakdi hai — par oh sirf khoon di jaanch naal pata lagdi hai, lakshan ton nahin.",
    doIt: [
      "Pehlan teen din de neend, khane te paani de record vekho — akser jawab othe hi hunda hai.",
      "Je teenon theek ne te thakan fir vi hai, ta ohnu likhte raho — doctor nu dikhaun layi ohi sab ton kamm di cheez hai.",
    ],
    limit:
      "Eh app kise vi lakshan ton bimari nahin dass sakdi, te nahin dassegi. Lagatar thakan, saah chaddhna ja dil dhadakna — doctor nu milo.",
    strength: "practice",
    sources: [SRC.anaemia, SRC.odsIron],
  },

  skin: {
    body:
      "Keel-muhase tel di granthi, band pore te bacteria naal bande ne, te hormone ohnu vadhaunde ne — isey layi kai vaari cycle naal milde julde dikhde ne. Chamdi di dryness mausam, saabun te garam paani naal vi hundi hai.",
    doIt: [
      "Ik waqt vich ik hi cheez badlo (saabun ja cream) — nahin ta pata nahin lagega ki kis naal farak piya.",
      "Jo laaya ohnu likho, taaki pattern aap dikh jaave.",
    ],
    limit:
      "Chamdi ton koi vitamin di kami nahin padhi ja sakdi. Gehre, dard wale muhase ja daag chhaddan wale muhase — dermatologist layi ne.",
    strength: "guideline",
    sources: [SRC.acne],
  },

  hair: {
    body:
      "Roz 50-100 vaal jhadna aam hai. Bahut zyada jhadna kai vaari bimari, bukhar, janam, bahut wazan ghatna ja iron di kami de 2-3 mahine baad shuru hunda hai — matlab asli kaaran pichhe kitey hunda hai.",
    doIt: [
      "Jhadan nu haftewaar likho, roz nahin — roz da farak sirf ghabrahat dinda hai.",
      "Khichke bani choti ja garam tool ghatt karo.",
    ],
    limit:
      "Vaalan ton kise nutrient di kami nahin padhi ja sakdi. Chitte chamde de dhabbe, khujli, ja ik thaan ton saaf gol ganjapan — doctor nu dikhao.",
    strength: "guideline",
    sources: [SRC.hair],
  },

  recovery: {
    body:
      "Muscle kasrat vich tutdi hai te aaram vich bandi hai. Ohi muscle nu dobara lagatar lagana — bina 48 ghante de — ohnu banan da mauka hi nahin dinda. Soreness nuksan da maap nahin hai; naa dard da matlab eh nahin ki kamm nahin hoya.",
    doIt: ["Ik muscle group de vich do din da faasla.", "Hafte vich ik halka hafta har 6-8 hafte baad.", "Neend — marammat othe hi hundi hai."],
    limit: "Dard jo jodd de andar hove, ja jo agle din vadh jaave — oh aaram nahin, jaanch mangda hai.",
    strength: "evidence",
    sources: [SRC.issn, SRC.sleep],
  },

  digestion: {
    body:
      "Pet bhaari, gas ja kabz akser teen cheezan naal juddi hai: fibre, paani te harkat. Teenon vichon koi ik ghatt hove ta baaki vi kamm karna chhad dinde ne.",
    doIt: ["Khane naal paani, te din vich sair.", "Chhilka wali dal te sabzi vadhao, par hauli hauli.", "Khane da waqt roz lagbhag ohi."],
    limit:
      "Lagatar pet dard, tatti vich khoon, bina koshish wazan ghatna, ja raat nu jaganwala dard — eh app layi nahin, doctor layi ne.",
    strength: "guideline",
    sources: [SRC.guide, SRC.fibre],
  },
};

export const whyOf = (k: string) => WHY[k];
