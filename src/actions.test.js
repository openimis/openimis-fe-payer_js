import { expect, it, vi } from "vitest";

vi.mock("@openimis/fe-core", async () => ({
  ...(await vi.importActual("@openimis/fe-core/helpers/api")),
  graphql: vi.fn((payload, type, meta) => ({ payload, type, meta })),
}));

const { deletePayer } = await import("./actions");

it("sends the payer UUID in both the deletion and the mutation metadata", () => {
  const payer = { uuid: "payer-1" };
  const { payload, type, meta } = deletePayer({}, payer, "Delete payer");

  expect(type).toEqual(["PAYER_MUTATION_REQ", "PAYER_DELETE_RESP", "PAYER_MUTATION_ERR"]);
  expect(payload).toContain("mutation deletePayer");
  expect(payload).toContain('uuids: ["payer-1"]');
  expect(payload).toContain(`clientMutationId: "${meta.clientMutationId}"`);
  expect(meta.uuids).toEqual(["payer-1"]);
  expect(payer).toEqual({ uuid: "payer-1" });
});
