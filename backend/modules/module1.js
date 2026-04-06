import { request } from "express";
import mongoose from "mongoose";

const DTschema = mongoose.Schema(
    {
        NomPrénom: {
            type: String,
            required: true 
        },
        Matricule_affectataire:{
            type: String,
        },
        Entité:{
            type: String,
        },

        NS :{
            type:String
        },

        Code_ONEE:{type:String},

        Sous_famille:{type:String},

        Marque:{type:String},

        Modèle:{type:String},

        Remarque:{type:String},

        needs: {
            type: [String],
            default: []
        },

        isNewEmployee: {
            type: Boolean,
            default: false
        }
    }
);

export const DT=mongoose.model('Cat',DTschema)