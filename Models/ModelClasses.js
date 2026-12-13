const { Model, DataTypes, Sequelize } = require('sequelize');
const getenv = require('getenv');

const sequelize = new Sequelize(
    getenv('database'),
    getenv('user'),
    getenv('password'),
    {
        host: getenv('host'),
        dialect: 'mysql',
        dialectOptions: {
            allowPublicKeyRetrieval: true
        }
    }
);

const commonOptions = {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    underscored: true
};

    class Agent extends Model {}
    Agent.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        name: { type: DataTypes.STRING(150), allowNull: false },
        email: { type: DataTypes.STRING(190), allowNull: false, unique: true },
        phone: { type: DataTypes.STRING(40), allowNull: false },
        role: { type: DataTypes.STRING(100), allowNull: false },
        avatar: { type: DataTypes.STRING(500), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'agents' });

    class ClientStatus extends Model {}
    ClientStatus.init({
        id: { type: DataTypes.INTEGER, primaryKey: true },
        status: {
            type: DataTypes.ENUM('actif', 'inactif', 'suspendu', 'en cours'),
            allowNull: false,
            unique: true
        },
        explanation: { type: DataTypes.STRING(255), allowNull: false, defaultValue: '' }
    }, { sequelize, ...commonOptions, tableName: 'client_statuses' });

    class Offer extends Model {}
    Offer.init({
        id: { type: DataTypes.INTEGER, primaryKey: true },
        name: { type: DataTypes.STRING(150), allowNull: false, unique: true },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        engagement: { type: DataTypes.STRING(100), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'offers' });

    class Client extends Model {}
    Client.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_number: { type: DataTypes.STRING(50), allowNull: false, unique: true },
        first_name: { type: DataTypes.STRING(100), allowNull: false },
        last_name: { type: DataTypes.STRING(100), allowNull: false },
        email: { type: DataTypes.STRING(190), allowNull: false },
        phone: { type: DataTypes.STRING(40), allowNull: false },
        address: { type: DataTypes.STRING(255), allowNull: false },
        city: { type: DataTypes.STRING(120), allowNull: false },
        postal_code: { type: DataTypes.STRING(20), allowNull: false },
        department: { type: DataTypes.STRING(20), allowNull: false },
        status_id: { type: DataTypes.INTEGER, allowNull: false },
        status_since: { type: DataTypes.DATEONLY, allowNull: true },
        contract_type: { type: DataTypes.STRING(100), allowNull: false },
        activation_date: { type: DataTypes.DATEONLY, allowNull: false },
        offer_id: { type: DataTypes.INTEGER, allowNull: false },
        paiement_date: { type: DataTypes.DATEONLY, allowNull: true }
    }, { sequelize, ...commonOptions, tableName: 'clients' });

    class OfferOptionCategory extends Model {}
    OfferOptionCategory.init({
        id: {
            type: DataTypes.ENUM('serie', 'divertissement', 'securite', 'fonctionnalite-base'),
            primaryKey: true
        },
        label: { type: DataTypes.STRING(120), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'offer_option_categories' });

    class OfferOption extends Model {}
    OfferOption.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        name: { type: DataTypes.STRING(150), allowNull: false },
        category: {
            type: DataTypes.ENUM('serie', 'divertissement', 'securite', 'fonctionnalite-base'),
            allowNull: false
        },
        price: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'offer_options' });

    class ClientOfferOption extends Model {}
    ClientOfferOption.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        offer_id: { type: DataTypes.INTEGER, allowNull: false },
        option_id: { type: DataTypes.STRING(64), allowNull: false },
        monthly_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'client_offer_options' });

    class EquipmentStock extends Model {}
    EquipmentStock.init({
        id: { type: DataTypes.INTEGER, primaryKey: true },
        name: { type: DataTypes.STRING(150), allowNull: false }
    }, {
        sequelize,
        ...commonOptions,
        createdAt: 'created',
        tableName: 'equipment_stock'
    });

    class Equipment extends Model {}
    Equipment.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        equipment_stock_id: { type: DataTypes.INTEGER, allowNull: false },
        serial_number: { type: DataTypes.BIGINT, allowNull: false, unique: true }
    }, { sequelize, ...commonOptions, tableName: 'equipments' });

    class Invoice extends Model {}
    Invoice.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        invoice_number: { type: DataTypes.STRING(60), allowNull: false, unique: true },
        amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        date: { type: DataTypes.DATEONLY, allowNull: false },
        due_date: { type: DataTypes.DATEONLY, allowNull: false },
        status: {
            type: DataTypes.ENUM('payée', 'en attente', 'en retard'),
            allowNull: false,
            defaultValue: 'en attente'
        },
        subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        tax_rate: { type: DataTypes.DECIMAL(5, 2), allowNull: false, defaultValue: 20.00 },
        tax_amount: { type: DataTypes.DECIMAL(10, 4), allowNull: false },
        discount: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
        notes: { type: DataTypes.TEXT, allowNull: true },
        payment_method: { type: DataTypes.STRING(100), allowNull: true },
        payment_date: { type: DataTypes.DATEONLY, allowNull: true }
    }, { sequelize, ...commonOptions, tableName: 'invoices' });

    class InvoiceItem extends Model {}
    InvoiceItem.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        invoice_id: { type: DataTypes.STRING(64), allowNull: false },
        description: { type: DataTypes.STRING(255), allowNull: false },
        quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
        unit_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        total_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'invoice_items' });

    class Discount extends Model {}
    Discount.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        discount_id: { type: DataTypes.STRING(64), allowNull: false },
        label: { type: DataTypes.STRING(200), allowNull: false },
        amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        validity: { type: DataTypes.INTEGER, allowNull: false },
        reason: { type: DataTypes.TEXT, allowNull: true },
        date_ajout: { type: DataTypes.DATEONLY, allowNull: false },
        agent_id: { type: DataTypes.STRING(64), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'discounts' });

    class CommercialGesture extends Model {}
    CommercialGesture.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        gesture_type: {
            type: DataTypes.ENUM(
                'reduction', 'avoir', 'mois-offert', 'remise-ponctuelle',
                'equipement-gratuit', 'upgrade', 'frais-annules', 'autre'
            ),
            allowNull: false
        },
        amount: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
        reason: { type: DataTypes.STRING(255), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        date_ajout: { type: DataTypes.DATEONLY, allowNull: false },
        agent_id: { type: DataTypes.STRING(64), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'commercial_gestures' });

    class CreditNote extends Model {}
    CreditNote.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        invoice_id: { type: DataTypes.STRING(64), allowNull: true },
        amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
        reason: { type: DataTypes.STRING(255), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        date_ajout: { type: DataTypes.DATEONLY, allowNull: false },
        agent_id: { type: DataTypes.STRING(64), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'credit_notes' });

    class Activation extends Model {}
    Activation.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        service_type: { type: DataTypes.STRING(100), allowNull: false },
        request_date: { type: DataTypes.DATEONLY, allowNull: false },
        scheduled_date: { type: DataTypes.DATEONLY, allowNull: false },
        status: {
            type: DataTypes.ENUM('planifiée', 'en cours', 'terminée', 'annulée'),
            allowNull: false,
            defaultValue: 'planifiée'
        },
        technician: { type: DataTypes.STRING(150), allowNull: true }
    }, { sequelize, ...commonOptions, tableName: 'activations' });

    class Moving extends Model {}
    Moving.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        request_date: { type: DataTypes.DATEONLY, allowNull: false },
        moving_date: { type: DataTypes.DATEONLY, allowNull: false },
        old_address: { type: DataTypes.STRING(255), allowNull: false },
        old_city: { type: DataTypes.STRING(120), allowNull: false },
        old_postal_code: { type: DataTypes.STRING(20), allowNull: false },
        new_address: { type: DataTypes.STRING(255), allowNull: false },
        new_city: { type: DataTypes.STRING(120), allowNull: false },
        new_postal_code: { type: DataTypes.STRING(20), allowNull: false },
        status: {
            type: DataTypes.ENUM('planifié', 'en cours', 'terminé', 'annulé'),
            allowNull: false,
            defaultValue: 'planifié'
        },
        notes: { type: DataTypes.TEXT, allowNull: true }
    }, { sequelize, ...commonOptions, tableName: 'movings' });

    class MovingStep extends Model {}
    MovingStep.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        moving_id: { type: DataTypes.STRING(64), allowNull: false },
        step_order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
        label: { type: DataTypes.STRING(150), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: false },
        status: {
            type: DataTypes.ENUM('done', 'in_progress', 'pending', 'failed'),
            allowNull: false,
            defaultValue: 'pending'
        }
    }, { sequelize, ...commonOptions, tableName: 'moving_steps' });

    class Termination extends Model {}
    Termination.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        request_date: { type: DataTypes.DATEONLY, allowNull: false },
        termination_date: { type: DataTypes.DATEONLY, allowNull: false },
        reason: { type: DataTypes.STRING(255), allowNull: false },
        return_equipment: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
        status: {
            type: DataTypes.ENUM('en cours', 'terminée', 'annulée'),
            allowNull: false,
            defaultValue: 'en cours'
        },
        comments: { type: DataTypes.TEXT, allowNull: true }
    }, { sequelize, ...commonOptions, tableName: 'terminations' });

    class TerminationStep extends Model {}
    TerminationStep.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        termination_id: { type: DataTypes.STRING(64), allowNull: false },
        step_order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
        label: { type: DataTypes.STRING(150), allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: false },
        status: {
            type: DataTypes.ENUM('done', 'in_progress', 'pending', 'failed'),
            allowNull: false,
            defaultValue: 'pending'
        }
    }, { sequelize, ...commonOptions, tableName: 'termination_steps' });

    class Message extends Model {}
    Message.init({
        id: { type: DataTypes.STRING(64), primaryKey: true },
        client_id: { type: DataTypes.STRING(64), allowNull: false },
        agent_id: { type: DataTypes.STRING(64), allowNull: false },
        content: { type: DataTypes.TEXT, allowNull: false },
        timestamp: { type: DataTypes.DATE, allowNull: false },
        sender: { type: DataTypes.ENUM('agent', 'client'), allowNull: false }
    }, { sequelize, ...commonOptions, tableName: 'messages' });

    ClientStatus.hasMany(Client, { foreignKey: 'status_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.belongsTo(ClientStatus, { foreignKey: 'status_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Offer.hasMany(Client, { foreignKey: 'offer_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.belongsTo(Offer, { foreignKey: 'offer_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    OfferOptionCategory.hasMany(OfferOption, { foreignKey: 'category', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    OfferOption.belongsTo(OfferOptionCategory, { foreignKey: 'category', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(ClientOfferOption, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    ClientOfferOption.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Offer.hasMany(ClientOfferOption, { foreignKey: 'offer_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    ClientOfferOption.belongsTo(Offer, { foreignKey: 'offer_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    OfferOption.hasMany(ClientOfferOption, { foreignKey: 'option_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    ClientOfferOption.belongsTo(OfferOption, { foreignKey: 'option_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(Equipment, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Equipment.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    EquipmentStock.hasMany(Equipment, { foreignKey: 'equipment_stock_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Equipment.belongsTo(EquipmentStock, { foreignKey: 'equipment_stock_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(Invoice, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Invoice.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Invoice.hasMany(InvoiceItem, { foreignKey: 'invoice_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    InvoiceItem.belongsTo(Invoice, { foreignKey: 'invoice_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Client.hasMany(Discount, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Discount.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Agent.hasMany(Discount, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Discount.belongsTo(Agent, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(CommercialGesture, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    CommercialGesture.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Agent.hasMany(CommercialGesture, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    CommercialGesture.belongsTo(Agent, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(CreditNote, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    CreditNote.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Invoice.hasMany(CreditNote, { foreignKey: 'invoice_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
    CreditNote.belongsTo(Invoice, { foreignKey: 'invoice_id', onDelete: 'SET NULL', onUpdate: 'CASCADE' });
    Agent.hasMany(CreditNote, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    CreditNote.belongsTo(Agent, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Client.hasMany(Activation, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Activation.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Client.hasMany(Moving, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Moving.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Moving.hasMany(MovingStep, { foreignKey: 'moving_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    MovingStep.belongsTo(Moving, { foreignKey: 'moving_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Client.hasMany(Termination, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Termination.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Termination.hasMany(TerminationStep, { foreignKey: 'termination_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    TerminationStep.belongsTo(Termination, { foreignKey: 'termination_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Client.hasMany(Message, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Message.belongsTo(Client, { foreignKey: 'client_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
    Agent.hasMany(Message, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });
    Message.belongsTo(Agent, { foreignKey: 'agent_id', onDelete: 'RESTRICT', onUpdate: 'CASCADE' });

module.exports = {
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
    };
