import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Generate 5,000 people
const people = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  email: faker.internet.email(),
  phone: faker.phone.number(),
}));

// Generate TypeScript file content
const fileContent = `export interface Person {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export const people: Person[] = ${JSON.stringify(people, null, 2)};
`;

// Write to src/data/people.ts
const outputPath = join(__dirname, "..", "src", "data", "people.ts");
writeFileSync(outputPath, fileContent, "utf-8");

console.log(
  `✅ Generated ${people.length} people records to src/data/people.ts`
);
