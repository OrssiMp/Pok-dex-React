/**
 * @typedef {Object} PokemonType
 * @property {number} id - Identifiant unique du pokémon.
 * @property {number} hp - Points de vie du pokémon.
 * @property {number} cp - Points de combat du pokémon.
 * @property {string} name - Nom du pokémon.
 * @property {string[]} types - Types élémentaires du pokémon (ex: "Feu", "Eau").
 * @property {string} picture - URL de l'image du pokémon.
 * @property {Date} created - Date de création / d'ajout du pokémon.
 */


export default class Pokemon {
  /**
   * Identifiant unique du pokémon.
   */
  id: number;

  /**
   * Points de vie du pokémon.
   */
  hp: number;

  /**
   * Points de combat du pokémon.
   */
  cp: number;

  /**
   * Nom du pokémon.
   */
  name: string;

  /**
   * Types élémentaires du pokémon (ex: "Feu", "Eau").
   */
  types: Array<string>;

  /**
   * URL de l'image du pokémon.
   */
  picture: string;

  /**
   * Date de création / d'ajout du pokémon.
   */
  created: Date;

  /**
   * Crée une nouvelle instance de `Pokemon` avec des valeurs par défaut.
   *
   * @param id - Identifiant unique du pokémon.
   * @param hp - Points de vie (par défaut `100`).
   * @param cp - Points de combat (par défaut `10`).
   * @param name - Nom du pokémon (par défaut `"name"`).
   * @param picture - URL de l'image (par défaut `"htpp://..."`).
   * @param types - Liste des types du pokémon (par défaut `["normal"]`).
   * @param created - Date de création (par défaut `new Date()`).
   */
  constructor(
    id: number,
    hp: number = 100,
    cp: number = 10,
    name: string = "name",
    picture: string = "htpp://...",
    types: Array<string> = ["normal"],
    created: Date = new Date()
  ) {
    this.id = id;
    this.hp = hp;
    this.cp = cp;
    this.name = name;
    this.picture = picture;
    this.types = types;
    this.created = created;
  }
}
