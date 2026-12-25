import { readJsonBody, sendJson, type RouteHandler } from '../../lib/http';
import { investorService } from './investor.service';

export const listOpportunities: RouteHandler = async ({ res }) => {
  const properties = await investorService.listOpportunities();
  sendJson(res, 200, { properties });
};

export const summarize: RouteHandler = async ({ res }) => {
  const summary = await investorService.summarize();
  sendJson(res, 200, { summary });
};

export const listSaved: RouteHandler = async ({ res, auth }) => {
  const savedProperties = await investorService.listSaved(auth!.sub);
  sendJson(res, 200, { savedProperties });
};

export const toggleSaved: RouteHandler = async ({ req, res, auth }) => {
  const body = await readJsonBody<{ propertyId?: string }>(req);
  const saved = await investorService.toggleSaved(auth!.sub, body.propertyId);
  sendJson(res, 200, { saved });
};
