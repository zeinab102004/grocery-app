import type { Schema, Struct } from '@strapi/strapi';

export interface OrderdItemOrderdItem extends Struct.ComponentSchema {
  collectionName: 'components_orderd_item_orderd_items';
  info: {
    displayName: 'orderdItem';
  };
  attributes: {
    amount: Schema.Attribute.Decimal;
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
    quantity: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'orderd-item.orderd-item': OrderdItemOrderdItem;
    }
  }
}
