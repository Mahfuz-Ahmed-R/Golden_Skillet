export const SITE_CONFIG = {
  "brand": "Golden Skillet",
  "slugName": "golden-skillet",
  "tagline": "Fast 30-minute dinners, viral bean skillets, cozy comfort food, and easy mocktails.",
  "heroTitle": "Golden Skillet: Fast, Viral-Worthy Weeknight Recipes",
  "heroSubtitle": "Full recipes near the top, clear ingredient quantities, print buttons, and honest nutrition estimates.",
  "niche": "Quick Trending Recipes",
  "pinterest": "@goldenskilletdaily",
  "postRoute": "blog",
  "privacyRoute": "privacy-policy",
  "extraLegal": "disclaimer",
  "aboutSummary": "Golden Skillet publishes fast, approachable recipes—from 25-minute Pizza Beans to 15-minute noodles and mocktails.",
  "honestyNote": "Research-based recipe ideas — not yet kitchen-tested by our team. Always check food allergies and cook proteins to USDA safe temperatures.",
  "categories": [
    {
      "name": "Quick 30 Minute Dinner Recipes",
      "slug": "quick-30-minute-dinner-recipes"
    },
    {
      "name": "Viral Easy Recipes to Try",
      "slug": "viral-easy-recipes-to-try"
    },
    {
      "name": "Cozy Comfort Food Recipes",
      "slug": "cozy-comfort-food-recipes"
    },
    {
      "name": "Healthy Bean Recipes",
      "slug": "healthy-bean-recipes"
    },
    {
      "name": "Easy Drinks and Mocktails",
      "slug": "easy-drinks-and-mocktails"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://golden-skillet.vercel.app').replace(/\/+$/, '');
