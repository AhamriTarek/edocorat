// Port de src/app/models/GoogleAuthUser.ts : définitions de types (JSDoc), sans code exécutable.

/**
 * @typedef {Object} ExtraQueryParams
 * @property {string} authuser
 */

/**
 * @typedef {Object} SessionState
 * @property {ExtraQueryParams} extraQueryParams
 */

/**
 * @typedef {Object} Response
 * @property {string} token_type
 * @property {string} access_token
 * @property {string} scope
 * @property {string} login_hint
 * @property {number} expires_in
 * @property {string} id_token
 * @property {SessionState} session_state
 * @property {number} first_issued_at
 * @property {number} expires_at
 * @property {string} idpId
 */

/**
 * @typedef {Object} AuthUser
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} photoUrl
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} authToken
 * @property {string} idToken
 * @property {Response} response
 * @property {string} provider
 */

export {};
