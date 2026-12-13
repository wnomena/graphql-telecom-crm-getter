const {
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
    } = require('./ModelClasses.js');

    /** @param {unknown} rows @param {typeof import('./ModelClasses.js').Agent} ModelClass @param {string} name */
    function assertModelRows(rows, ModelClass, name) {
        if (!Array.isArray(rows) || !rows.every(row => row instanceof ModelClass)) {
            throw new TypeError(`${name} doit être un tableau d'instances Sequelize valides.`);
        }
    }

    class ClassForAllValue {
        /** @type {InstanceType<typeof Agent>[]} */
        #agents = [];
        /** @type {InstanceType<typeof Client>[]} */
        #clients = [];
        /** @type {InstanceType<typeof Invoice>[]} */
        #invoices = [];
        /** @type {InstanceType<typeof InvoiceItem>[]} */
        #invoiceItems = [];
        /** @type {InstanceType<typeof Activation>[]} */
        #activations = [];
        /** @type {InstanceType<typeof Moving>[]} */
        #movings = [];
        /** @type {InstanceType<typeof MovingStep>[]} */
        #movingSteps = [];
        /** @type {InstanceType<typeof Termination>[]} */
        #terminations = [];
        /** @type {InstanceType<typeof TerminationStep>[]} */
        #terminationSteps = [];
        /** @type {InstanceType<typeof Message>[]} */
        #messages = [];
        /** @type {InstanceType<typeof ClientStatus>[]} */
        #clientStatuses = [];
        /** @type {InstanceType<typeof Offer>[]} */
        #offers = [];
        /** @type {InstanceType<typeof OfferOptionCategory>[]} */
        #offerOptionCategories = [];
        /** @type {InstanceType<typeof OfferOption>[]} */
        #offerOptions = [];
        /** @type {InstanceType<typeof ClientOfferOption>[]} */
        #clientOfferOptions = [];
        /** @type {InstanceType<typeof EquipmentStock>[]} */
        #equipmentStocks = [];
        /** @type {InstanceType<typeof Equipment>[]} */
        #equipments = [];
        /** @type {InstanceType<typeof Discount>[]} */
        #discounts = [];
        /** @type {InstanceType<typeof CommercialGesture>[]} */
        #commercialGestures = [];
        /** @type {InstanceType<typeof CreditNote>[]} */
        #creditNotes = [];

        /** @returns {InstanceType<typeof Agent>[]} */
        get agents() { return this.#agents; }
        /** @param {InstanceType<typeof Agent>[]} value */
        set agents(value) {
            assertModelRows(value, Agent, 'agents');
            this.#agents = value;
        }

        /** @returns {InstanceType<typeof Client>[]} */
        get clients() { return this.#clients; }
        /** @param {InstanceType<typeof Client>[]} value */
        set clients(value) {
            assertModelRows(value, Client, 'clients');
            this.#clients = value;
        }

        /** @returns {InstanceType<typeof Invoice>[]} */
        get invoices() { return this.#invoices; }
        /** @param {InstanceType<typeof Invoice>[]} value */
        set invoices(value) {
            assertModelRows(value, Invoice, 'invoices');
            this.#invoices = value;
        }

        /** @returns {InstanceType<typeof InvoiceItem>[]} */
        get invoiceItems() { return this.#invoiceItems; }
        /** @param {InstanceType<typeof InvoiceItem>[]} value */
        set invoiceItems(value) {
            assertModelRows(value, InvoiceItem, 'invoiceItems');
            this.#invoiceItems = value;
        }

        /** @returns {InstanceType<typeof Activation>[]} */
        get activations() { return this.#activations; }
        /** @param {InstanceType<typeof Activation>[]} value */
        set activations(value) {
            assertModelRows(value, Activation, 'activations');
            this.#activations = value;
        }

        /** @returns {InstanceType<typeof Moving>[]} */
        get movings() { return this.#movings; }
        /** @param {InstanceType<typeof Moving>[]} value */
        set movings(value) {
            assertModelRows(value, Moving, 'movings');
            this.#movings = value;
        }

        /** @returns {InstanceType<typeof MovingStep>[]} */
        get movingSteps() { return this.#movingSteps; }
        /** @param {InstanceType<typeof MovingStep>[]} value */
        set movingSteps(value) {
            assertModelRows(value, MovingStep, 'movingSteps');
            this.#movingSteps = value;
        }

        /** @returns {InstanceType<typeof Termination>[]} */
        get terminations() { return this.#terminations; }
        /** @param {InstanceType<typeof Termination>[]} value */
        set terminations(value) {
            assertModelRows(value, Termination, 'terminations');
            this.#terminations = value;
        }

        /** @returns {InstanceType<typeof TerminationStep>[]} */
        get terminationSteps() { return this.#terminationSteps; }
        /** @param {InstanceType<typeof TerminationStep>[]} value */
        set terminationSteps(value) {
            assertModelRows(value, TerminationStep, 'terminationSteps');
            this.#terminationSteps = value;
        }

        /** @returns {InstanceType<typeof Message>[]} */
        get messages() { return this.#messages; }
        /** @param {InstanceType<typeof Message>[]} value */
        set messages(value) {
            assertModelRows(value, Message, 'messages');
            this.#messages = value;
        }

        /** @returns {InstanceType<typeof ClientStatus>[]} */
        get clientStatuses() { return this.#clientStatuses; }
        /** @param {InstanceType<typeof ClientStatus>[]} value */
        set clientStatuses(value) {
            assertModelRows(value, ClientStatus, 'clientStatuses');
            this.#clientStatuses = value;
        }

        /** @returns {InstanceType<typeof Offer>[]} */
        get offers() { return this.#offers; }
        /** @param {InstanceType<typeof Offer>[]} value */
        set offers(value) {
            assertModelRows(value, Offer, 'offers');
            this.#offers = value;
        }

        /** @returns {InstanceType<typeof OfferOptionCategory>[]} */
        get offerOptionCategories() { return this.#offerOptionCategories; }
        /** @param {InstanceType<typeof OfferOptionCategory>[]} value */
        set offerOptionCategories(value) {
            assertModelRows(value, OfferOptionCategory, 'offerOptionCategories');
            this.#offerOptionCategories = value;
        }

        /** @returns {InstanceType<typeof OfferOption>[]} */
        get offerOptions() { return this.#offerOptions; }
        /** @param {InstanceType<typeof OfferOption>[]} value */
        set offerOptions(value) {
            assertModelRows(value, OfferOption, 'offerOptions');
            this.#offerOptions = value;
        }

        /** @returns {InstanceType<typeof ClientOfferOption>[]} */
        get clientOfferOptions() { return this.#clientOfferOptions; }
        /** @param {InstanceType<typeof ClientOfferOption>[]} value */
        set clientOfferOptions(value) {
            assertModelRows(value, ClientOfferOption, 'clientOfferOptions');
            this.#clientOfferOptions = value;
        }

        /** @returns {InstanceType<typeof EquipmentStock>[]} */
        get equipmentStocks() { return this.#equipmentStocks; }
        /** @param {InstanceType<typeof EquipmentStock>[]} value */
        set equipmentStocks(value) {
            assertModelRows(value, EquipmentStock, 'equipmentStocks');
            this.#equipmentStocks = value;
        }

        /** @returns {InstanceType<typeof Equipment>[]} */
        get equipments() { return this.#equipments; }
        /** @param {InstanceType<typeof Equipment>[]} value */
        set equipments(value) {
            assertModelRows(value, Equipment, 'equipments');
            this.#equipments = value;
        }

        /** @returns {InstanceType<typeof Discount>[]} */
        get discounts() { return this.#discounts; }
        /** @param {InstanceType<typeof Discount>[]} value */
        set discounts(value) {
            assertModelRows(value, Discount, 'discounts');
            this.#discounts = value;
        }

        /** @returns {InstanceType<typeof CommercialGesture>[]} */
        get commercialGestures() { return this.#commercialGestures; }
        /** @param {InstanceType<typeof CommercialGesture>[]} value */
        set commercialGestures(value) {
            assertModelRows(value, CommercialGesture, 'commercialGestures');
            this.#commercialGestures = value;
        }

        /** @returns {InstanceType<typeof CreditNote>[]} */
        get creditNotes() { return this.#creditNotes; }
        /** @param {InstanceType<typeof CreditNote>[]} value */
        set creditNotes(value) {
            assertModelRows(value, CreditNote, 'creditNotes');
            this.#creditNotes = value;
        }
    }

module.exports = ClassForAllValue;