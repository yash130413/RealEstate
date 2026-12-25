export interface SavedProperty {
  propertyId: string;
  savedAt: string;
}

export interface SavedPropertyRow {
  property_id: string;
  saved_at: string;
}

export const toSavedProperty = (row: SavedPropertyRow): SavedProperty => ({
  propertyId: row.property_id,
  savedAt: row.saved_at,
});
