import { readJsonBody, sendJson, type RouteHandler } from '../../lib/http';
import { builderService } from './builder.service';

export const listProperties: RouteHandler = async ({ res }) => {
  const properties = await builderService.listProperties();
  sendJson(res, 200, { properties });
};

export const createProperty: RouteHandler = async ({ req, res, auth }) => {
  const body = await readJsonBody<{
    title?: string;
    description?: string;
    type?: string;
    price?: number;
    area?: number;
    city?: string;
    address?: string;
  }>(req);
  const property = await builderService.createProperty(
    { id: auth!.sub, email: auth!.email },
    body
  );
  sendJson(res, 201, { property });
};

export const listLeads: RouteHandler = async ({ res }) => {
  const leads = await builderService.listLeads();
  sendJson(res, 200, { leads });
};

export const updateLead: RouteHandler = async ({ req, res, params }) => {
  const body = await readJsonBody<{ status?: string }>(req);
  const lead = await builderService.updateLeadStatus(params.id, body.status);
  sendJson(res, 200, { lead });
};
