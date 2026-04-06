import express from 'express';
import { DT } from '../modules/module1.js';


const router = express.Router();


router.post('/', async (request, response) => {

    try {
        if (!request.body.NomPrénom || !request.body.Matricule_affectataire || !request.body.Entité) {
            return response.status(400).send({ message: "fullfil the required areas" });
        }
        const newperson = {
            NomPrénom: request.body.NomPrénom,
            Matricule_affectataire: request.body.Matricule_affectataire,
            Entité: request.body.Entité,
            NS: request.body.NS,
            Code_ONEE: request.body.Code_ONEE,
            Sous_famille: request.body.Sous_famille,
            Marque: request.body.Marque,
            Modèle: request.body.Modèle,
            Remarque: request.body.Remarque,
            needs: request.body.needs || [],
            isNewEmployee: true
        }

        const data = await DT.create(newperson)
        return response.status(201).send(data);

    } catch (error) {
        /* console.error(error.message); */
        response.status(500).send({ message: error.message });
    }
})

router.get('/', async (request, response) => {
    try {
        const person = await DT.find({})


        return response.status(202).json({
            count: person.length,
            donnée: person
        });
    }
    catch (error) {
        console.log(error.message)
        return response.status(501).send({ message: error.message })
    }
})

router.get('/:id', async (request, response) => {
    try {

        const { id } = request.params;
        const person_V1 = await DT.findById(id);


        return response.status(202).json(person_V1);
    }
    catch (error) {
        console.log(error.message)
        return response.status(501).send({ message: error.message })
    }
})

router.put('/:id', async (request, response) => {
    try {
        if (!request.body.NomPrénom || !request.body.Matricule_affectataire || !request.body.Entité) {
            return response.status(400).send({ message: "fullfil the required areas" });
        }

        const { id } = request.params;
        const result = await DT.findByIdAndUpdate(id, request.body);
        if (!result) {
            return response.status(404).send({ message: "person does not exist" });
        }

        return response.status(200).send({ message: "person exists" });

    }
    catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
})

router.delete('/:id', async (request, response) => {
    try {

        const { id } = request.params;
        const result = await DT.findByIdAndDelete(id);
        if (!result) {
            return response.status(404).send({ message: "person does not exist" });
        }

        return response.status(200).send({ message: "person deleted" });

    }
    catch (error) {
        console.log(error.message);
        response.status(500).send({ message: error.message });
    }
})


export default router;