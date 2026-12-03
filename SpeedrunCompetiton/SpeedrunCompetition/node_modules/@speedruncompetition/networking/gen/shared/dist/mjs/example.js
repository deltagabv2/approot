import { WireType } from "@protobuf-ts/runtime";
import { UnknownFieldHandler } from "@protobuf-ts/runtime";
import { reflectionMergePartial } from "@protobuf-ts/runtime";
import { MessageType } from "@protobuf-ts/runtime";
// ========================
// PROPOSITIONS
// ========================
/**
 * @generated from protobuf enum ProposalStatus
 */
export var ProposalStatus;
(function (ProposalStatus) {
    /**
     * @generated from protobuf enum value: PROPOSAL_STATUS_UNSPECIFIED = 0;
     */
    ProposalStatus[ProposalStatus["PROPOSAL_STATUS_UNSPECIFIED"] = 0] = "PROPOSAL_STATUS_UNSPECIFIED";
    /**
     * @generated from protobuf enum value: PROPOSAL_PENDING = 1;
     */
    ProposalStatus[ProposalStatus["PROPOSAL_PENDING"] = 1] = "PROPOSAL_PENDING";
    /**
     * @generated from protobuf enum value: PROPOSAL_APPROVED = 2;
     */
    ProposalStatus[ProposalStatus["PROPOSAL_APPROVED"] = 2] = "PROPOSAL_APPROVED";
    /**
     * @generated from protobuf enum value: PROPOSAL_REJECTED = 3;
     */
    ProposalStatus[ProposalStatus["PROPOSAL_REJECTED"] = 3] = "PROPOSAL_REJECTED";
    /**
     * @generated from protobuf enum value: PROPOSAL_NEEDS_INFO = 4;
     */
    ProposalStatus[ProposalStatus["PROPOSAL_NEEDS_INFO"] = 4] = "PROPOSAL_NEEDS_INFO";
})(ProposalStatus || (ProposalStatus = {}));
// @generated message type with reflection information, may provide speed optimized methods
class Game$Type extends MessageType {
    constructor() {
        super("Game", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "name", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "categories", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => GameCategory },
            { no: 5, name: "approved", kind: "scalar", T: 8 /*ScalarType.BOOL*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.name = "";
        message.description = "";
        message.categories = [];
        message.approved = false;
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string name */ 2:
                    message.name = reader.string();
                    break;
                case /* string description */ 3:
                    message.description = reader.string();
                    break;
                case /* repeated GameCategory categories */ 4:
                    message.categories.push(GameCategory.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                case /* bool approved */ 5:
                    message.approved = reader.bool();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string name = 2; */
        if (message.name !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.name);
        /* string description = 3; */
        if (message.description !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.description);
        /* repeated GameCategory categories = 4; */
        for (let i = 0; i < message.categories.length; i++)
            GameCategory.internalBinaryWrite(message.categories[i], writer.tag(4, WireType.LengthDelimited).fork(), options).join();
        /* bool approved = 5; */
        if (message.approved !== false)
            writer.tag(5, WireType.Varint).bool(message.approved);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message Game
 */
export const Game = new Game$Type();
// @generated message type with reflection information, may provide speed optimized methods
class GameCategory$Type extends MessageType {
    constructor() {
        super("GameCategory", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "gameId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "name", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "approved", kind: "scalar", T: 8 /*ScalarType.BOOL*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.gameId = "";
        message.name = "";
        message.description = "";
        message.approved = false;
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string gameId */ 2:
                    message.gameId = reader.string();
                    break;
                case /* string name */ 3:
                    message.name = reader.string();
                    break;
                case /* string description */ 4:
                    message.description = reader.string();
                    break;
                case /* bool approved */ 5:
                    message.approved = reader.bool();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string gameId = 2; */
        if (message.gameId !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.gameId);
        /* string name = 3; */
        if (message.name !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.name);
        /* string description = 4; */
        if (message.description !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.description);
        /* bool approved = 5; */
        if (message.approved !== false)
            writer.tag(5, WireType.Varint).bool(message.approved);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message GameCategory
 */
export const GameCategory = new GameCategory$Type();
// @generated message type with reflection information, may provide speed optimized methods
class GameListRequest$Type extends MessageType {
    constructor() {
        super("GameListRequest", [
            { no: 1, name: "search", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.search = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string search */ 1:
                    message.search = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string search = 1; */
        if (message.search !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.search);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message GameListRequest
 */
export const GameListRequest = new GameListRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class GameListResponse$Type extends MessageType {
    constructor() {
        super("GameListResponse", [
            { no: 1, name: "games", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => Game }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.games = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* repeated Game games */ 1:
                    message.games.push(Game.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* repeated Game games = 1; */
        for (let i = 0; i < message.games.length; i++)
            Game.internalBinaryWrite(message.games[i], writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message GameListResponse
 */
export const GameListResponse = new GameListResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class CategoryListRequest$Type extends MessageType {
    constructor() {
        super("CategoryListRequest", [
            { no: 1, name: "gameId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "search", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.gameId = "";
        message.search = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string gameId */ 1:
                    message.gameId = reader.string();
                    break;
                case /* string search */ 2:
                    message.search = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string gameId = 1; */
        if (message.gameId !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.gameId);
        /* string search = 2; */
        if (message.search !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.search);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message CategoryListRequest
 */
export const CategoryListRequest = new CategoryListRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class CategoryListResponse$Type extends MessageType {
    constructor() {
        super("CategoryListResponse", [
            { no: 1, name: "categories", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => GameCategory }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.categories = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* repeated GameCategory categories */ 1:
                    message.categories.push(GameCategory.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* repeated GameCategory categories = 1; */
        for (let i = 0; i < message.categories.length; i++)
            GameCategory.internalBinaryWrite(message.categories[i], writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message CategoryListResponse
 */
export const CategoryListResponse = new CategoryListResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class Tournament$Type extends MessageType {
    constructor() {
        super("Tournament", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "title", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "game", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "category", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "startsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 6, name: "entrants", kind: "scalar", T: 13 /*ScalarType.UINT32*/ },
            { no: 7, name: "status", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 8, name: "gameId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 9, name: "categoryId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 10, name: "endsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 11, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 12, name: "rules", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 13, name: "authorizedAdminIds", kind: "scalar", repeat: 2 /*RepeatType.UNPACKED*/, T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.title = "";
        message.game = "";
        message.category = "";
        message.startsAt = "";
        message.entrants = 0;
        message.status = "";
        message.gameId = "";
        message.categoryId = "";
        message.endsAt = "";
        message.description = "";
        message.rules = "";
        message.authorizedAdminIds = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string title */ 2:
                    message.title = reader.string();
                    break;
                case /* string game */ 3:
                    message.game = reader.string();
                    break;
                case /* string category */ 4:
                    message.category = reader.string();
                    break;
                case /* string startsAt */ 5:
                    message.startsAt = reader.string();
                    break;
                case /* uint32 entrants */ 6:
                    message.entrants = reader.uint32();
                    break;
                case /* string status */ 7:
                    message.status = reader.string();
                    break;
                case /* string gameId */ 8:
                    message.gameId = reader.string();
                    break;
                case /* string categoryId */ 9:
                    message.categoryId = reader.string();
                    break;
                case /* string endsAt */ 10:
                    message.endsAt = reader.string();
                    break;
                case /* string description */ 11:
                    message.description = reader.string();
                    break;
                case /* string rules */ 12:
                    message.rules = reader.string();
                    break;
                case /* repeated string authorizedAdminIds */ 13:
                    message.authorizedAdminIds.push(reader.string());
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string title = 2; */
        if (message.title !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.title);
        /* string game = 3; */
        if (message.game !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.game);
        /* string category = 4; */
        if (message.category !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.category);
        /* string startsAt = 5; */
        if (message.startsAt !== "")
            writer.tag(5, WireType.LengthDelimited).string(message.startsAt);
        /* uint32 entrants = 6; */
        if (message.entrants !== 0)
            writer.tag(6, WireType.Varint).uint32(message.entrants);
        /* string status = 7; */
        if (message.status !== "")
            writer.tag(7, WireType.LengthDelimited).string(message.status);
        /* string gameId = 8; */
        if (message.gameId !== "")
            writer.tag(8, WireType.LengthDelimited).string(message.gameId);
        /* string categoryId = 9; */
        if (message.categoryId !== "")
            writer.tag(9, WireType.LengthDelimited).string(message.categoryId);
        /* string endsAt = 10; */
        if (message.endsAt !== "")
            writer.tag(10, WireType.LengthDelimited).string(message.endsAt);
        /* string description = 11; */
        if (message.description !== "")
            writer.tag(11, WireType.LengthDelimited).string(message.description);
        /* string rules = 12; */
        if (message.rules !== "")
            writer.tag(12, WireType.LengthDelimited).string(message.rules);
        /* repeated string authorizedAdminIds = 13; */
        for (let i = 0; i < message.authorizedAdminIds.length; i++)
            writer.tag(13, WireType.LengthDelimited).string(message.authorizedAdminIds[i]);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message Tournament
 */
export const Tournament = new Tournament$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentListRequest$Type extends MessageType {
    constructor() {
        super("TournamentListRequest", []);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentListRequest
 */
export const TournamentListRequest = new TournamentListRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentListResponse$Type extends MessageType {
    constructor() {
        super("TournamentListResponse", [
            { no: 1, name: "tournaments", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => Tournament }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.tournaments = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* repeated Tournament tournaments */ 1:
                    message.tournaments.push(Tournament.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* repeated Tournament tournaments = 1; */
        for (let i = 0; i < message.tournaments.length; i++)
            Tournament.internalBinaryWrite(message.tournaments[i], writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentListResponse
 */
export const TournamentListResponse = new TournamentListResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentCreateRequest$Type extends MessageType {
    constructor() {
        super("TournamentCreateRequest", [
            { no: 1, name: "title", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "game", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "category", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "startsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "gameId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 6, name: "categoryId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 7, name: "endsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 8, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 9, name: "rules", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.title = "";
        message.game = "";
        message.category = "";
        message.startsAt = "";
        message.gameId = "";
        message.categoryId = "";
        message.endsAt = "";
        message.description = "";
        message.rules = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string title */ 1:
                    message.title = reader.string();
                    break;
                case /* string game */ 2:
                    message.game = reader.string();
                    break;
                case /* string category */ 3:
                    message.category = reader.string();
                    break;
                case /* string startsAt */ 4:
                    message.startsAt = reader.string();
                    break;
                case /* string gameId */ 5:
                    message.gameId = reader.string();
                    break;
                case /* string categoryId */ 6:
                    message.categoryId = reader.string();
                    break;
                case /* string endsAt */ 7:
                    message.endsAt = reader.string();
                    break;
                case /* string description */ 8:
                    message.description = reader.string();
                    break;
                case /* string rules */ 9:
                    message.rules = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string title = 1; */
        if (message.title !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.title);
        /* string game = 2; */
        if (message.game !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.game);
        /* string category = 3; */
        if (message.category !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.category);
        /* string startsAt = 4; */
        if (message.startsAt !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.startsAt);
        /* string gameId = 5; */
        if (message.gameId !== "")
            writer.tag(5, WireType.LengthDelimited).string(message.gameId);
        /* string categoryId = 6; */
        if (message.categoryId !== "")
            writer.tag(6, WireType.LengthDelimited).string(message.categoryId);
        /* string endsAt = 7; */
        if (message.endsAt !== "")
            writer.tag(7, WireType.LengthDelimited).string(message.endsAt);
        /* string description = 8; */
        if (message.description !== "")
            writer.tag(8, WireType.LengthDelimited).string(message.description);
        /* string rules = 9; */
        if (message.rules !== "")
            writer.tag(9, WireType.LengthDelimited).string(message.rules);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentCreateRequest
 */
export const TournamentCreateRequest = new TournamentCreateRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentCreateResponse$Type extends MessageType {
    constructor() {
        super("TournamentCreateResponse", [
            { no: 1, name: "tournament", kind: "message", T: () => Tournament }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* Tournament tournament */ 1:
                    message.tournament = Tournament.internalBinaryRead(reader, reader.uint32(), options, message.tournament);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* Tournament tournament = 1; */
        if (message.tournament)
            Tournament.internalBinaryWrite(message.tournament, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentCreateResponse
 */
export const TournamentCreateResponse = new TournamentCreateResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentUpdateRequest$Type extends MessageType {
    constructor() {
        super("TournamentUpdateRequest", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "title", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "game", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "category", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "startsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 6, name: "gameId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 7, name: "categoryId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 8, name: "endsAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 9, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 10, name: "rules", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 11, name: "authorizedAdminIds", kind: "scalar", repeat: 2 /*RepeatType.UNPACKED*/, T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.title = "";
        message.game = "";
        message.category = "";
        message.startsAt = "";
        message.gameId = "";
        message.categoryId = "";
        message.endsAt = "";
        message.description = "";
        message.rules = "";
        message.authorizedAdminIds = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string title */ 2:
                    message.title = reader.string();
                    break;
                case /* string game */ 3:
                    message.game = reader.string();
                    break;
                case /* string category */ 4:
                    message.category = reader.string();
                    break;
                case /* string startsAt */ 5:
                    message.startsAt = reader.string();
                    break;
                case /* string gameId */ 6:
                    message.gameId = reader.string();
                    break;
                case /* string categoryId */ 7:
                    message.categoryId = reader.string();
                    break;
                case /* string endsAt */ 8:
                    message.endsAt = reader.string();
                    break;
                case /* string description */ 9:
                    message.description = reader.string();
                    break;
                case /* string rules */ 10:
                    message.rules = reader.string();
                    break;
                case /* repeated string authorizedAdminIds */ 11:
                    message.authorizedAdminIds.push(reader.string());
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string title = 2; */
        if (message.title !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.title);
        /* string game = 3; */
        if (message.game !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.game);
        /* string category = 4; */
        if (message.category !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.category);
        /* string startsAt = 5; */
        if (message.startsAt !== "")
            writer.tag(5, WireType.LengthDelimited).string(message.startsAt);
        /* string gameId = 6; */
        if (message.gameId !== "")
            writer.tag(6, WireType.LengthDelimited).string(message.gameId);
        /* string categoryId = 7; */
        if (message.categoryId !== "")
            writer.tag(7, WireType.LengthDelimited).string(message.categoryId);
        /* string endsAt = 8; */
        if (message.endsAt !== "")
            writer.tag(8, WireType.LengthDelimited).string(message.endsAt);
        /* string description = 9; */
        if (message.description !== "")
            writer.tag(9, WireType.LengthDelimited).string(message.description);
        /* string rules = 10; */
        if (message.rules !== "")
            writer.tag(10, WireType.LengthDelimited).string(message.rules);
        /* repeated string authorizedAdminIds = 11; */
        for (let i = 0; i < message.authorizedAdminIds.length; i++)
            writer.tag(11, WireType.LengthDelimited).string(message.authorizedAdminIds[i]);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentUpdateRequest
 */
export const TournamentUpdateRequest = new TournamentUpdateRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentUpdateResponse$Type extends MessageType {
    constructor() {
        super("TournamentUpdateResponse", [
            { no: 1, name: "tournament", kind: "message", T: () => Tournament }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* Tournament tournament */ 1:
                    message.tournament = Tournament.internalBinaryRead(reader, reader.uint32(), options, message.tournament);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* Tournament tournament = 1; */
        if (message.tournament)
            Tournament.internalBinaryWrite(message.tournament, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentUpdateResponse
 */
export const TournamentUpdateResponse = new TournamentUpdateResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentDeleteRequest$Type extends MessageType {
    constructor() {
        super("TournamentDeleteRequest", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentDeleteRequest
 */
export const TournamentDeleteRequest = new TournamentDeleteRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentDeleteResponse$Type extends MessageType {
    constructor() {
        super("TournamentDeleteResponse", [
            { no: 1, name: "deleted", kind: "scalar", T: 8 /*ScalarType.BOOL*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.deleted = false;
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* bool deleted */ 1:
                    message.deleted = reader.bool();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* bool deleted = 1; */
        if (message.deleted !== false)
            writer.tag(1, WireType.Varint).bool(message.deleted);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentDeleteResponse
 */
export const TournamentDeleteResponse = new TournamentDeleteResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class TournamentCreatedEvent$Type extends MessageType {
    constructor() {
        super("TournamentCreatedEvent", [
            { no: 1, name: "tournament", kind: "message", T: () => Tournament }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* Tournament tournament */ 1:
                    message.tournament = Tournament.internalBinaryRead(reader, reader.uint32(), options, message.tournament);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* Tournament tournament = 1; */
        if (message.tournament)
            Tournament.internalBinaryWrite(message.tournament, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message TournamentCreatedEvent
 */
export const TournamentCreatedEvent = new TournamentCreatedEvent$Type();
// @generated message type with reflection information, may provide speed optimized methods
class CatalogProposal$Type extends MessageType {
    constructor() {
        super("CatalogProposal", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "gameName", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "categoryName", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "authorId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 6, name: "status", kind: "enum", T: () => ["ProposalStatus", ProposalStatus] },
            { no: 7, name: "moderatorComment", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 8, name: "createdAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.gameName = "";
        message.categoryName = "";
        message.description = "";
        message.authorId = "";
        message.status = 0;
        message.moderatorComment = "";
        message.createdAt = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string gameName */ 2:
                    message.gameName = reader.string();
                    break;
                case /* string categoryName */ 3:
                    message.categoryName = reader.string();
                    break;
                case /* string description */ 4:
                    message.description = reader.string();
                    break;
                case /* string authorId */ 5:
                    message.authorId = reader.string();
                    break;
                case /* ProposalStatus status */ 6:
                    message.status = reader.int32();
                    break;
                case /* string moderatorComment */ 7:
                    message.moderatorComment = reader.string();
                    break;
                case /* string createdAt */ 8:
                    message.createdAt = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string gameName = 2; */
        if (message.gameName !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.gameName);
        /* string categoryName = 3; */
        if (message.categoryName !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.categoryName);
        /* string description = 4; */
        if (message.description !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.description);
        /* string authorId = 5; */
        if (message.authorId !== "")
            writer.tag(5, WireType.LengthDelimited).string(message.authorId);
        /* ProposalStatus status = 6; */
        if (message.status !== 0)
            writer.tag(6, WireType.Varint).int32(message.status);
        /* string moderatorComment = 7; */
        if (message.moderatorComment !== "")
            writer.tag(7, WireType.LengthDelimited).string(message.moderatorComment);
        /* string createdAt = 8; */
        if (message.createdAt !== "")
            writer.tag(8, WireType.LengthDelimited).string(message.createdAt);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message CatalogProposal
 */
export const CatalogProposal = new CatalogProposal$Type();
// @generated message type with reflection information, may provide speed optimized methods
class ProposalCreateRequest$Type extends MessageType {
    constructor() {
        super("ProposalCreateRequest", [
            { no: 1, name: "gameName", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "categoryName", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "description", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.gameName = "";
        message.categoryName = "";
        message.description = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string gameName */ 1:
                    message.gameName = reader.string();
                    break;
                case /* string categoryName */ 2:
                    message.categoryName = reader.string();
                    break;
                case /* string description */ 3:
                    message.description = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string gameName = 1; */
        if (message.gameName !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.gameName);
        /* string categoryName = 2; */
        if (message.categoryName !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.categoryName);
        /* string description = 3; */
        if (message.description !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.description);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message ProposalCreateRequest
 */
export const ProposalCreateRequest = new ProposalCreateRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class ProposalCreateResponse$Type extends MessageType {
    constructor() {
        super("ProposalCreateResponse", [
            { no: 1, name: "proposal", kind: "message", T: () => CatalogProposal }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* CatalogProposal proposal */ 1:
                    message.proposal = CatalogProposal.internalBinaryRead(reader, reader.uint32(), options, message.proposal);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* CatalogProposal proposal = 1; */
        if (message.proposal)
            CatalogProposal.internalBinaryWrite(message.proposal, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message ProposalCreateResponse
 */
export const ProposalCreateResponse = new ProposalCreateResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class ProposalListRequest$Type extends MessageType {
    constructor() {
        super("ProposalListRequest", [
            { no: 1, name: "status", kind: "enum", T: () => ["ProposalStatus", ProposalStatus] }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.status = 0;
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* ProposalStatus status */ 1:
                    message.status = reader.int32();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* ProposalStatus status = 1; */
        if (message.status !== 0)
            writer.tag(1, WireType.Varint).int32(message.status);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message ProposalListRequest
 */
export const ProposalListRequest = new ProposalListRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class ProposalListResponse$Type extends MessageType {
    constructor() {
        super("ProposalListResponse", [
            { no: 1, name: "proposals", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => CatalogProposal }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.proposals = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* repeated CatalogProposal proposals */ 1:
                    message.proposals.push(CatalogProposal.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* repeated CatalogProposal proposals = 1; */
        for (let i = 0; i < message.proposals.length; i++)
            CatalogProposal.internalBinaryWrite(message.proposals[i], writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message ProposalListResponse
 */
export const ProposalListResponse = new ProposalListResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class ProposalCreatedEvent$Type extends MessageType {
    constructor() {
        super("ProposalCreatedEvent", [
            { no: 1, name: "proposal", kind: "message", T: () => CatalogProposal }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* CatalogProposal proposal */ 1:
                    message.proposal = CatalogProposal.internalBinaryRead(reader, reader.uint32(), options, message.proposal);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* CatalogProposal proposal = 1; */
        if (message.proposal)
            CatalogProposal.internalBinaryWrite(message.proposal, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message ProposalCreatedEvent
 */
export const ProposalCreatedEvent = new ProposalCreatedEvent$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunSubmission$Type extends MessageType {
    constructor() {
        super("RunSubmission", [
            { no: 1, name: "id", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "tournamentId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "userId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 4, name: "time", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 5, name: "videoUrl", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 6, name: "status", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 7, name: "submittedAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 8, name: "reviewedAt", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 9, name: "reviewerId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 10, name: "moderatorComment", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.id = "";
        message.tournamentId = "";
        message.userId = "";
        message.time = "";
        message.videoUrl = "";
        message.status = "";
        message.submittedAt = "";
        message.reviewedAt = "";
        message.reviewerId = "";
        message.moderatorComment = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string id */ 1:
                    message.id = reader.string();
                    break;
                case /* string tournamentId */ 2:
                    message.tournamentId = reader.string();
                    break;
                case /* string userId */ 3:
                    message.userId = reader.string();
                    break;
                case /* string time */ 4:
                    message.time = reader.string();
                    break;
                case /* string videoUrl */ 5:
                    message.videoUrl = reader.string();
                    break;
                case /* string status */ 6:
                    message.status = reader.string();
                    break;
                case /* string submittedAt */ 7:
                    message.submittedAt = reader.string();
                    break;
                case /* string reviewedAt */ 8:
                    message.reviewedAt = reader.string();
                    break;
                case /* string reviewerId */ 9:
                    message.reviewerId = reader.string();
                    break;
                case /* string moderatorComment */ 10:
                    message.moderatorComment = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string id = 1; */
        if (message.id !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.id);
        /* string tournamentId = 2; */
        if (message.tournamentId !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.tournamentId);
        /* string userId = 3; */
        if (message.userId !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.userId);
        /* string time = 4; */
        if (message.time !== "")
            writer.tag(4, WireType.LengthDelimited).string(message.time);
        /* string videoUrl = 5; */
        if (message.videoUrl !== "")
            writer.tag(5, WireType.LengthDelimited).string(message.videoUrl);
        /* string status = 6; */
        if (message.status !== "")
            writer.tag(6, WireType.LengthDelimited).string(message.status);
        /* string submittedAt = 7; */
        if (message.submittedAt !== "")
            writer.tag(7, WireType.LengthDelimited).string(message.submittedAt);
        /* string reviewedAt = 8; */
        if (message.reviewedAt !== "")
            writer.tag(8, WireType.LengthDelimited).string(message.reviewedAt);
        /* string reviewerId = 9; */
        if (message.reviewerId !== "")
            writer.tag(9, WireType.LengthDelimited).string(message.reviewerId);
        /* string moderatorComment = 10; */
        if (message.moderatorComment !== "")
            writer.tag(10, WireType.LengthDelimited).string(message.moderatorComment);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunSubmission
 */
export const RunSubmission = new RunSubmission$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunSubmitRequest$Type extends MessageType {
    constructor() {
        super("RunSubmitRequest", [
            { no: 1, name: "tournamentId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "time", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 3, name: "videoUrl", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.tournamentId = "";
        message.time = "";
        message.videoUrl = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string tournamentId */ 1:
                    message.tournamentId = reader.string();
                    break;
                case /* string time */ 2:
                    message.time = reader.string();
                    break;
                case /* string videoUrl */ 3:
                    message.videoUrl = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string tournamentId = 1; */
        if (message.tournamentId !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.tournamentId);
        /* string time = 2; */
        if (message.time !== "")
            writer.tag(2, WireType.LengthDelimited).string(message.time);
        /* string videoUrl = 3; */
        if (message.videoUrl !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.videoUrl);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunSubmitRequest
 */
export const RunSubmitRequest = new RunSubmitRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunSubmitResponse$Type extends MessageType {
    constructor() {
        super("RunSubmitResponse", [
            { no: 1, name: "submission", kind: "message", T: () => RunSubmission }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* RunSubmission submission */ 1:
                    message.submission = RunSubmission.internalBinaryRead(reader, reader.uint32(), options, message.submission);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* RunSubmission submission = 1; */
        if (message.submission)
            RunSubmission.internalBinaryWrite(message.submission, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunSubmitResponse
 */
export const RunSubmitResponse = new RunSubmitResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunListRequest$Type extends MessageType {
    constructor() {
        super("RunListRequest", [
            { no: 1, name: "tournamentId", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.tournamentId = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string tournamentId */ 1:
                    message.tournamentId = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string tournamentId = 1; */
        if (message.tournamentId !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.tournamentId);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunListRequest
 */
export const RunListRequest = new RunListRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunListResponse$Type extends MessageType {
    constructor() {
        super("RunListResponse", [
            { no: 1, name: "submissions", kind: "message", repeat: 2 /*RepeatType.UNPACKED*/, T: () => RunSubmission }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.submissions = [];
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* repeated RunSubmission submissions */ 1:
                    message.submissions.push(RunSubmission.internalBinaryRead(reader, reader.uint32(), options));
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* repeated RunSubmission submissions = 1; */
        for (let i = 0; i < message.submissions.length; i++)
            RunSubmission.internalBinaryWrite(message.submissions[i], writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunListResponse
 */
export const RunListResponse = new RunListResponse$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunReviewRequest$Type extends MessageType {
    constructor() {
        super("RunReviewRequest", [
            { no: 1, name: "submissionId", kind: "scalar", T: 9 /*ScalarType.STRING*/ },
            { no: 2, name: "approved", kind: "scalar", T: 8 /*ScalarType.BOOL*/ },
            { no: 3, name: "moderatorComment", kind: "scalar", T: 9 /*ScalarType.STRING*/ }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        message.submissionId = "";
        message.approved = false;
        message.moderatorComment = "";
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* string submissionId */ 1:
                    message.submissionId = reader.string();
                    break;
                case /* bool approved */ 2:
                    message.approved = reader.bool();
                    break;
                case /* string moderatorComment */ 3:
                    message.moderatorComment = reader.string();
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* string submissionId = 1; */
        if (message.submissionId !== "")
            writer.tag(1, WireType.LengthDelimited).string(message.submissionId);
        /* bool approved = 2; */
        if (message.approved !== false)
            writer.tag(2, WireType.Varint).bool(message.approved);
        /* string moderatorComment = 3; */
        if (message.moderatorComment !== "")
            writer.tag(3, WireType.LengthDelimited).string(message.moderatorComment);
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunReviewRequest
 */
export const RunReviewRequest = new RunReviewRequest$Type();
// @generated message type with reflection information, may provide speed optimized methods
class RunReviewResponse$Type extends MessageType {
    constructor() {
        super("RunReviewResponse", [
            { no: 1, name: "submission", kind: "message", T: () => RunSubmission }
        ]);
    }
    create(value) {
        const message = globalThis.Object.create((this.messagePrototype));
        if (value !== undefined)
            reflectionMergePartial(this, message, value);
        return message;
    }
    internalBinaryRead(reader, length, options, target) {
        let message = target ?? this.create(), end = reader.pos + length;
        while (reader.pos < end) {
            let [fieldNo, wireType] = reader.tag();
            switch (fieldNo) {
                case /* RunSubmission submission */ 1:
                    message.submission = RunSubmission.internalBinaryRead(reader, reader.uint32(), options, message.submission);
                    break;
                default:
                    let u = options.readUnknownField;
                    if (u === "throw")
                        throw new globalThis.Error(`Unknown field ${fieldNo} (wire type ${wireType}) for ${this.typeName}`);
                    let d = reader.skip(wireType);
                    if (u !== false)
                        (u === true ? UnknownFieldHandler.onRead : u)(this.typeName, message, fieldNo, wireType, d);
            }
        }
        return message;
    }
    internalBinaryWrite(message, writer, options) {
        /* RunSubmission submission = 1; */
        if (message.submission)
            RunSubmission.internalBinaryWrite(message.submission, writer.tag(1, WireType.LengthDelimited).fork(), options).join();
        let u = options.writeUnknownFields;
        if (u !== false)
            (u == true ? UnknownFieldHandler.onWrite : u)(this.typeName, message, writer);
        return writer;
    }
}
/**
 * @generated MessageType for protobuf message RunReviewResponse
 */
export const RunReviewResponse = new RunReviewResponse$Type();
//# sourceMappingURL=example.js.map