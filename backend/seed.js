import mongoose from "mongoose";
import csvtojson from "csvtojson";
import { DT } from "./modules/module1.js";
import { mongodb } from "./config.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seedData() {
    try {
        await mongoose.connect(mongodb);
        console.log("Connected to MongoDB for seeding...");

        const existingCount = await DT.countDocuments();
        if (existingCount > 0) {
            console.log(`Database already seeded with ${existingCount} records. Exiting.`);
            process.exit(0);
        }

        const csvPath = path.join(__dirname, "userData.csv");
        const jsonArray = await csvtojson().fromFile(csvPath);

        const usersToInsert = jsonArray.map((row) => ({
            NomPrénom: row.NomPrénom || row["Nom et Prénom d'utilisateur"] || Object.values(row)[1],
            Matricule_affectataire: row.Matricule_affectataire || row["Matricule affectataire"] || Object.values(row)[2],
            Entité: row.Entité || Object.values(row)[3],
            NS: row.NS || Object.values(row)[4],
            Code_ONEE: row["Code ONEE"] || row.Code_ONEE || Object.values(row)[5],
            Sous_famille: row["Sous-famille"] || row.Sous_famille || Object.values(row)[6],
            Marque: row.Marque || Object.values(row)[7],
            Modèle: row.Modèle || Object.values(row)[8],
            Remarque: row.Remarque || Object.values(row)[9],
            needs: [],
            isNewEmployee: false
        }));

        // Filter out rows without the required name
        const validUsers = usersToInsert.filter(u => u.NomPrénom);

        await DT.insertMany(validUsers);
        console.log(`Successfully inserted ${validUsers.length} records.`);
        process.exit(0);
    } catch (error) {
        console.error("Error seeding the database:", error);
        process.exit(1);
    }
}

seedData();
