import * as DeckTypings from "@danmarshall/deckgl-typings";
declare module "deck.gl" {
  export namespace DeckTypings {}
  export { InitialViewStateProps, ViewStateProps } from "@deck.gl/core/lib/deck";
  export { ControllerOptions } from "@deck.gl/core/controllers/controller";
}
