## Migration vers `react-router-dom` 7.13 dans ce projet

Ce projet utilisait initialement des patterns proches de React Router v5
(`RouteComponentProps`, `match.params`, etc.). Nous sommes maintenant sur
`react-router-dom` **7.13**. Cette note résume les principaux changements
pour les parties réellement utilisées dans le code.

---

### 1. Récupérer les params d’URL

#### 1.1. Ce que faisait `match` avant

En React Router v5, lorsqu’un composant était rendu via `<Route component={MonComposant} />`,
il recevait automatiquement une prop `match` contenant :

- `match.params` → les paramètres dynamiques de l’URL (ex : `:id`)
- `match.path` / `match.url` → le pattern et l’URL effectivement matchée

Exemple typique :

```tsx
import { RouteComponentProps } from "react-router-dom";

type Params = { id: string };

type Props = RouteComponentProps<Params>;

const PokemonDetail: React.FC<Props> = ({ match }) => {
  const id = match.params.id; // lecture du paramètre d’URL via match
  // ...
};
```

#### 1.2. Ce qui remplace `match` aujourd’hui

En v6 / v7.13, React Router **ne passe plus** de prop `match` aux composants.
On utilise à la place des **hooks** :

- `useParams()` → remplace `match.params`
- `useNavigate()` → remplace `useHistory()/history.push` (navigation programmée)
- `useLocation()` → remplace l’ancienne prop `location`

Exemple moderne équivalent :

```tsx
import { useParams } from "react-router-dom";

type Params = { id: string };

const PokemonDetail: React.FC = () => {
  const { id } = useParams<Params>(); // lit directement le paramètre depuis l’URL
  // ...
};
```

Dans ce projet, le fichier `pokemon-detail.tsx` suit exactement ce pattern.

> ✅ `RouteComponentProps`, `match`, `history` ne sont plus utilisés.
> On passe par les hooks `useParams`, `useNavigate`, `useLocation`, etc.

---

### 2. Composants de route

**Avant (v5)**  

```tsx
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";

<Router>
  <Switch>
    <Route exact path="/" component={PokemonList} />
    <Route path="/pokemon/:id" component={PokemonDetail} />
  </Switch>
</Router>
```

**Maintenant (v6+ / v7.13 recommandé)**

```tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<PokemonList />} />
    <Route path="/pokemon/:id" element={<PokemonDetail />} />
  </Routes>
</BrowserRouter>
```

> ✅ `Switch` est remplacé par `Routes`.  
> ✅ `component` / `render` sont remplacés par `element={<MonComposant />}`.

---

### 3. Navigation et liens

**Avant (v5)** – très proche de maintenant :

```tsx
import { Link } from "react-router-dom";

<Link to={`/pokemon/${pokemon.id}`}>Voir le détail</Link>;
```

**Maintenant (v7.13)** – inchangé pour `Link` :

```tsx
import { Link } from "react-router-dom";

<Link to={`/pokemon/${pokemon.id}`}>Voir le détail</Link>;
```

Pour une navigation programmée (remplace `history.push`) :

```tsx
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();
navigate(`/pokemon/${id}`);
```

---

### 4. Cas concret dans ce projet : `pokemon-detail.tsx`

**Avant** (simplifié) :

```tsx
import { type FunctionComponent, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Pokemon from "../models/pokemon";
import POKEMONS from "../models/mock-pokemon";
import formatDate from "../helpers/format-date";
import formatType from "../helpers/format-type";

type Params = { id: string };

const PokemonsDetail: FunctionComponent<useParams> = ({ match }) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    POKEMONS.forEach((pokemon) => {
      if (match.params.id === pokemon.id.toString()) {
        setPokemon(pokemon);
      }
    });
  }, [match.params.id]);

  // rendu Materialize...
};
```

**Après migration (v7.13, actuel)** :

```tsx
import { type FunctionComponent, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Pokemon from "../models/pokemon";
import POKEMONS from "../models/mock-pokemon";
import formatDate from "../helpers/formatDate";
import getTypeColorClass from "../helpers/getTypeColorClass";

type Params = { id: string };

const PokemonDetail: FunctionComponent = () => {
  const { id } = useParams<Params>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    if (!id) {
      setPokemon(null);
      return;
    }

    const found = POKEMONS.find((p) => p.id === Number(id)) ?? null;
    setPokemon(found);
  }, [id]);

  // rendu avec les classes CSS du Pokédex (pokemon-card, pokemon-types, etc.)
};
```

---

### 5. Résumé rapide

- ❌ Ne plus utiliser : `RouteComponentProps`, `match`, `history`, `Switch`.  
- ✅ Utiliser : `Routes`, `Route element={...}`, `useParams`, `useNavigate`, `Link`.  
- La version actuelle, **`react-router-dom@7.13`**, suit la même API que la v6
  pour ces points, donc toute nouvelle page devrait suivre ces exemples.

