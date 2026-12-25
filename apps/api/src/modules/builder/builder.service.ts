import type { Property } from '@krato/shared';
import { badRequest, notFound } from '../../errors/HttpError';
import { LEAD_STATUSES, type LeadStatus } from '../../models/lead';
import type { CreatePropertyInput } from '../../models/property';
import { leadRepository } from '../../repositories/leadRepository';
import { propertyRepository } from '../../repositories/propertyRepository';

const PROPERTY_TYPES: Property['type'][] = ['apartment', 'villa', 'commercial', 'plot'];

export const builderService = {
  listProperties() {
    return propertyRepository.listAll();
  },

  createProperty(
    builder: { id: string; email: string },
    body: {
      title?: string;
      description?: string;
      type?: string;
      price?: number;
      area?: number;
      city?: string;
      address?: string;
    }
  ) {
    if (!body.title || !body.price || !body.area || !body.city) {
      throw badRequest('title, price, area, and city are required.');
    }

    const type = PROPERTY_TYPES.includes(body.type as Property['type'])
      ? (body.type as Property['type'])
      : 'apartment';

    const input: CreatePropertyInput = {
      title: body.title,
      description: body.description,
      type,
      price: Number(body.price),
      area: Number(body.area),
      city: body.city,
      address: body.address,
      builderId: builder.id,
      builderName: builder.email.split('@')[0],
    };
    return propertyRepository.create(input);
  },

  listLeads() {
    return leadRepository.listAll();
  },

  async updateLeadStatus(leadId: string, status?: string) {
    if (!leadId || !status || !LEAD_STATUSES.includes(status as LeadStatus)) {
      throw badRequest('Valid lead id and status are required.');
    }
    const lead = await leadRepository.updateStatus(leadId, status as LeadStatus);
    if (!lead) throw notFound('Lead not found.');
    return lead;
  },
};
