import type { Route } from '../../lib/http';
import { listCatalog, listSaved, toggleSaved } from './broker.controller';

export const brokerRoutes: Route[] = [
  { method: 'GET', path: '/api/broker/properties', auth: ['broker'], handler: listCatalog },
  { method: 'GET', path: '/api/broker/saved', auth: ['broker'], handler: listSaved },
  { method: 'POST', path: '/api/broker/saved/toggle', auth: ['broker'], handler: toggleSaved },
];
