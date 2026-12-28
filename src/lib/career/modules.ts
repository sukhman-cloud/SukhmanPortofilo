import type { CareerModule } from "./types";

/**
 * Eight modules. These are the fourteen parts Sukhman asked for, regrouped so each one
 * fits a phone screen instead of being one endless page.
 *
 * Module 5 is the one nobody writes: the roles that exist and pay well, but never show up
 * in a career video — airport retail leasing, network planning, ancillary revenue, hotel
 * distribution, learning & development.
 */
export const CAREER_MODULES: CareerModule[] = [
  { id: "map", n: 1, title: "Eh industry hai ki", sub: "Airline, airport te hotel — teen vakhre employer, ik naksha", icon: "grid" },
  { id: "air", n: 2, title: "Aasmaan da paasa", sub: "Airline te airport: udan wale, zameen wale, te office wale", icon: "compass" },
  { id: "hotel", n: 3, title: "Hotel te luxury hospitality", sub: "3-star ton luxury tak — andar da poora dhaancha", icon: "bag" },
  { id: "sales", n: 4, title: "Hotel Sales te Corporate Sales", sub: "Kamre nahin — contract vechan wala kamm", icon: "briefcase" },
  { id: "hidden", n: 5, title: "Jo role koi nahin dassda", sub: "Changi tankhah, saaf kamm — te kise video ch nahin aaunde", icon: "bulb" },
  { id: "study", n: 6, title: "Padhaai, degree te certificate", sub: "Kehdi cheez employer ginda hai, te kehdi sirf vikdi hai", icon: "book-open" },
  { id: "real", n: 7, title: "Paisa te asli zindagi", sub: "Tankhah, shift, grooming, te bahar jaan da sach", icon: "wallet" },
  { id: "choose", n: 8, title: "Apna faisla", sub: "Raahan nu naal-naal taulna, te 6 mahine da raah", icon: "target" },
];

export const careerModule = (id: string) => CAREER_MODULES.find((m) => m.id === id);
