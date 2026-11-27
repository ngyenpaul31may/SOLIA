import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ALL_PRODUCTS,
  CATALOG_BY_ID,
  COOKING_VERBS,
  HERO_SLIDES,
  PROMO_SLIDES,
} from '../src/data/grazaData.ts';
import { TRANSLATIONS } from '../src/i18n/translations.ts';
import {
  FREE_SHIPPING_THRESHOLD,
  addCartItem,
  getCartTotals,
  removeCartItem,
  updateCartQuantity,
} from '../src/utils/cart.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const PUBLIC_DIR = path.join(ROOT, 'public');

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

test('cart.ts add, increment, decrement, remove, clamp, and free-shipping math', () => {
  const drizzle = CATALOG_BY_ID.drizzle; // $25
  const sizzle = CATALOG_BY_ID.sizzle; // $16

  assert.deepEqual(getCartTotals([]), {
    itemCount: 0,
    subtotal: 0,
    remainingForFreeShipping: FREE_SHIPPING_THRESHOLD,
    freeShippingProgress: 0,
    qualifiesForFreeShipping: false,
  });

  const initial = [];
  let cart = addCartItem(initial, drizzle, 1);
  assert.equal(initial.length, 0);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  assert.equal(addCartItem(cart, drizzle, 0), cart);
  assert.equal(addCartItem(cart, drizzle, -3), cart);
  assert.equal(addCartItem(cart, drizzle, Number.NaN), cart);
  assert.equal(addCartItem(cart, drizzle, Number.POSITIVE_INFINITY), cart);

  cart = addCartItem(cart, drizzle, 1.9);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  assert.deepEqual(getCartTotals(cart), {
    itemCount: 2,
    subtotal: 50,
    remainingForFreeShipping: 0,
    freeShippingProgress: 100,
    qualifiesForFreeShipping: true,
  });

  cart = addCartItem(cart, sizzle, 2); // +$32 => $82
  const overTotals = getCartTotals(cart);
  assert.equal(overTotals.itemCount, 4);
  assert.equal(overTotals.subtotal, 82);
  assert.equal(overTotals.remainingForFreeShipping, 0);
  assert.equal(overTotals.freeShippingProgress, 100);
  assert.equal(overTotals.qualifiesForFreeShipping, true);

  cart = updateCartQuantity(cart, 'drizzle', 1); // $25 + $32 = $57
  assert.equal(getCartTotals(cart).subtotal, 57);
  cart = updateCartQuantity(cart, 'sizzle', 1); // $25 + $16 = $41
  assert.deepEqual(getCartTotals(cart), {
    itemCount: 2,
    subtotal: 41,
    remainingForFreeShipping: 9,
    freeShippingProgress: 82,
    qualifiesForFreeShipping: false,
  });

  cart = updateCartQuantity(cart, 'sizzle', 0);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].product.id, 'drizzle');

  cart = updateCartQuantity(cart, 'drizzle', Number.NaN);
  assert.equal(cart.length, 0);

  cart = addCartItem(addCartItem([], drizzle, 1), sizzle, 1);
  cart = removeCartItem(cart, 'drizzle');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].product.id, 'sizzle');
});

test('grazaData.ts catalog, slides, and cooking verb referential integrity', () => {
  assert.ok(ALL_PRODUCTS.length > 0);
  const seenIds = new Set();
  for (const product of ALL_PRODUCTS) {
    assert.ok(!seenIds.has(product.id), `Duplicate product id: ${product.id}`);
    seenIds.add(product.id);
    assert.ok(product.price > 0, `Product ${product.id} must have positive price`);
    assert.equal(CATALOG_BY_ID[product.id], product);
  }

  for (const slide of HERO_SLIDES) {
    assert.ok(
      CATALOG_BY_ID[slide.productId],
      `HERO_SLIDES "${slide.id}" references missing productId "${slide.productId}"`
    );
  }

  const allowedBandColors = new Set(['#fbd535', '#9eef80', '#f6e6d9']);
  for (const slide of PROMO_SLIDES) {
    assert.ok(
      CATALOG_BY_ID[slide.productId],
      `PROMO_SLIDES "${slide.id}" references missing productId "${slide.productId}"`
    );
    assert.ok(
      allowedBandColors.has(slide.bgColor.toLowerCase()),
      `PROMO_SLIDES "${slide.id}" uses disallowed band surface "${slide.bgColor}"`
    );
  }

  for (const verb of COOKING_VERBS) {
    const oilId = verb.recommendedOil.toLowerCase();
    assert.ok(
      CATALOG_BY_ID[oilId],
      `COOKING_VERBS "${verb.id}" recommendedOil "${verb.recommendedOil}" does not resolve in CATALOG_BY_ID`
    );
  }
});

