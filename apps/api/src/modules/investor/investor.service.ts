import { badRequest } from '../../errors/HttpError';
import { propertyRepository } from '../../repositories/propertyRepository';
import { savedPropertyRepository } from '../../repositories/savedPropertyRepository';

export const investorService = {
  async listOpportunities() {
    return propertyRepository.listWithReturns();
  },

  async summarize() {
    const properties = await propertyRepository.listWithReturns();
    const portfolioValue = properties.reduce((sum, property) => sum + property.price, 0);
    const expectedReturns = properties.reduce(
      (sum, property) => sum + (property.expectedReturns || 0),
      0
    );
    const averageRoi = properties.length
      ? properties.reduce((sum, property) => sum + (property.roi || 0), 0) / properties.length
      : 0;

    return {
      propertyCount: properties.length,
      portfolioValue,
      averageRoi: Number(averageRoi.toFixed(2)),
      expectedReturns,
    };
  },

  listSaved(userId: string) {
    return savedPropertyRepository.listByUser(userId);
  },

  toggleSaved(userId: string, propertyId?: string) {
    if (!propertyId) throw badRequest('propertyId is required.');
    return savedPropertyRepository.toggle(userId, propertyId);
  },
};
