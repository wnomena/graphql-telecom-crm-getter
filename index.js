const {
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLNonNull,
  GraphQLObjectType,
  GraphQLSchema,
  GraphQLString
} = require('graphql');

// Adaptateur HTTP GraphQL pour Express, puis chargement du serveur et des modèles Sequelize.
const { createHandler } = require('graphql-http/lib/use/express');
const express = require('express');
const models = require('./Models/ModelClasses.js');
const ClassForAllValue = require('./Models/ClassForAllValue.js');

const {
  sequelize,
  Agent,
  ClientStatus,
  Offer,
  Client,
  OfferOption,
  ClientOfferOption,
  EquipmentStock,
  Equipment,
  Invoice,
  InvoiceItem,
  DiscountStock,
  Discount,
  CommercialGesture,
  CreditNote,
  ActivationStepOption,
  Activation,
  ActivationLog,
  Moving,
  MovingLog,
  MovingStepOption,
  MovingStepProgress,
  Termination,
  TerminationLog,
  TerminationStepOption,
  Message
} = models;

const modelValues = new ClassForAllValue();
let latestActivationLogs = new Map();
let latestMovingLogs = new Map();
let latestTerminationLogs = new Map();

// Décrit chaque modèle exposé par l'API : noms des champs GraphQL et relations Sequelize.
// `many` indique si la relation renvoie une liste ; `required` si elle peut être nulle.
const modelDefinitions = [
  {
    model: Agent,
    collection: 'agents',
    plural: 'agents',
    singular: 'agent',
    relations: {
      discounts: { model: Discount, many: true },
      commercialGestures: { model: CommercialGesture, many: true },
      creditNotes: { model: CreditNote, many: true },
      messages: { model: Message, many: true }
    }
  },
  {
    model: ClientStatus,
    collection: 'clientStatuses',
    plural: 'clientStatuses',
    singular: 'clientStatus',
    relations: { clients: { model: Client, many: true } }
  },
  {
    model: Offer,
    collection: 'offers',
    plural: 'offers',
    singular: 'offer',
    relations: {
      clients: { model: Client, many: true }
    }
  },
  {
    model: Client,
    collection: 'clients',
    plural: 'clients',
    singular: 'client',
    relations: {
      clientStatus: { model: ClientStatus, many: false, required: true },
      offer: { model: Offer, many: false, required: true },
      clientOfferOptions: { model: ClientOfferOption, many: true },
      equipments: { model: Equipment, many: true },
      invoices: { model: Invoice, many: true },
      discounts: { model: Discount, many: true },
      commercialGestures: { model: CommercialGesture, many: true },
      creditNotes: { model: CreditNote, many: true },
      activations: { model: Activation, many: true },
      movings: { model: Moving, many: true },
      terminations: { model: Termination, many: true },
      messages: { model: Message, many: true }
    }
  },
  {
    model: OfferOption,
    collection: 'offerOptions',
    plural: 'offerOptions',
    singular: 'offerOption',
    relations: { clientOfferOptions: { model: ClientOfferOption, many: true } }
  },
  {
    model: ClientOfferOption,
    collection: 'clientOfferOptions',
    plural: 'clientOfferOptions',
    singular: 'clientOfferOption',
    relations: {
      client: { model: Client, many: false, required: true },
      option: { model: OfferOption, many: false, required: true }
    }
  },
  {
    model: EquipmentStock,
    collection: 'equipmentStocks',
    plural: 'equipmentStocks',
    singular: 'equipmentStock',
    relations: { equipments: { model: Equipment, many: true } }
  },
  {
    model: Equipment,
    collection: 'equipments',
    plural: 'equipments',
    singular: 'equipment',
    relations: {
      client: { model: Client, many: false, required: true },
      stock: { model: EquipmentStock, many: false, required: true }
    }
  },
  {
    model: Invoice,
    collection: 'invoices',
    plural: 'invoices',
    singular: 'invoice',
    relations: {
      client: { model: Client, many: false, required: true },
      items: { model: InvoiceItem, many: true }
    }
  },
  {
    model: InvoiceItem,
    collection: 'invoiceItems',
    plural: 'invoiceItems',
    singular: 'invoiceItem',
    relations: { invoice: { model: Invoice, many: false, required: true } }
  },
  {
    model: DiscountStock,
    collection: 'discountStocks',
    plural: 'discountStocks',
    singular: 'discountStock',
    relations: { discounts: { model: Discount, many: true } }
  },
  {
    model: Discount,
    collection: 'discounts',
    plural: 'discounts',
    singular: 'discount',
    relations: {
      discountStock: { model: DiscountStock, many: false, required: true },
      client: { model: Client, many: false, required: true },
      agent: { model: Agent, many: false, required: true }
    }
  },
  {
    model: CommercialGesture,
    collection: 'commercialGestures',
    plural: 'commercialGestures',
    singular: 'commercialGesture',
    relations: {
      client: { model: Client, many: false, required: true },
      agent: { model: Agent, many: false, required: true }
    }
  },
  {
    model: CreditNote,
    collection: 'creditNotes',
    plural: 'creditNotes',
    singular: 'creditNote',
    relations: {
      client: { model: Client, many: false, required: true },
      agent: { model: Agent, many: false, required: true }
    }
  },
  {
    model: ActivationStepOption,
    collection: 'activationStepOptions',
    plural: 'activationStepOptions',
    singular: 'activationStepOption',
    relations: { activations: { model: Activation, many: true } }
  },
  {
    model: Activation,
    collection: 'activations',
    plural: 'activations',
    singular: 'activation',
    relations: {
      client: { model: Client, many: false, required: true },
      activationStepOption: { model: ActivationStepOption, many: false },
      activationLogs: { model: ActivationLog, many: true }
    }
  },
  {
    model: ActivationLog,
    collection: 'activationLogs',
    plural: 'activationLogs',
    singular: 'activationLog',
    relations: { activation: { model: Activation, many: false, required: true } }
  },
  {
    model: Moving,
    collection: 'movings',
    plural: 'movings',
    singular: 'moving',
    relations: {
      client: { model: Client, many: false, required: true },
      currentStepOption: { model: MovingStepOption, many: false },
      steps: { model: MovingStepProgress, many: true },
      logs: { model: MovingLog, many: true }
    }
  },
  {
    model: MovingLog,
    collection: 'movingLogs',
    plural: 'movingLogs',
    singular: 'movingLog',
    relations: { moving: { model: Moving, many: false, required: true } }
  },
  {
    model: MovingStepOption,
    collection: 'movingStepOptions',
    plural: 'movingStepOptions',
    singular: 'movingStepOption',
    relations: {
      movings: { model: Moving, many: true },
      progresses: { model: MovingStepProgress, many: true }
    }
  },
  {
    model: MovingStepProgress,
    collection: 'movingStepProgresses',
    plural: 'movingStepProgresses',
    singular: 'movingStepProgress',
    relations: {
      moving: { model: Moving, many: false, required: true },
      stepOption: { model: MovingStepOption, many: false, required: true },
      updatedBy: { model: Agent, many: false }
    }
  },
  {
    model: Termination,
    collection: 'terminations',
    plural: 'terminations',
    singular: 'termination',
    relations: {
      client: { model: Client, many: false, required: true },
      stepOption: { model: TerminationStepOption, many: false },
      logs: { model: TerminationLog, many: true }
    }
  },
  {
    model: TerminationLog,
    collection: 'terminationLogs',
    plural: 'terminationLogs',
    singular: 'terminationLog',
    relations: { termination: { model: Termination, many: false, required: true } }
  },
  {
    model: TerminationStepOption,
    collection: 'terminationStepOptions',
    plural: 'terminationStepOptions',
    singular: 'terminationStepOption',
    relations: { terminations: { model: Termination, many: true } }
  },
  {
    model: Message,
    collection: 'messages',
    plural: 'messages',
    singular: 'message',
    relations: {
      client: { model: Client, many: false, required: true },
      agent: { model: Agent, many: false, required: true }
    }
  }
];

