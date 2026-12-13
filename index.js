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
  OfferOptionCategory,
  OfferOption,
  ClientOfferOption,
  EquipmentStock,
  Equipment,
  Invoice,
  InvoiceItem,
  Discount,
  CommercialGesture,
  CreditNote,
  Activation,
  Moving,
  MovingStep,
  Termination,
  TerminationStep,
  Message
} = models;

const modelValues = new ClassForAllValue();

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
      clients: { model: Client, many: true },
      clientOfferOptions: { model: ClientOfferOption, many: true }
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
    model: OfferOptionCategory,
    collection: 'offerOptionCategories',
    plural: 'offerOptionCategories',
    singular: 'offerOptionCategory',
    relations: { options: { model: OfferOption, many: true } }
  },
  {
    model: OfferOption,
    collection: 'offerOptions',
    plural: 'offerOptions',
    singular: 'offerOption',
    relations: {
      categoryInfo: { model: OfferOptionCategory, many: false, required: true },
      clientOfferOptions: { model: ClientOfferOption, many: true }
    }
  },
  {
    model: ClientOfferOption,
    collection: 'clientOfferOptions',
    plural: 'clientOfferOptions',
    singular: 'clientOfferOption',
    relations: {
      client: { model: Client, many: false, required: true },
      offer: { model: Offer, many: false, required: true },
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
      items: { model: InvoiceItem, many: true },
      creditNotes: { model: CreditNote, many: true }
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
    model: Discount,
    collection: 'discounts',
    plural: 'discounts',
    singular: 'discount',
    relations: {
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
      invoice: { model: Invoice, many: false },
      agent: { model: Agent, many: false, required: true }
    }
  },
  {
    model: Activation,
    collection: 'activations',
    plural: 'activations',
    singular: 'activation',
    relations: { client: { model: Client, many: false, required: true } }
  },
  {
    model: Moving,
    collection: 'movings',
    plural: 'movings',
    singular: 'moving',
    relations: {
      client: { model: Client, many: false, required: true },
      steps: { model: MovingStep, many: true }
    }
  },
  {
    model: MovingStep,
    collection: 'movingSteps',
    plural: 'movingSteps',
    singular: 'movingStep',
    relations: { moving: { model: Moving, many: false, required: true } }
  },
  {
    model: Termination,
    collection: 'terminations',
    plural: 'terminations',
    singular: 'termination',
    relations: {
      client: { model: Client, many: false, required: true },
      steps: { model: TerminationStep, many: true }
    }
  },
  {
    model: TerminationStep,
    collection: 'terminationSteps',
    plural: 'terminationSteps',
    singular: 'terminationStep',
    relations: { termination: { model: Termination, many: false, required: true } }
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
  if (attributeName === 'id' || attributeName.endsWith('_id')) {
    return GraphQLID;
  }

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

for (const definition of modelDefinitions) {
  modelTypes.set(definition.model, new GraphQLObjectType({
    name: definition.model.name,
    fields: () => {
      const fields = {};

      for (const [attributeName, attribute] of Object.entries(definition.model.rawAttributes)) {
        const scalarType = getGraphQLScalar(attributeName, attribute);
        fields[attributeName] = {
          type: attribute.allowNull === false
            ? new GraphQLNonNull(scalarType)
            : scalarType
        };
      }

      for (const [fieldName, relation] of Object.entries(definition.relations)) {
        const relatedType = modelTypes.get(relation.model);
        const association = Object.values(definition.model.associations).find(
          candidate => candidate.target === relation.model && Boolean(candidate.isMultiAssociation) === relation.many
        );

        fields[fieldName] = {
          type: relation.many
            ? new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(relatedType)))
            : relation.required
              ? new GraphQLNonNull(relatedType)
              : relatedType,
          resolve: parent => association.get(parent)
        };
      }

      return fields;
    }
  }));
}

const queryFields = {};

for (const definition of modelDefinitions) {
  const modelType = modelTypes.get(definition.model);

  queryFields[definition.plural] = {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(modelType))),
    resolve: async () => {
      modelValues[definition.collection] = await definition.model.findAll();
      return modelValues[definition.collection];
    }
  };

  queryFields[definition.singular] = {
    type: modelType,
    args: { id: { type: new GraphQLNonNull(GraphQLID) } },
    resolve: (_, { id }) => definition.model.findByPk(id)
  };
}

const schema = new GraphQLSchema({
  query: new GraphQLObjectType({ name: 'Query', fields: queryFields })
});

const app = express();

app.all('/graphql', createHandler({ schema }));

function startServer() {
  return sequelize.authenticate().then(() => new Promise((resolve, reject) => {
    const server = app.listen(4000, () => {
      console.log('Running a GraphQL API server at http://localhost:4000/graphql');
      resolve(server);
    });
    server.once('error', reject);
  }));
}

if (require.main === module) {
  startServer().catch(error => {
    console.error('Unable to connect to the database:', error);
    process.exitCode = 1;
  });
}

module.exports = { app, modelValues, schema, startServer };
