# API GraphQL Telecom CRM

API GraphQL en lecture seule pour consulter les données du CRM télécom. Elle utilise Express, GraphQL et Sequelize avec MySQL. Les modèles Sequelize sont définis dans `Models/ModelClasses.js` et le serveur dans `index.js`.

## Prérequis

- Node.js 18 ou plus récent
- MySQL
- Une base `telecom_crm` créée avec les tables correspondant au schéma SQL du projet

Le serveur vérifie la connexion à MySQL et charge les 22 tables en mémoire avant d'ouvrir l'endpoint. Le cache est rafraîchi périodiquement. Il ne crée ni la base ni les tables automatiquement et n'exécute pas `sequelize.sync()`.

## Installation

À la racine du dossier `Graphql` :

```bash
npm install
```

## Configuration et démarrage

Le module Sequelize lit les variables d'environnement `database`, `user`, `password` et `host`. Sous Linux ou macOS :

```bash
export database=telecom_crm
export user=votre_utilisateur_mysql
export password=votre_mot_de_passe_mysql
export host=localhost
npm run dev
```

Le serveur écoute sur [http://localhost:4000/graphql](http://localhost:4000/graphql). Le script `npm run dev` démarre l'application avec Nodemon. Pour la démarrer sans Nodemon, utilisez `node index.js`.

## Requêtes disponibles

Chaque modèle expose une requête de liste et une requête singulière par identifiant :

| Table | Liste | Par identifiant |
| --- | --- | --- |
| Agents | `agents` | `agent(id: ID!)` |
| Statuts clients | `clientStatuses` | `clientStatus(id: ID!)` |
| Offres | `offers` | `offer(id: ID!)` |
| Clients | `clients` | `client(id: ID!)` |
| Options d'offres | `offerOptions` | `offerOption(id: ID!)` |
| Options souscrites | `clientOfferOptions` | `clientOfferOption(id: ID!)` |
| Stock d'équipements | `equipmentStocks` | `equipmentStock(id: ID!)` |
| Équipements clients | `equipments` | `equipment(id: ID!)` |
| Factures | `invoices` | `invoice(id: ID!)` |
| Lignes de facture | `invoiceItems` | `invoiceItem(id: ID!)` |
| Stock de remises | `discountStocks` | `discountStock(id: ID!)` |
| Remises | `discounts` | `discount(id: ID!)` |
| Gestes commerciaux | `commercialGestures` | `commercialGesture(id: ID!)` |
| Avoirs | `creditNotes` | `creditNote(id: ID!)` |
| Options d'activation | `activationStepOptions` | `activationStepOption(id: ID!)` |
| Activations | `activations` | `activation(id: ID!)` |
| Déménagements | `movings` | `moving(id: ID!)` |
| Options d'étape de déménagement | `movingStepOptions` | `movingStepOption(id: ID!)` |
| Progression des étapes de déménagement | `movingStepProgresses` | `movingStepProgress(id: ID!)` |
| Résiliations | `terminations` | `termination(id: ID!)` |
| Options d'étape de résiliation | `terminationStepOptions` | `terminationStepOption(id: ID!)` |
| Messages | `messages` | `message(id: ID!)` |

Les champs d'une table sont sélectionnés explicitement dans la requête. Les associations disponibles peuvent être demandées dans le même bloc GraphQL, par exemple `clientStatus`, `offer`, `invoices`, `equipments` ou `messages` pour un client. Les démarches utilisent des options partagées et des progressions propres à chaque dossier; elles ne correspondent pas à des tables de « steps » génériques.

## Exemple : tous les clients

```graphql
query TousLesClients {
  clients {
    id
    client_number
    first_name
    last_name
    email
    phone
    address
    city
    postal_code
    department
    status_id
    contract_type
    activation_date
    offer_id
    paiement_date
    created_at
    updated_at
    clientStatus {
      id
      status
      explanation
    }
    offer {
      id
      name
      price
      engagement
    }
    invoices {
      id
      invoice_number
      amount
      status
      items {
        id
        description
        quantity
        unit_price
        total_price
      }
    }
  }
}
```

## Exemple : client par identifiant

```graphql
query ClientParId($id: ID!) {
  client(id: $id) {
    id
    client_number
    first_name
    last_name
    email
    clientStatus {
      status
    }
    offer {
      name
      price
    }
  }
}
```

Exemple de requête HTTP avec `curl` :

```bash
curl --request POST \
  --url http://localhost:4000/graphql \
  --header 'Content-Type: application/json' \
  --data '{"query":"query ClientParId($id: ID!) { client(id: $id) { id first_name last_name clientStatus { status } offer { name } } }","variables":{"id":"ID_DU_CLIENT"}}'
```

## Types GraphQL

Les types GraphQL et les champs scalaires sont générés à partir des attributs des modèles Sequelize. Les relations sont résolues depuis le cache chargé en mémoire. Les identifiants sont exposés comme `ID`, les champs décimaux et les grands entiers comme `String` pour préserver leur précision; les dates sont également exposées comme chaînes.

Les requêtes de liste acceptent les arguments facultatifs `limit` et `offset` pour parcourir les résultats par pages. Sans ces arguments, elles retournent tous les enregistrements, comme auparavant. Cette API n'expose pas encore de mutations.