function getGraphQLScalar(attributeName, attribute) {
  // GraphQLID est utilisé pour les clés primaires et étrangères.
  if (attributeName === 'id' || attributeName.endsWith('_id')) {
    return GraphQLID;
  }

  // Convertit les types Sequelize vers les types scalaires GraphQL correspondants.
  switch (attribute.type.key) {
    case 'INTEGER':
      return GraphQLInt;
    case 'FLOAT':
      return GraphQLFloat;
    case 'BOOLEAN':
      return GraphQLBoolean;
    case 'BIGINT':
    case 'DECIMAL':
    default:
      return GraphQLString;
  }
}

const modelTypes = new Map();

// Crée un type GraphQL par modèle. Les champs sont construits à la demande
// afin que les types puissent référencer d'autres types, y compris en boucle.
for (const definition of modelDefinitions) {
  modelTypes.set(definition.model, new GraphQLObjectType({
    name: definition.model.name,
    fields: () => {
      const fields = {};

      // Ajoute les colonnes du modèle comme champs scalaires GraphQL.
      for (const [attributeName, attribute] of Object.entries(definition.model.rawAttributes)) {
        const scalarType = getGraphQLScalar(attributeName, attribute);
        fields[attributeName] = {
          type: attribute.allowNull === false
            ? new GraphQLNonNull(scalarType)
            : scalarType
        };
      }

      // Les relations sont résolues depuis le cache mémoire, sans requête SQL.
      for (const [fieldName, relation] of Object.entries(definition.relations)) {
        const relatedType = modelTypes.get(relation.model);
        const association = Object.values(definition.model.associations).find(
          candidate => candidate.target === relation.model && Boolean(candidate.isMultiAssociation) === relation.many
        );

        if (!association) {
          throw new Error(`Association Sequelize introuvable : ${definition.model.name}.${fieldName}`);
        }

        fields[fieldName] = {
          type: relation.many
            ? new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(relatedType)))
            : relation.required
              ? new GraphQLNonNull(relatedType)
              : relatedType,
          resolve: parent => {
            const relatedDefinition = modelDefinitions.find(item => item.model === relation.model);
            const relatedRows = modelValues[relatedDefinition.collection];

            if (association.associationType === 'BelongsTo') {
              const foreignKeyValue = parent.get(association.foreignKey);
              return relatedRows.find(row =>
                String(row.get(association.targetKey)) === String(foreignKeyValue)
              ) || null;
            }

            if (association.associationType === 'HasMany' || association.associationType === 'HasOne') {
              const sourceKeyValue = parent.get(association.sourceKey);
              const matches = relatedRows.filter(row =>
                String(row.get(association.foreignKey)) === String(sourceKeyValue)
              );
              return association.associationType === 'HasOne' ? matches[0] || null : matches;
            }

            throw new Error(`Type d'association non géré : ${association.associationType}`);
          }
        };
      }

      if (definition.model === Activation) {
        fields.latestActivationLog = {
          type: modelTypes.get(ActivationLog),
          resolve: parent => latestActivationLogs.get(String(parent.get('id'))) || null
        };
      }
      if (definition.model === Moving) {
        fields.latestMovingLog = {
          type: modelTypes.get(MovingLog),
          resolve: parent => latestMovingLogs.get(String(parent.get('id'))) || null
        };
      }
      if (definition.model === Termination) {
        fields.latestTerminationLog = {
          type: modelTypes.get(TerminationLog),
          resolve: parent => latestTerminationLogs.get(String(parent.get('id'))) || null
        };
      }

      return fields;
    }
  }));
}

