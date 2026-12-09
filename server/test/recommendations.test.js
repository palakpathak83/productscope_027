import test from "node:test";
import assert from "node:assert/strict";
import { rankProducts, summarizeReviewText } from "../src/services/recommendations.js";
import { getCategoryCatalog } from "../src/providers/categoryCatalog.js";

test("rankProducts returns products with transparent scores", () => {
  const results = rankProducts([
    { id: "1", title: "Wireless headphones", description: "Bluetooth audio", rating: 4.8, image: "img", url: "url", category: "Audio", brand: "A" },
    { id: "2", title: "Desk lamp", description: "LED light", rating: null }
  ], { query: "wireless headphones" });
  assert.equal(results.length, 2);
  assert.ok(results[0].recommendationScore >= results[1].recommendationScore);
  assert.equal(typeof results[0].recommendationScore, "number");
});

test("review summary only uses supplied text", () => {
  const summary = summarizeReviewText("Great quality and easy to use. The device broke after one day.");
  assert.equal(summary.sentenceCount, 2);
  assert.equal(summary.positiveThemes.length, 1);
  assert.equal(summary.concerns.length, 1);
});

test("every browse category has at least five clearly labeled sample products", () => {
  for (const category of [
    "all-products", "electronics", "home", "fashion",
    "food-grocery", "books", "gaming"
  ]) {
    const result = getCategoryCatalog(category);
    assert.ok(result, `${category} should exist`);
    assert.ok(result.products.length >= 5, `${category} should have at least five products`);
    assert.ok(result.products.every(product =>
      product.source === "sample" &&
      product.image.startsWith("https://images.unsplash.com/") &&
      product.rating === null &&
      product.reviewCount === null
    ));
    assert.ok(result.notices[0].includes("not live"));
  }

  const runningShoes = getCategoryCatalog("fashion").products.find(product =>
    product.title === "Road Running Shoes"
  );
  assert.ok(runningShoes);
  assert.match(runningShoes.image, /photo-1552346154-21d32810aba3/);
});
