const {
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
        MovingStepOption,
        MovingStepProgress,
        Termination,
        TerminationLog,
        TerminationStepOption,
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
        /** @type {InstanceType<typeof DiscountStock>[]} */
        #discountStocks = [];
        /** @type {InstanceType<typeof Activation>[]} */
        #activations = [];
        /** @type {InstanceType<typeof ActivationLog>[]} */
        #activationLogs = [];
        /** @type {InstanceType<typeof ActivationStepOption>[]} */
        #activationStepOptions = [];
        /** @type {InstanceType<typeof Moving>[]} */
        #movings = [];
        /** @type {InstanceType<typeof MovingStepOption>[]} */
        #movingStepOptions = [];
        /** @type {InstanceType<typeof MovingStepProgress>[]} */
        #movingStepProgresses = [];
        /** @type {InstanceType<typeof Termination>[]} */
        #terminations = [];
        /** @type {InstanceType<typeof TerminationLog>[]} */
        #terminationLogs = [];
        /** @type {InstanceType<typeof TerminationStepOption>[]} */
        #terminationStepOptions = [];
        /** @type {InstanceType<typeof Message>[]} */
        #messages = [];
        /** @type {InstanceType<typeof ClientStatus>[]} */
        #clientStatuses = [];
        /** @type {InstanceType<typeof Offer>[]} */
        #offers = [];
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

        /** @returns {InstanceType<typeof DiscountStock>[]} */
        get discountStocks() { return this.#discountStocks; }
        /** @param {InstanceType<typeof DiscountStock>[]} value */
        set discountStocks(value) {
            assertModelRows(value, DiscountStock, 'discountStocks');
            this.#discountStocks = value;
        }

        /** @returns {InstanceType<typeof Activation>[]} */
        get activations() { return this.#activations; }
        /** @param {InstanceType<typeof Activation>[]} value */
        set activations(value) {
            assertModelRows(value, Activation, 'activations');
            this.#activations = value;
        }

        /** @returns {InstanceType<typeof ActivationLog>[]} */
        get activationLogs() { return this.#activationLogs; }
        /** @param {InstanceType<typeof ActivationLog>[]} value */
        set activationLogs(value) {
            assertModelRows(value, ActivationLog, 'activationLogs');
            this.#activationLogs = value;
        }

        /** @returns {InstanceType<typeof ActivationStepOption>[]} */
        get activationStepOptions() { return this.#activationStepOptions; }
        /** @param {InstanceType<typeof ActivationStepOption>[]} value */
        set activationStepOptions(value) {
            assertModelRows(value, ActivationStepOption, 'activationStepOptions');
            this.#activationStepOptions = value;
        }

        /** @returns {InstanceType<typeof Moving>[]} */
        get movings() { return this.#movings; }
        /** @param {InstanceType<typeof Moving>[]} value */
        set movings(value) {
            assertModelRows(value, Moving, 'movings');
            this.#movings = value;
        }

        /** @returns {InstanceType<typeof MovingStepOption>[]} */
        get movingStepOptions() { return this.#movingStepOptions; }
        /** @param {InstanceType<typeof MovingStepOption>[]} value */
        set movingStepOptions(value) {
            assertModelRows(value, MovingStepOption, 'movingStepOptions');
            this.#movingStepOptions = value;
        }

        /** @returns {InstanceType<typeof MovingStepProgress>[]} */
        get movingStepProgresses() { return this.#movingStepProgresses; }
        /** @param {InstanceType<typeof MovingStepProgress>[]} value */
        set movingStepProgresses(value) {
            assertModelRows(value, MovingStepProgress, 'movingStepProgresses');
            this.#movingStepProgresses = value;
        }

        /** @returns {InstanceType<typeof Termination>[]} */
        get terminations() { return this.#terminations; }
        /** @param {InstanceType<typeof Termination>[]} value */
        set terminations(value) {
            assertModelRows(value, Termination, 'terminations');
            this.#terminations = value;
        }

        /** @returns {InstanceType<typeof TerminationLog>[]} */
        get terminationLogs() { return this.#terminationLogs; }
        /** @param {InstanceType<typeof TerminationLog>[]} value */
        set terminationLogs(value) {
            assertModelRows(value, TerminationLog, 'terminationLogs');
            this.#terminationLogs = value;
        }

        /** @returns {InstanceType<typeof TerminationStepOption>[]} */
        get terminationStepOptions() { return this.#terminationStepOptions; }
        /** @param {InstanceType<typeof TerminationStepOption>[]} value */
        set terminationStepOptions(value) {
            assertModelRows(value, TerminationStepOption, 'terminationStepOptions');
            this.#terminationStepOptions = value;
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