const queryFields = {};

// Pour chaque modèle, expose une requête de liste (pluriel) et une requête
// pour un seul enregistrement (singulier), toutes deux servies depuis le cache.
for (const definition of modelDefinitions) {
  const modelType = modelTypes.get(definition.model);

  queryFields[definition.plural] = {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(modelType))),
    args: {
      limit: { type: GraphQLInt },
      offset: { type: GraphQLInt },
      ...([Activation, Moving, Termination].includes(definition.model) ? { status: { type: GraphQLString } } : {})
    },
    resolve: (_, { limit, offset, status }) => {
      let rows = modelValues[definition.collection];
      if ([Activation, Moving, Termination].includes(definition.model) && status !== undefined) {
        rows = rows.filter(row => row.get('status') === status);
      }
      const start = Math.max(0, offset ?? 0);
      return limit === undefined
        ? rows.slice(start)
        : rows.slice(start, start + Math.max(0, limit));
    }
  };

  queryFields[definition.singular] = {
    type: modelType,
    args: { id: { type: new GraphQLNonNull(GraphQLID) } },
    // `id` est obligatoire pour cette requête individuelle.
    resolve: (_, { id }) => modelValues[definition.collection].find(
      row => String(row.get(definition.model.primaryKeyAttribute)) === String(id)
    ) || null
  };
}

