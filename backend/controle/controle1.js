import {DT} from '../modules/module1.js'
import express, { response } from "express";


/* var User = DT */

import csvtojson from 'csvtojson';

/* var csv = csvtojson(); */

/* const importUser = async (req , res) =>{
    try{

        var  userData = []

        csv()

        .fromFile(req.file.path)
        .then(async (response) =>{
            for(var x=0 ; x< response.length ; x++){
                User.push({
                    name:response[x].NomPrénom,
                    matri:response[x].Matricule_affectataire,
                    ENti:response[x].Entité,
                    code: response[x].Code_ONEE,
                    modéle:response[x].Modèle,
                    marque:response[x].Marque,
                    famille:response[x].Sous_famille,
                    famille:response[x].NS,
                    remarque:response[x].Remarque 

                })

               await User.insertMany(userData)

            } 
        });
        res.send({status:400, success : true , msg: 'euclides'})
    } 
    catch(error){
        res.send({status:400, success : false , msg: error.message})
    }
}

export { importUser} */