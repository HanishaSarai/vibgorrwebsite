import React from "react";
import eng1 from "../assets/v1(1).jpg";
import mehndi1 from "../assets/v2(1).jpg";
import haldi1 from "../assets/v3(1).jpg";
import dance1 from "../assets/v4(1).jpg";
import wedding1 from "../assets/v5(1).jpg";
import rec1 from "../assets/v6(1).jpg";
import sec1 from "../assets/v7(1).jpg";
import { AiFillHeart } from "react-icons/ai";


const promises = [
  {
    id: 1,
    title: "Promise One: Nourishment & Prosperity",
    image: eng1,
    details: [
      "In the first vow, the couple seeks divine blessings for a life filled with nourishment and abundance.",
      "The groom promises to provide for the family's needs with honesty and effort.",
      "The bride, in turn, promises to manage the household with care, turning the home into a haven of warmth and fulfillment.",
      "Together, they express their shared responsibility in ensuring a prosperous and happy life."
    ],
  },
  {
    id: 2,
    title: "Promise Two: Strength & Support",
    image: mehndi1,
    details: [
      "This vow represents the physical, mental, and emotional strength needed in marriage.",
      "The groom promises to protect and uplift his partner in every walk of life.",
      "The bride pledges to stand strong beside her partner, offering unwavering love and encouragement.",
      "They commit to being each other's anchor in times of difficulty and joy alike."
    ],
  },
  {
    id: 3,
    title: "Promise Three: Wealth and Prosperity",
    image: haldi1,
    details: [
      "In this vow, the couple prays for financial growth and shared success in their journey.",
      "They agree to work together to build and manage wealth wisely, without greed.",
      "Their focus is not just on material prosperity, but also on cultivating values that enrich life.",
      "It emphasizes mutual effort and shared rewards for a stable, secure future."
    ],
  },
  {
    id: 4,
    title: "Promise Four: Love and Respect",
    image: dance1,
    details: [
      "The fourth promise centers on mutual respect, trust, and affection.",
      "The groom vows to treat his partner as an equal, cherishing her presence in his life.",
      "The bride promises to offer companionship filled with love, empathy, and mutual understanding.",
      "It establishes the foundation of emotional harmony that lasts a lifetime."
    ],
  },
  {
    id: 5,
    title: "Promise Five: Children and Family",
    image: wedding1,
    details: [
      "This vow is a promise to build a family grounded in love and care.",
      "The couple seeks blessings for healthy, happy children, and commits to being nurturing and responsible parents.",
      "They also pledge to maintain close ties with extended family and respect familial bonds.",
      "It represents the vision of a wholesome and united family life."
    ],
  },
  {
    id: 6,
    title: "Promise Six: Health and Harmony",
    image: rec1,
    details: [
      "The sixth vow is a commitment to physical, emotional, and spiritual well-being.",
      "They promise to take care of each other's health, practice patience, and maintain peace in the relationship.",
      "Together, they agree to create a home filled with tranquility, kindness, and mutual understanding.",
      "It reflects their intention to grow as individuals and as a couple in a harmonious environment."
    ],
  },
  {
    id: 7,
    title: "Promise Seven: Lifelong Loyalty",
    image: sec1,
    details: [
      "In this final vow, the couple pledges eternal loyalty, devotion, and friendship.",
      "They promise to walk together as soulmates, in this life and beyond.",
      "No matter the circumstance, they will remain faithful, honest, and emotionally connected.",
      "This promise represents the ultimate union — a sacred bond of oneness that time cannot break."
    ],
  },
];

export default function PromiseDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 mt-5">
      <h1 className="text-6xl font-bold text-center text-[#c87c38] mb-16">
        The Seven Promises
      </h1>

      <div className="space-y-16">
        {promises.map((promise, index) => (
          <div
            key={promise.id}
            className={`flex flex-col md:flex-row ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
              } items-center gap-8 md:gap-12`}
          >
            {/* Image */}
            <div className="md:w-1/2 w-full h-[400px] overflow-hidden rounded-2xl shadow-lg">
              <img
                src={promise.image}
                alt={promise.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="md:w-1/2 w-full">
              <h2 className="text-2xl md:text-3xl font-semibold text-[#a9682e] mb-4">
                {promise.title}
              </h2>
              <div className="space-y-3 text-gray-700 text-lg leading-relaxed">
                {promise.details.map((d, i) => (
                  <p key={i} className="flex items-start gap-2">
                    <AiFillHeart className="text-[#c87c38] mt-1 shrink-0" />
                    <span>{d}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}