const schema = new GraphQLSchema({
  // La racine Query contient les champs de recherche déclarés ci-dessus.
  query: new GraphQLObjectType({ name: 'Query', fields: queryFields })
});

// Configure Express et rend le point d'entrée GraphQL disponible sur /graphql.
const app = express();

app.all('/graphql', createHandler({ schema }));

const CACHE_REFRESH_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
let cacheRefreshTimer;

// Charge les tables en parallèle, puis remplace le cache uniquement si toutes
// les lectures ont réussi : une erreur conserve ainsi les données précédentes.
async function refreshCache() {
  const rowsByCollection = await Promise.all(modelDefinitions.map(
    definition => definition.model.findAll()
  ));

  modelDefinitions.forEach((definition, index) => {
    modelValues[definition.collection] = rowsByCollection[index];
  });

  const activationLogDefinition = modelDefinitions.find(definition => definition.model === ActivationLog);
  latestActivationLogs = buildLatestLogs(modelValues[activationLogDefinition.collection], 'activation_id');
  const movingLogDefinition = modelDefinitions.find(definition => definition.model === MovingLog);
  latestMovingLogs = buildLatestLogs(modelValues[movingLogDefinition.collection], 'moving_id');
  const terminationLogDefinition = modelDefinitions.find(definition => definition.model === TerminationLog);
  latestTerminationLogs = buildLatestLogs(modelValues[terminationLogDefinition.collection], 'termination_id');
}

function buildLatestLogs(logs, foreignKey) {
  const latestLogs = new Map();
  for (const log of logs) {
    const parentId = String(log.get(foreignKey));
    const current = latestLogs.get(parentId);
    const logDate = new Date(log.get('created_at')).getTime();
    const currentDate = current ? new Date(current.get('created_at')).getTime() : -Infinity;
    if (!current || logDate > currentDate || (logDate === currentDate && Number(log.get('id')) > Number(current.get('id')))) {
      latestLogs.set(parentId, log);
    }
  }
  return latestLogs;
}

// Programme le rafraîchissement suivant après la fin du précédent pour éviter
// que deux chargements complets de la base ne se chevauchent.
function scheduleCacheRefresh() {
  cacheRefreshTimer = setTimeout(async () => {
    try {
      await refreshCache();
    } catch (error) {
      console.error('Impossible de rafraîchir le cache GraphQL :', error);
    } finally {
      scheduleCacheRefresh();
    }
  }, CACHE_REFRESH_INTERVAL_MS);
  cacheRefreshTimer.unref?.();
}

function startServer() {
  // Vérifie la base, remplit le cache avant d'accepter des requêtes,
  // puis démarre le rafraîchissement périodique et le serveur HTTP.
  return sequelize.authenticate().then(refreshCache).then(() => new Promise((resolve, reject) => {
    scheduleCacheRefresh();
    const server = app.listen(4000, () => {
      console.log('Running a GraphQL API server at http://localhost:4000/graphql');
      resolve(server);
    });
    server.once('error', reject);
  }));
}

if (require.main === module) {
  // Démarre le serveur uniquement si ce fichier est lancé directement.
  startServer().catch(error => {
    console.error('Unable to connect to the database:', error);
    process.exitCode = 1;
  });
}

// Exporte l'application et les éléments utiles pour les autres modules.
module.exports = { app, modelValues, refreshCache, schema, startServer };
