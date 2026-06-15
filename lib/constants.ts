/**
 * Application-wide constants
 */

export const SITE_NAME = "Luxury Store";
export const SITE_TAGLINE = "Premium Fashion & Lifestyle";
export const SITE_DESCRIPTION = "Discover handpicked luxury items curated for the discerning taste.";

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "/collections" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
  ],
  support: [
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Returns", href: "/returns" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Shipping Policy", href: "/shipping" },
  ],
};

export const PRODUCT_CATEGORIES = [
  { id: "apparel", name: "Apparel" },
  { id: "accessories", name: "Accessories" },
  { id: "home", name: "Home & Décor" },
  { id: "jewelry", name: "Jewelry" },
  { id: "beauty", name: "Beauty" },
  { id: "electronics", name: "Electronics" },
];

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export const ITEMS_PER_PAGE = 12;

export const SHIPPING_METHODS = [
  { id: "standard", name: "Standard Shipping", cost: 0, days: "5-7" },
  { id: "express", name: "Express Shipping", cost: 25, days: "2-3" },
  { id: "overnight", name: "Overnight Shipping", cost: 75, days: "Next Day" },
];

export const PAYMENT_METHODS = [
  { id: "card", name: "Credit Card" },
  { id: "paypal", name: "PayPal" },
  { id: "apple_pay", name: "Apple Pay" },
  { id: "google_pay", name: "Google Pay" },
];
