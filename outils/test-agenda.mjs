import assert from 'node:assert/strict';
import { classer, selection, dateLongue, statut } from '../js/manifestations.mjs';

// Dates de test injectées, sans modifier l'horloge de la page.
const evenement = Object.freeze({ statut: 'confirmé', debut: '2027-01-02' });
const verifier = (e, instant, attendu) => assert.equal(classer(e, new Date(instant)), attendu);
verifier(evenement, '2027-01-02T22:59:59Z', 'agenda');
verifier(evenement, '2027-01-02T23:00:00Z', 'archives');
const ete = { ...evenement, debut: '2027-06-30', fin: '2027-07-02' };
verifier(ete, '2027-06-30T23:00Z', 'agenda');
verifier(ete, '2027-07-02T21:59Z', 'agenda');
verifier(ete, '2027-07-02T22:00Z', 'archives');
verifier({ ...ete, heureFin: '14:30' }, '2027-07-02T12:29Z', 'agenda');
verifier({ ...ete, heureFin: '14:30' }, '2027-07-02T12:30Z', 'archives');
assert.equal(dateLongue(ete), 'Du 30 juin au 2 juillet 2027');
const date = new Date('2027-01-10T00:00Z');
const inconnu = { statut: 'confirmé', periode: 'Printemps' };
const report = { ...evenement, exception: 'reportée' };
const annulation = { ...evenement, exception: 'annulée' };
const abandon = { ...evenement, exception: 'non effectuée' };
const effectue = { statut: 'effectué' };
const lot = [inconnu, report, evenement, ete, annulation, abandon, effectue];
assert.deepEqual(selection(lot, 'agenda', date), [ete]);
assert.deepEqual(selection(lot, 'archives', date), [evenement, effectue]);
assert.equal(classer({statut: 'pressenti'}, date), null);
assert.equal(classer({...annulation, statut: 'effectué'}, date), null);
assert.deepEqual(selection([], 'agenda', date), []);
assert.deepEqual(selection([ete], 'agenda', date), [ete]);
assert.equal(evenement.statut, 'confirmé');

const option = { ...evenement, statut: 'pressenti', annonce: true };
verifier(option, '2027-01-02T22:59Z', 'agenda');
verifier(option, '2027-01-02T23:00Z', null);
verifier({ ...option, debut: undefined }, '2028-01-01T10:00Z', null);
verifier({ ...option, heureFin: '17:00' }, '2027-01-02T16:00Z', null);
verifier({ ...option, annonce: false }, '2026-01-01T00:00Z', null);
assert.deepEqual(selection([option], 'archives', date), []);
for (const debut of [null, '2027', '2027-05', '2027-02-29', '2027-13-01']) {
    assert.equal(classer({...evenement, debut}, date), null);
    assert.equal(classer({...option, debut}, date), null);
}
assert.equal(classer({ ...ete, fin: '2027-07' }, date), null);

// Les Archives peuvent réunir une date échue et une prestation attestée.
assert.equal(statut(evenement), 'Confirmé');
assert.equal(statut(evenement, true), 'Date échue — réalisation à vérifier');
assert.equal(statut(effectue, true), 'Effectué');
const temoin = { statut: 'effectué', debut: '2020-08-08' };
const historique = [temoin, ete, option, report, annulation, abandon, evenement];
assert.deepEqual(selection(historique, 'archives', date), [evenement, temoin]);
assert.deepEqual(selection(historique, 'agenda', date), [ete]);
assert.deepEqual(selection(historique, 'archives', new Date('2027-07-02T22:00Z')), [ete, evenement, temoin]);
assert.equal(classer({ ...option, fin: '2027-01-11' }, date), 'agenda');
assert.equal(classer({ ...option, fin: '2027-01-09' }, date), null);
console.log('Classement Agenda et Archives conforme.');
