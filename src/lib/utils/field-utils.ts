// utils/field-utils.ts
import type { FieldItem } from "@/services/object-field/types";

/**
 * Determines if a field is a system/metadata field that should be hidden from UI
 */
export function isSystemField(field: FieldItem): boolean {
  return (
    field.isMetadata === true ||
    field.isSystemField === true ||
    field.systemName?.startsWith("__") ||
    field.name?.startsWith("__")
  );
}

/**
 * Filters out system fields from an array of fields for UI display
 */
export function getUIFields(fields: FieldItem[]): FieldItem[] {
  return fields.filter((field) => !isSystemField(field));
}

/**
 * Gets only system fields from an array of fields
 */
export function getSystemFields(fields: FieldItem[]): FieldItem[] {
  return fields.filter((field) => isSystemField(field));
}

/**
 * Separates fields into UI fields and system fields
 */
export function separateFields(fields: FieldItem[]): {
  uiFields: FieldItem[];
  systemFields: FieldItem[];
} {
  const uiFields: FieldItem[] = [];
  const systemFields: FieldItem[] = [];

  fields.forEach((field) => {
    if (isSystemField(field)) {
      systemFields.push(field);
    } else {
      uiFields.push(field);
    }
  });

  return { uiFields, systemFields };
}

/**
 * Combines UI fields and system fields back together
 */
export function combineFields(
  uiFields: FieldItem[],
  systemFields: FieldItem[]
): FieldItem[] {
  return [...uiFields, ...systemFields];
}