test('i18n en and vi translation tables have identical keys, non-empty values, matching placeholders, and SOLIA branding', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  const viKeys = Object.keys(TRANSLATIONS.vi).sort();

  assert.ok(enKeys.length > 0, 'Expected non-empty EN translations');
  assert.deepEqual(viKeys, enKeys, 'EN and VI translation key sets must match identically');

  const extractPlaceholders = (str) =>
    [...str.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

  for (const key of enKeys) {
    const enVal = TRANSLATIONS.en[key];
    const viVal = TRANSLATIONS.vi[key];

    assert.equal(typeof enVal, 'string', `EN "${key}" must be a string`);
    assert.equal(typeof viVal, 'string', `VI "${key}" must be a string`);
    assert.ok(enVal.trim().length > 0, `EN "${key}" must be non-empty`);
    assert.ok(viVal.trim().length > 0, `VI "${key}" must be non-empty`);
    assert.deepEqual(
      extractPlaceholders(viVal),
      extractPlaceholders(enVal),
      `Placeholder mismatch between EN and VI for key "${key}"`
    );
    assert.equal(/\bgraza\b/i.test(enVal), false, `User-facing GRAZA found in EN "${key}"`);
    assert.equal(/\bgraza\b/i.test(viVal), false, `User-facing GRAZA found in VI "${key}"`);
  }
});

test('all media assets exist in public/ and use relative ./ paths (GitHub Pages compatible)', () => {
  for (const requiredAsset of [
    'DESIGN.md',
    'public/favicon.svg',
    'public/videos/hero-cooking.mp4',
  ]) {
    const fullPath = path.join(ROOT, requiredAsset);
    assert.ok(fs.existsSync(fullPath), `Required file missing: ${requiredAsset}`);
    assert.ok(fs.statSync(fullPath).size > 0, `Required file empty: ${requiredAsset}`);
  }

  const filesToCheck = [...walkFiles(SRC_DIR), path.join(ROOT, 'index.html')];
  const referencedMedia = new Set();

  for (const file of filesToCheck) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');

    // Disallow root-relative /images/, /videos/, or /favicon.svg paths
    assert.equal(
      /['"`]\/(?:images|videos)\/|['"`]\/favicon\.svg/.test(content),
      false,
      `Root-relative public asset path found in ${rel} (must use ./images/, ./videos/, or ./favicon.svg)`
    );

    for (const match of content.matchAll(/['"`](\.\/(?:images|videos)\/[^'"`\s]+)['"`]/g)) {
      referencedMedia.add(match[1]);
    }
  }

  assert.ok(referencedMedia.size > 0, 'Expected at least one ./images/* or ./videos/* reference');
  for (const mediaPath of referencedMedia) {
    const diskPath = path.join(PUBLIC_DIR, mediaPath.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing media asset on disk: ${mediaPath}`);
    assert.ok(fs.statSync(diskPath).size > 0, `Media asset is empty (0 bytes): ${mediaPath}`);
  }
});

test('DESIGN.md guardrails, HeroSection 100svh plate, and anchor integrity', () => {
  const allowedHexes = new Set([
    '#3c422e',
    '#fff4ec',
    '#f6e6d9',
    '#9eef80',
    '#d1e030',
    '#fbd535',
  ]);
  const forbiddenPattern =
    /#000(?:000)?\b|\b(?:text|bg|border)-black\b|\b(?:gray|slate|zinc|neutral|stone)-\d|\b(?:shadow-|drop-shadow)|#(?:666|999|ccc)\b|rgba\(\s*0\s*,\s*0\s*,\s*0/i;

  const filesToAudit = [
    ...walkFiles(SRC_DIR),
    path.join(ROOT, 'index.html'),
    path.join(PUBLIC_DIR, 'favicon.svg'),
  ];
  const definedIds = new Set();
  const referencedAnchors = [];

  for (const file of filesToAudit) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');

    assert.equal(
      forbiddenPattern.test(content),
      false,
      `Forbidden color or shadow token found in ${rel}`
    );

    const withoutShadowReset = content.replace(/box-shadow:\s*none\s*!important\s*;/gi, '');
    assert.equal(
      /box-shadow\s*:/i.test(withoutShadowReset),
      false,
      `Disallowed box-shadow declaration in ${rel}`
    );

    for (const match of content.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
      const hex = match[0].toLowerCase();
      assert.ok(allowedHexes.has(hex), `Non-DESIGN.md hex color "${hex}" found in ${rel}`);
    }

    for (const match of content.matchAll(/\bid="([^"]+)"/g)) {
      definedIds.add(match[1]);
    }
    for (const match of content.matchAll(/href[:=]\s*['"]#([a-zA-Z0-9_-]+)['"]/g)) {
      referencedAnchors.push({ file: rel, anchor: match[1] });
    }
  }

  // Verify HeroSection preserves exact 100svh video plate
  const heroSource = fs.readFileSync(path.join(SRC_DIR, 'components', 'HeroSection.tsx'), 'utf8');
  assert.ok(heroSource.includes('h-[100svh]'), 'HeroSection.tsx must keep h-[100svh] video plate');

  // Verify index.html has no GRAZA brand mentions
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.equal(/\bgraza\b/i.test(indexHtml), false, 'index.html must not contain GRAZA branding');

  assert.ok(referencedAnchors.length > 0, 'Expected internal anchor links to verify');
  for (const { file, anchor } of referencedAnchors) {
    assert.ok(
      definedIds.has(anchor),
      `Broken internal anchor "#${anchor}" referenced in ${file} (no matching id="${anchor}")`
    );
  }
});
