
import { setupServer } from "msw/node";
import { handlers } from "./handlers.js";
import { handlerGraphQL } from "./graphql.js";

export const server = setupServer(
  ...handlers,
  handlerGraphQL
);
