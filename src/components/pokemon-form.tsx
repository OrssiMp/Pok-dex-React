import React, { useState, type FunctionComponent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Pokemon from "../models/pokemon";
import getTypeColorClass from "../helpers/getTypeColorClass";

type Props = {
  pokemon: Pokemon;
};

type Field = {
  value: any;
  error?: string;
  isValid?: boolean;
};

type Form = {
  name: Field;
  hp: Field;
  cp: Field;
  types: Field; // Correction de la faute de frappe "Filed"
};
const PokemonForm: FunctionComponent<Props> = ({ pokemon }) => {
  const types: string[] = [
    "Plante",
    "Feu",
    "Eau",
    "Insecte",
    "Normal",
    "Electrik",
    "Poison",
    "Fée",
    "Vol",
    "Combat",
    "Psy",
  ];
  const navigate = useNavigate();

  const [form, setForm] = useState<Form>({
    name: { value: pokemon.name, isValid: true },
    hp: { value: pokemon.hp, isValid: true },
    cp: { value: pokemon.cp, isValid: true },
    types: { value: pokemon.types, isValid: true },
  });

  const hasType = (type: string): boolean => {
    return form.types.value.includes(type);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fieldName: string = e.target.name;
    const fieldValue: string = e.target.value;

    // Mise à jour propre du champ dynamique
    const newField: Field = { value: fieldValue, isValid: true };
    setForm({ ...form, ...{ [fieldName]: newField } });
  };

  const selectType = (
    type: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ): void => {
    const isChecked = e.target.checked;
    let newField: Field;

    if (isChecked) {
      // Ajouter le type
      const newTypes: string[] = form.types.value.concat([type]);
      newField = { value: newTypes, isValid: true };
    } else {
      // Retirer le type
      const newTypes: string[] = form.types.value.filter(
        (t: string) => t !== type,
      );
      newField = { value: newTypes, isValid: true };
    }

    setForm({ ...form, types: newField });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  const isFormValid=validateForm()
  if (isFormValid) {
    
    navigate(`/pokemons/${pokemon.id}`);

  }
  };
  const validateForm = () => {
    const newForm: Form = { ...form };

    // Validator Name: 1 à 25 caractères
    if (!/^[a-zA-Zàéè ]{3,25}$/.test(form.name.value)) {
      const error = "Le nom du pokémon est requis (1-25).";
      newForm.name = { ...newForm.name, error, isValid: false };
    } else {
      newForm.name = { ...newForm.name, error: "", isValid: true };
    }

    // Validator HP: 0 à 99
    if (
      !/^[0-9]{1,2}$/.test(form.hp.value) ||
      form.hp.value < 0 ||
      form.hp.value > 999
    ) {
      const error = "Les points de vie doivent être compris entre 0 et 999.";
      newForm.hp = { ...newForm.hp, error, isValid: false };
    } else {
      newForm.hp = { ...newForm.hp, error: "", isValid: true };
    }

    // Validator CP: 0 à 99
    if (
      !/^[0-9]{1,2}$/.test(form.cp.value) ||
      form.cp.value < 0 ||
      form.cp.value > 99
    ) {
      const error = "Les dégâts doivent être compris entre 0 et 99.";
      newForm.cp = { ...newForm.cp, error, isValid: false };
    } else {
      newForm.cp = { ...newForm.cp, error: "", isValid: true };
    }

    setForm(newForm);
    console.log(form);
    
    return Object.values(newForm).every((field) => field.isValid);
  };
  const isTypeValid:FunctionComponent=(type:string)=>{
  // empecher de deselectionner une case une fois choisit pour éviter zéro case
    if (form.types.value.length === 1 && hasType(type)) {
      return false
    }
    // empecher le choix de plus de trois , et pouvoir séselctionner les autres 
    if (form.types.value.length >=3&& !hasType(type)) {
      return false
    }
    return true
  }
  return (
    <form onSubmit={(e) => handleSubmit(e)}>
      <div className="row">
        <div className="col s12 m8 offset-m2">
          <div className="card hoverable">
            <div className="card-image">
              <img
                src={pokemon.picture}
                alt={pokemon.name}
                style={{ width: "250px", margin: "0 auto" }}
              />
            </div>
            <div className="card-stacked">
              <div className="card-content">
                {/* Nom du Pokemon */}
                <div className="form-group">
                  <label htmlFor="name">Nom</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    className="form-control"
                    value={form.name.value}
                    onChange={(e) => handleInputChange(e)}
                  />
              {form.name.error &&   <div className="card-panel red accent-1">
                   {form.name.error}
                   </div>}
                </div>
                {/* PV du Pokemon */}
                <div className="form-group">
                  <label htmlFor="hp">Point de vie</label>
                  <input
                    id="hp"
                    type="number"
                    name="hp"
                    className="form-control"
                    value={form.hp.value}
                    onChange={(e) => handleInputChange(e)}
                  />
                 {form.hp.error &&
                 <div className="card-panel red accent-1">
                   {form.hp.error}
                   </div>}
                </div>
                {/* Dégâts du Pokemon */}
                <div className="form-group">
                  <label htmlFor="cp">Dégâts</label>
                  <input
                    id="cp"
                    type="number"
                    name="cp"
                    className="form-control"
                    value={form.cp.value}
                    onChange={(e) => handleInputChange(e)}
                  />
                
                  {form.cp.error &&
                    <div className="card-panel red accent-1">
                   
                  {form.cp.error}
                   </div>
                  }
             
                </div>
                {/* Types du Pokemon */}
                <div className="form-group">
                  <label>Types</label>
                  {types.map((type) => (
                    <div key={type} style={{ marginBottom: "10px" }}>
                      <label>
                        <input
                          disabled={!isTypeValid(type)}
                          id={type}
                          type="checkbox"
                          className="filled-in"
                          checked={hasType(type)} // Réactivé pour synchroniser l'UI
                          onChange={(e) => selectType(type, e)}
                        />
                        <span>
                          <p
                            className={`pokemon-type ${getTypeColorClass(type)}`}
                          >
                            {type}
                          </p>
                        </span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card-action center">
                <button type="submit" className="btn">
                  Valider
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PokemonForm;
