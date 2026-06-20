import { assetPath } from "../lib/paths";

export const site = {
  name: "Rumchester",
  tagline: "Rochester, NY's only Rum Group",
  instagramUrl: "https://www.instagram.com/rumchester/",
  intro:
    "A small social group for curious rum drinkers, bottle-share regulars, tiki-at-home experimenters, and Rochester neighbors who like a good story with a good pour.",
  story: [
    "Rumchester is starting simply: good bottles, better questions, and a local table where people can compare notes without pretense.",
    "We are Rochester-based and rum-focused, with room for tastings, cocktail experiments, history nights, and whatever the group decides to build together next.",
  ],
};

export const images = {
  hero: assetPath("assets/hero-rum-route.svg"),
  story: assetPath("assets/story-tasting.svg"),
};

export const gallery = [
  {
    title: "Tasting Notes",
    image: assetPath("assets/gallery-tasting.svg"),
  },
  {
    title: "Shelf Finds",
    image: assetPath("assets/gallery-shelf.svg"),
  },
  {
    title: "Local Routes",
    image: assetPath("assets/gallery-map.svg"),
  },
];

export const principles = [
  "Low-key tastings",
  "Local gatherings",
  "Rum stories",
  "No snobbery",
];
