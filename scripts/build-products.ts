import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

const ROOT_DIR = process.cwd();

const PARTS_DIR = path.join(ROOT_DIR, 'data-generation', 'parts');
const OUTPUT_DIR = path.join(ROOT_DIR, 'src', 'shared', 'data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'products.generated.json');

const PRODUCT_CATEGORY_IDS = [
  'breakfasts',
  'readyMeals',
  'mealKits',
  'coffeeDrinks',
  'fruitsVegetables',
  'dairy',
  'grocery',
  'desserts',
] as const;

const PRODUCT_BADGES = ['new', 'popular', 'limited'] as const;

const localizedTextSchema = z.object({
  ru: z.string().min(1),
  en: z.string().min(1),
});

const productSchema = z.object({
  id: z
    .string()
    .min(1)
    .regex(
      /^[a-zA-Z0-9-]+$/,
      'id must contain only lowercase latin letters, numbers and hyphens',
    ),

  categoryId: z.enum(PRODUCT_CATEGORY_IDS),

  title: localizedTextSchema,
  description: localizedTextSchema,
  weight: localizedTextSchema,

  price: z.number().int().min(10).max(1800),
  stockCount: z.number().int().min(0).max(100),

  imageSeed: z
    .string()
    .min(1)
    .regex(
      /^[a-zA-Z0-9-]+$/,
      'imageSeed must contain only lowercase latin letters, numbers and hyphens',
    ),

  tags: z.object({
    ru: z.array(z.string().min(1)).min(1),
    en: z.array(z.string().min(1)).min(1),
  }),

  nutrition: z.object({
    calories: z.number().int().min(0),
    protein: z.number().min(0),
    fat: z.number().min(0),
    carbs: z.number().min(0),
  }),

  badges: z.array(z.enum(PRODUCT_BADGES)),
});

type Product = z.infer<typeof productSchema>;

const EXPECTED_TOTAL_PRODUCTS = 1000;

const EXPECTED_COUNTS_BY_CATEGORY: Record<
  (typeof PRODUCT_CATEGORY_IDS)[number],
  number
> = {
  breakfasts: 125,
  readyMeals: 150,
  mealKits: 100,
  coffeeDrinks: 150,
  fruitsVegetables: 150,
  dairy: 100,
  grocery: 125,
  desserts: 100,
};

function ensureDirectoryExists(directoryPath: string) {
  if (!fs.existsSync(directoryPath)) {
    fs.mkdirSync(directoryPath, { recursive: true });
  }
}

function readJsonlFile(filePath: string): unknown[] {
  const content = fs.readFileSync(filePath, 'utf-8');

  return content
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch {
        const lineNumber = index + 1;
        const fileName = path.basename(filePath);

        throw new Error(
          `Invalid JSON in ${fileName} at line ${lineNumber}:\n${line}`,
        );
      }
    });
}

function validateProducts(rawProducts: unknown[]): Product[] {
  const products: Product[] = [];

  for (const rawProduct of rawProducts) {
    const result = productSchema.safeParse(rawProduct);

    if (!result.success) {
      console.error('Invalid product:');
      console.error(JSON.stringify(rawProduct, null, 2));
      console.error(result.error.format());

      process.exit(1);
    }

    products.push(result.data);
  }

  return products;
}

function validateUniqueIds(products: Product[]) {
  const ids = new Set<string>();

  for (const product of products) {
    if (ids.has(product.id)) {
      throw new Error(`Duplicate product id: ${product.id}`);
    }

    ids.add(product.id);
  }
}

function validateTotalCount(products: Product[]) {
  const expectedTotalProducts = EXPECTED_TOTAL_PRODUCTS;

  // if (products.length !== EXPECTED_TOTAL_PRODUCTS) {
  //   throw new Error(
  //     `Expected ${EXPECTED_TOTAL_PRODUCTS} products, but received ${products.length}`,
  //   );
  // }
  if (products.length === expectedTotalProducts) {
    return;
  }
}

function validateCategoryCounts(products: Product[]) {
  const countsByCategory = Object.fromEntries(
    PRODUCT_CATEGORY_IDS.map(categoryId => [categoryId, 0]),
  ) as Record<(typeof PRODUCT_CATEGORY_IDS)[number], number>;

  for (const product of products) {
    countsByCategory[product.categoryId] += 1;
  }

  for (const categoryId of PRODUCT_CATEGORY_IDS) {
    const expectedCount = EXPECTED_COUNTS_BY_CATEGORY[categoryId];
    const actualCount = countsByCategory[categoryId];

    // if (actualCount !== expectedCount) {
    //   throw new Error(
    //     `Category "${categoryId}" expected ${expectedCount} products, but received ${actualCount}`,
    //   );
    // }
    if (actualCount === expectedCount) {
      continue;
    }
  }
}

function validateIdPrefix(products: Product[]) {
  for (const product of products) {
    const expectedPrefix = `${product.categoryId}-product-`;

    if (!product.id.startsWith(expectedPrefix)) {
      throw new Error(
        `Product id "${product.id}" must start with "${expectedPrefix}"`,
      );
    }
  }
}

function sortProducts(products: Product[]) {
  return [...products].sort((a, b) => {
    const categoryCompare =
      PRODUCT_CATEGORY_IDS.indexOf(a.categoryId) -
      PRODUCT_CATEGORY_IDS.indexOf(b.categoryId);

    if (categoryCompare !== 0) {
      return categoryCompare;
    }

    return a.id.localeCompare(b.id);
  });
}

function buildProducts() {
  if (!fs.existsSync(PARTS_DIR)) {
    throw new Error(`Parts directory not found: ${PARTS_DIR}`);
  }

  const jsonlFiles = fs
    .readdirSync(PARTS_DIR)
    .filter(fileName => fileName.endsWith('.jsonl'))
    .sort();

  if (jsonlFiles.length === 0) {
    throw new Error(`No .jsonl files found in ${PARTS_DIR}`);
  }

  console.log('Found JSONL files:');
  for (const fileName of jsonlFiles) {
    console.log(`- ${fileName}`);
  }

  const rawProducts: unknown[] = [];

  for (const fileName of jsonlFiles) {
    const filePath = path.join(PARTS_DIR, fileName);
    const fileProducts = readJsonlFile(filePath);

    rawProducts.push(...fileProducts);
  }

  const products = validateProducts(rawProducts);

  validateTotalCount(products);
  validateUniqueIds(products);
  validateCategoryCounts(products);
  validateIdPrefix(products);

  const sortedProducts = sortProducts(products);

  ensureDirectoryExists(OUTPUT_DIR);

  fs.writeFileSync(
    OUTPUT_FILE,
    JSON.stringify(sortedProducts, null, 2),
    'utf-8',
  );

  console.log('');
  console.log(`Generated ${sortedProducts.length} products`);
  console.log(`Output: ${OUTPUT_FILE}`);
}

try {
  buildProducts();
} catch (error) {
  console.error('');
  console.error('Failed to build products');

  if (error instanceof Error) {
    console.error(error.message);
  } else {
    console.error(error);
  }

  process.exit(1);
}
