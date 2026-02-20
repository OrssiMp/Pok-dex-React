// import React, { useState, type FunctionComponent } from 'react';
// import Pokemon from '../models/pokemon';
// import getTypeColorClass from '../helpers/getTypeColorClass';

// // import formatType from '../helpers/format-type';

// type Props = {
//     pokemon: Pokemon
// };
// type Field = {
//     value: any,
//     error?: string,
//     isValid?: boolean
// }

// type Form = {
//     name: Field,
//     hp: Field,
//     cp: Field,
//     types: Filed
// }

// const PokemonForm: FunctionComponent<Props> = ({ pokemon }) => {

//     const types: string[] = [
//         'Plante', 'Feu', 'Eau', 'Insecte', 'Normal', 'Electrik',
//         'Poison', 'Fée', 'Vol', 'Combat', 'Psy'
//     ];
//     const [form, setForm] = useState<Form>(
//         {
//             name: { value: pokemon.name, isValid: true },
//             hp: { value: pokemon.hp, isValid: true },
//             cp: { value: pokemon.cp, isValid: true },
//             types: { value: pokemon.types, isValid: true }
//         }
//     )
//     const hasType = (type: string): boolean => {
//         return form.types.value.includes(type)
//     }
//     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const fieldName: string = e.target.name
//         const fieldValue: string = e.target.value
//         const newField: Field = { [fieldName]: { value: fieldValue } }
//         setForm({ ...form, ...newField })
//         // console.log(
//         //     e.target,
//         //    "ce qui a changé :", newField,
//         //     `form avant newField:${JSON.stringify(form)} après +\n`,"après "+JSON.stringify({...form,...newField})

//         // );

//     }
//     const selectType = (Type: string, e: React.ChangeEvent<HTMLInputElement>): void => {
//         const checked = e.target.checked;
//         let newField: Field;
//         if (checked) {
//             const newTypes: string[] = form.types.value.concat([Type])
//             newField = { value: { newTypes } }

//         } else {
//             const newTypes: string[] = form.types.value.filter((currentType: string) => currentType !== Type)
//             newField = { value: { newTypes } }

//         }

//         setForm({ ...form,...{types: newField }});
//         // console.log(e.currentTarget);

//     }

//     return (
//         <form>
//             <div className="row">
//                 <div className="col s12 m8 offset-m2">
//                     <div className="card hoverable">
//                         <div className="card-image">
//                             <img src={pokemon.picture} alt={pokemon.name} style={{ width: '250px', margin: '0 auto' }} />
//                         </div>
//                         <div className="card-stacked">
//                             <div className="card-content">
//                                 {/* Pokemon name */}
//                                 <div className="form-group">
//                                     <label htmlFor="name">Nom</label>
//                                     <input
//                                         id="name" type="text" name='name'
//                                         className="form-control"
//                                         value={form.name.value}
//                                         onChange={e => handleInputChange(e)}></input>
//                                 </div>
//                                 {/* Pokemon hp */}
//                                 <div className="form-group">
//                                     <label htmlFor="hp">Point de vie</label>
//                                     <input
//                                         id="hp" type="number" name='hp'
//                                         className="form-control"
//                                         value={form.hp.value}
//                                         onChange={e => handleInputChange(e)}></input>
//                                 </div>
//                                 {/* Pokemon cp */}
//                                 <div className="form-group">
//                                     <label htmlFor="cp">Dégâts</label>
//                                     <input
//                                         id="cp"
//                                         type="number"
//                                         className="form-control"
//                                         value={form.cp.value}
//                                         name='cp' onChange={e => handleInputChange(e)}
//                                     ></input>
//                                 </div>
//                                 {/* Pokemon types */}
//                                 <div className="form-group">
//                                     <label>Types</label>
//                                     {types.map(type => (
//                                         <div key={type} style={{ marginBottom: '10px' }}>
//                                             <label>
//                                                 <input
//                                                     id={type} type="checkbox"
//                                                     className="filled-in" value={form.types.value}
//                                                     // checked={hasType(type)}
//                                                     onChange={e => selectType(type, e)}
//                                                 ></input>
//                                                 <span>
//                                                     <p className={`pokemon-type ${getTypeColorClass(type)}`}>{type}</p>
//                                                 </span>
//                                             </label>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                             <div className="card-action center">
//                                 {/* Submit button */}
//                                 <button type="submit" className="btn">Valider</button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </form >
//     );
// };

// export default PokemonForm;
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
    console.log(form);

    navigate(`/pokemons/${pokemon.id}`);
  };
  const validateForm = () => {
    const newForm: Form = { ...form };

    // Validator Name: 1 à 25 caractères
    if (!/^[a-zA-Zàéè ]{1,25}$/.test(form.name.value)) {
      const error = "Le nom du pokémon est requis (1-25).";
      newForm.name = { ...newForm.name, error, isValid: false };
    } else {
      newForm.name = { ...newForm.name, error: "", isValid: true };
    }

    // Validator HP: 0 à 99
    if (
      !/^[0-9]{1,2}$/.test(form.hp.value) ||
      form.hp.value < 0 ||
      form.hp.value > 99
    ) {
      const error = "Les points de vie doivent être compris entre 0 et 99.";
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
    return Object.values(newForm).every((field) => field.isValid);
  };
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
                </div>
                {/* Types du Pokemon */}
                <div className="form-group">
                  <label>Types</label>
                  {types.map((type) => (
                    <div key={type} style={{ marginBottom: "10px" }}>
                      <label>
                        <input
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
