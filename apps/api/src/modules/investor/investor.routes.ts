import type { Route } from '../../lib/http';
import { listOpportunities, listSaved, summarize, toggleSaved } from './investor.controller';

export const investorRoutes: Route[] = [
  { method: 'GET', path: '/api/investor/properties', auth: ['investor'], handler: listOpportunities },
  { method: 'GET', path: '/api/investor/summary', auth: ['investor'], handler: summarize },
  { method: 'GET', path: '/api/investor/saved', auth: ['investor'], handler: listSaved },
  { method: 'POST', path: '/api/investor/saved/toggle', auth: ['investor'], handler: toggleSaved },
];
