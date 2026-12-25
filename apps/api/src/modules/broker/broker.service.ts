import { badRequest } from '../../errors/HttpError';
import { propertyRepository } from '../../repositories/propertyRepository';
import { savedPropertyRepository } from '../../repositories/savedPropertyRepository';

export const brokerService = {
  listCatalog() {
    return propertyRepository.listAll();
  },

  listSaved(userId: string) {
    return savedPropertyRepository.listByUser(userId);
  },

  toggleSaved(userId: string, propertyId?: string) {
    if (!propertyId) throw badRequest('propertyId is required.');
    return savedPropertyRepository.toggle(userId, propertyId);
  },
};
