export enum ShopifyDataScope {
  Customers = 'read_customers',
  Orders = 'read_orders',
  Products = 'read_products',
}

export enum ScopeRequestResult {
  GrantedAll = 'granted-all',
  DeclinedAll = 'declined-all',
}
