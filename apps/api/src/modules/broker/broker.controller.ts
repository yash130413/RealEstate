import { readJsonBody, sendJson, type RouteHandler } from '../../lib/http';
import { brokerService } from './broker.service';

export const listCatalog: RouteHandler = async ({ res }) => {
  const properties = await brokerService.listCatalog();
  sendJson(res, 200, { properties });
};

export const listSaved: RouteHandler = async ({ res, auth }) => {
  const savedProperties = await brokerService.listSaved(auth!.sub);
  sendJson(res, 200, { savedProperties });
};

export const toggleSaved: RouteHandler = async ({ req, res, auth }) => {
  const body = await readJsonBody<{ propertyId?: string }>(req);
  const saved = await brokerService.toggleSaved(auth!.sub, body.propertyId);
  sendJson(res, 200, { saved });
};
