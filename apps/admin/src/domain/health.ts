export type OwnerHealth = {
  state: "ready" | "awaiting-owner-provisioning" | "owner-configuration-invalid";
  ownerProvisioned: boolean;
  statusCode: 200 | 503;
};

export function classifyOwnerProvisioning(activeOwnerCount: number): OwnerHealth {
  if (!Number.isInteger(activeOwnerCount) || activeOwnerCount < 0 || activeOwnerCount > 1) {
    return { state: "owner-configuration-invalid", ownerProvisioned: false, statusCode: 503 };
  }
  if (activeOwnerCount === 1) {
    return { state: "ready", ownerProvisioned: true, statusCode: 200 };
  }
  return { state: "awaiting-owner-provisioning", ownerProvisioned: false, statusCode: 503 };
}
