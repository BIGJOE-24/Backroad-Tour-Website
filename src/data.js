import img1 from "./images/tour-1.jpeg";
import img2 from "./images/tour-2.jpeg";
import img3 from "./images/tour-3.jpeg";
import img4 from "./images/tour-4.jpeg";

export const pageLinks = [
  { id: 1, text: "home", href: "#home" },
  { id: 2, text: "about", href: "#about" },
  { id: 3, text: "services", href: "#services" },
  { id: 4, text: "tours", href: "#tours" },
];

export const socialLinks = [
  { id: 1, href: "https://www.twitter.com", icon: "fab fa-facebook" },
  { id: 2, href: "https://www.twitter.com", icon: "fab fa-twitter" },
  { id: 3, href: "https://www.twitter.com", icon: "fab fa-squarespace" },
];

export const services = [
  {
    id: 1,
    icon: "fas fa-wallet fa-fw",
    title: "saving money",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.",
  },

  {
    id: 2,
    icon: "fas fa-tree fa-fw",
    title: "endless hiking",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.",
  },

  {
    id: 3,
    icon: "fas fa-socks fa-fw",
    title: "amazing comfort",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit.Asperiores, officia.",
  },
];

export const tours = [
  {
    id: 1,
    img: img1,
    title: "Tibet Adventure",
    date: "august 26th, 2020",
    country: "china",
    duration: 6,
    cost: 2100,
  },
  {
    id: 2,
    img: img2,
    title: "best of java",
    date: "october 1th, 2020",
    country: "indonesia",
    duration: 11,
    cost: 1400,
  },
  {
    id: 3,
    img: img3,
    title: "explore hong kong",
    date: "september 15th, 2020",
    country: "hong kong",
    duration: 8,
    cost: 5000,
  },
  {
    id: 4,
    img: img4,
    title: "kenya highlights",
    date: "december 5th, 2019",
    country: "kenya",
    duration: 20,
    cost: 3300,
  },
];
