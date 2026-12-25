import type { Route } from '../../lib/http';
import { createProperty, listLeads, listProperties, updateLead } from './builder.controller';

export const builderRoutes: Route[] = [
  { method: 'GET', path: '/api/builder/properties', auth: ['builder'], handler: listProperties },
  { method: 'POST', path: '/api/builder/properties', auth: ['builder'], handler: createProperty },
  { method: 'GET', path: '/api/builder/leads', auth: ['builder'], handler: listLeads },
  { method: 'PATCH', path: '/api/builder/leads/:id', auth: ['builder'], handler: updateLead },
];
