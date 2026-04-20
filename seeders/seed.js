const seedUsers = require("./user");

async function seed() {
    await seedUsers();

    console.log("Seeding completed");
}

seed().catch(error => {
    console.error("Error during seeding:", error);
});
